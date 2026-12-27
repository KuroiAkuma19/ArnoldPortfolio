import { useCallback, useEffect, useRef, useState } from 'react'
import {
  buildRepositorySummary,
  categorizeLanguage,
  excludedRepositoryNames,
  normalizeRepositoryName,
  profile,
} from '../data/portfolio'

const ACCENT_CYCLE = [
  'from-emerald-400/25 via-cyan-400/15 to-transparent',
  'from-violet-400/25 via-indigo-400/15 to-transparent',
  'from-amber-400/25 via-orange-400/15 to-transparent',
  'from-sky-400/25 via-blue-400/15 to-transparent',
  'from-rose-400/25 via-pink-400/15 to-transparent',
  'from-teal-400/25 via-emerald-400/15 to-transparent',
]

const PINNED_ENDPOINTS = [
  ...(import.meta.env.VITE_GITHUB_PINS_API ? [import.meta.env.VITE_GITHUB_PINS_API] : []),
  ...(import.meta.env.DEV ? [`${import.meta.env.BASE_URL}api/github-pins`] : []),
  `https://pinned.berrysauce.dev/get/${profile.handle}`,
]

const PIN_REFRESH_MS = 60 * 1000
const REPO_REFRESH_MS = 10 * 60 * 1000

async function fetchWithTimeout(url, signal, timeoutMs = 8000) {
  const controller = new AbortController()
  const abort = () => controller.abort()
  if (signal.aborted) abort()
  else signal.addEventListener('abort', abort, { once: true })
  const timeout = window.setTimeout(abort, timeoutMs)
  try {
    const response = await fetch(url, { signal: controller.signal, cache: 'no-store' })
    if (!response.ok) throw new Error('GitHub sync request failed.')
    return await response.json()
  } finally {
    window.clearTimeout(timeout)
    signal.removeEventListener('abort', abort)
  }
}

async function fetchPinnedFromSources(signal) {
  for (const endpoint of PINNED_ENDPOINTS) {
    try {
      const data = await fetchWithTimeout(endpoint, signal, 10000)
      if (
        Array.isArray(data) &&
        data.every((item) => item && typeof (item.name || item.repo) === 'string')
      ) {
        return data
      }
    } catch (error) {
      if (error.name === 'AbortError' && signal.aborted) throw error
      // Try next pinned endpoint
    }
  }
  throw new Error('Unable to load GitHub pins from any endpoint.')
}

function normalizePinnedItem(raw, index, repoLookup) {
  const repoName = raw.name || raw.repo || ''
  const owner = raw.author || raw.owner || profile.handle
  const key = normalizeRepositoryName(repoName)
  const fullRepo = owner.toLowerCase() === profile.handle.toLowerCase() ? repoLookup.get(key) : null

  const language = fullRepo?.language || raw.language || 'Code'
  const repoUrl =
    fullRepo?.repo ||
    raw.link ||
    `https://github.com/${owner}/${repoName}`

  return {
    name: fullRepo?.name || repoName,
    category: fullRepo?.category || categorizeLanguage(language),
    language,
    label: `${language} repository`,
    description:
      fullRepo?.description ||
      raw.description?.trim() ||
      'Pinned GitHub repository by Arnold Wilson Fernandes.',
    repo: repoUrl,
    stars: fullRepo?.stars ?? Number(raw.stars ?? 0),
    forks: fullRepo?.forks ?? Number(raw.forks ?? 0),
    updatedAt: fullRepo?.updatedAt || null,
    tags: fullRepo?.tags?.length ? fullRepo.tags : [language],
    featured: true,
    accent: ACCENT_CYCLE[index % ACCENT_CYCLE.length],
  }
}

export function useGitHubSync() {
  const [repositories, setRepositories] = useState([])
  const [pinned, setPinned] = useState([])
  const [repoLoading, setRepoLoading] = useState(true)
  const [repoError, setRepoError] = useState('')
  const [pinnedSource, setPinnedSource] = useState('loading')
  const [lastSyncedAt, setLastSyncedAt] = useState(null)
  const activeRequest = useRef(null)
  const lastRepoAttempt = useRef(0)
  const repoLookup = useRef(new Map())
  const livePins = useRef(null)

  const sync = useCallback(async (isManual = false) => {
    if (activeRequest.current && !isManual) return
    activeRequest.current?.abort()
    const controller = new AbortController()
    activeRequest.current = controller
    const { signal } = controller
    const fetchRepos = isManual || Date.now() - lastRepoAttempt.current >= REPO_REFRESH_MS
    if (fetchRepos) lastRepoAttempt.current = Date.now()

    if (isManual) {
      setRepoLoading(true)
      setRepoError('')
    }

    try {
      const [reposResult, pinnedResult] = await Promise.allSettled([
        fetchRepos ? fetchWithTimeout(
          `https://api.github.com/users/${profile.handle}/repos?per_page=100&type=owner&sort=updated`,
          signal,
        ) : Promise.resolve(null),
        fetchPinnedFromSources(signal),
      ])

      if (signal?.aborted) return

      if (fetchRepos && reposResult.status === 'fulfilled' && Array.isArray(reposResult.value)) {
        const liveRepos = reposResult.value
          .filter((repo) => !excludedRepositoryNames.has(normalizeRepositoryName(repo.name)))
          .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
          .map((repo, i) => ({
            ...buildRepositorySummary(repo),
            accent: ACCENT_CYCLE[i % ACCENT_CYCLE.length],
          }))

        repoLookup.current = new Map(liveRepos.map((repo) => [normalizeRepositoryName(repo.name), repo]))
        setRepositories(liveRepos)
        setRepoError('')
      } else if (fetchRepos) {
        setRepoError('Unable to load live GitHub repositories right now.')
      }

      if (pinnedResult.status === 'fulfilled' && Array.isArray(pinnedResult.value)) {
        livePins.current = pinnedResult.value
        setLastSyncedAt(new Date())
      }

      if (livePins.current !== null) {
        // An empty list is a successful response when all pins were removed.
        setPinned(livePins.current.map((item, idx) => normalizePinnedItem(item, idx, repoLookup.current)))
        setPinnedSource(
          pinnedResult.status === 'fulfilled' && Array.isArray(pinnedResult.value) ? 'live' : 'stale',
        )
      } else {
        setPinnedSource('unavailable')
      }

    } catch (error) {
      if (error.name !== 'AbortError') {
        setRepoError('Unable to sync with GitHub right now.')
      }
    } finally {
      if (activeRequest.current === controller) activeRequest.current = null
      if (!signal.aborted) {
        setRepoLoading(false)
      }
    }
  }, [])

  useEffect(() => {
    let mounted = true
    let lastRefresh = Date.now()
    // Defer the first request so React's development remount can cancel it.
    void Promise.resolve().then(() => {
      if (mounted) void sync()
    })
    const refreshInterval = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        lastRefresh = Date.now()
        void sync()
      }
    }, PIN_REFRESH_MS)

    const refreshOnReturn = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastRefresh >= PIN_REFRESH_MS) {
        lastRefresh = Date.now()
        void sync()
      }
    }
    document.addEventListener('visibilitychange', refreshOnReturn)
    window.addEventListener('focus', refreshOnReturn)

    return () => {
      mounted = false
      activeRequest.current?.abort()
      window.clearInterval(refreshInterval)
      document.removeEventListener('visibilitychange', refreshOnReturn)
      window.removeEventListener('focus', refreshOnReturn)
    }
  }, [sync])

  const refresh = useCallback(() => sync(true), [sync])

  return {
    repositories,
    pinned,
    repoLoading,
    repoError,
    pinnedSource,
    lastSyncedAt,
    refresh,
  }
}
