// Read the public profile as GitHub renders it. Shared by Vite and the Worker.
const USERNAME = 'KuroiAkuma19'

function decodeText(value = '') {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === '#') {
      const number = entity[1]?.toLowerCase() === 'x'
        ? parseInt(entity.slice(2), 16)
        : parseInt(entity.slice(1), 10)
      return number > 0 && number <= 0x10ffff ? String.fromCodePoint(number) : match
    }
    return entities[entity.toLowerCase()] ?? match
  }).trim()
}

export function parseGitHubPins(html) {
  if (!html.includes('js-pinned-items-reorder-list')) {
    throw new Error('GitHub did not return the profile pin list.')
  }
  const items = [...html.matchAll(/<li\b[^>]*\bclass="[^"]*\bjs-pinned-item-list-item\b[^"]*"[^>]*>([\s\S]*?)<\/li>/g)]
  return items.flatMap(([, item]) => {
    // GitHub can also pin gists; this section displays repositories only.
    if (!item.includes('octicon-repo')) return []
    const link = item.match(/<a\b[^>]*\bhref="\/([^"/]+)\/([^"/]+)"[^>]*>\s*<span class="repo">/)
    if (!link) throw new Error('GitHub changed its pinned repository markup.')
    const description = item.match(/<p\b[^>]*class="[^"]*\bpinned-item-desc\b[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1]
    const language = item.match(/<span\b[^>]*itemprop="programmingLanguage"[^>]*>([\s\S]*?)<\/span>/)?.[1]
    const meta = item.match(/<span class="pinned-item-meta">([\s\S]*?)<\/span>/)?.[1]
    const stars = meta?.replace(/<[^>]*>/g, '').trim().replace(/,/g, '')
    return [{
      owner: decodeText(link[1]),
      name: decodeText(link[2]),
      link: 'https://github.com/' + link[1] + '/' + link[2],
      description: decodeText(description?.replace(/<[^>]*>/g, '') || ''),
      language: decodeText(language || ''),
      stars: Number(stars) || 0,
    }]
  })
}

export async function fetchGitHubPins() {
  const url = new URL('https://github.com/' + USERNAME)
  // A unique URL avoids serving an older copy from intermediary caches.
  url.searchParams.set('portfolio_sync', String(Date.now()))
  const response = await fetch(url, {
    headers: { Accept: 'text/html', 'Cache-Control': 'no-cache', 'User-Agent': 'PortfolioPinSync/1.0' },
    cache: 'no-store',
    signal: AbortSignal.timeout(12000),
  })
  if (!response.ok) throw new Error('GitHub profile request failed (' + response.status + ').')
  return parseGitHubPins(await response.text())
}
