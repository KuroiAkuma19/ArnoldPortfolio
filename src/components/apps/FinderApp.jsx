import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  Code2,
  Cpu,
  ExternalLink,
  Folder,
  FolderOpen,
  GitFork,
  Globe,
  LayoutGrid,
  List,
  RefreshCw,
  Search,
  Smartphone,
  Star,
} from 'lucide-react'
import { useWindowStore } from '../../store/useWindowStore'

const SIDEBAR_ITEMS = [
  { id: 'featured', label: 'Pinned on GitHub', icon: Star },
  { id: 'all', label: 'All GitHub Repos', icon: FolderOpen },
  { id: 'web', label: 'Web & 3D', icon: Globe },
  { id: 'mobile', label: 'Mobile / Kotlin', icon: Smartphone },
  { id: 'systems', label: 'Python / Java', icon: Cpu },
]

export function FinderApp({
  repositories,
  pinnedProjects = [],
  repoLoading,
  repoError,
  pinnedSource,
  lastSyncedAt,
  onRefresh,
}) {
  const theme = useWindowStore((s) => s.theme)
  const selectedFinderProject = useWindowStore((s) => s.selectedFinderProject)
  const clearSelectedFinderProject = useWindowStore((s) => s.clearSelectedFinderProject)
  const isDark = theme === 'dark'

  const [section, setSection] = useState('featured')
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [localSelected, setLocalSelected] = useState(null)

  const selectedProject = selectedFinderProject || localSelected
  const setSelectedProject = (project) => {
    if (!project) clearSelectedFinderProject()
    setLocalSelected(project)
  }

  const items = useMemo(() => {
    let base
    if (section === 'featured') {
      base = pinnedProjects
    } else if (section === 'all') {
      base = repositories.length > 0 ? repositories : pinnedProjects
    } else {
      const pool = repositories.length > 0 ? repositories : pinnedProjects
      const seen = new Set()
      base = pool.filter((item) => {
        const key = item.name.toLowerCase().replace(/[^a-z0-9]/g, '')
        if (seen.has(key)) return false
        seen.add(key)
        return item.category === section
      })
    }

    const q = search.trim().toLowerCase()
    if (!q) return base
    return base.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.language || '').toLowerCase().includes(q) ||
        (p.label || '').toLowerCase().includes(q),
    )
  }, [section, repositories, pinnedProjects, search])

  const mutedCls = isDark ? 'text-slate-400' : 'text-slate-500'
  const borderCls = isDark ? 'border-white/10' : 'border-slate-900/10'

  return (
    <div className="flex h-full min-h-0 flex-col md:flex-row">
      {/* Sidebar */}
      <aside
        className={`shrink-0 border-b md:border-b-0 md:border-r md:w-52 p-2.5 flex md:flex-col gap-1 overflow-x-auto ${borderCls} ${
          isDark ? 'bg-white/[0.02]' : 'bg-slate-900/[0.02]'
        }`}
      >
        <div className={`hidden md:block px-2.5 pt-1 pb-1.5 text-[10px] font-semibold uppercase tracking-widest ${mutedCls}`}>
          Locations
        </div>
        {SIDEBAR_ITEMS.map((item) => {
          const Icon = item.icon
          const active = section === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSection(item.id)
                setSelectedProject(null)
              }}
              className={`flex shrink-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                active
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : isDark
                    ? 'text-slate-300 hover:bg-white/10'
                    : 'text-slate-700 hover:bg-slate-900/5'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{item.label}</span>
            </button>
          )
        })}

        <div className={`hidden md:flex flex-col gap-1.5 mt-auto px-2.5 pt-4 text-[11px] ${mutedCls}`}>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  repoLoading
                    ? 'bg-amber-400 animate-pulse'
                    : pinnedSource === 'live'
                      ? 'bg-emerald-400'
                      : 'bg-sky-400'
                }`}
              />
              {repoLoading
                ? 'Syncing…'
                : pinnedSource === 'live'
                  ? 'Pins live-synced'
                  : pinnedSource === 'stale'
                    ? 'Showing last synced pins'
                    : pinnedSource === 'unavailable'
                      ? 'Pin sync unavailable'
                      : 'Loading pins…'}
            </span>
            <button
              type="button"
              onClick={onRefresh}
              disabled={repoLoading}
              title="Refresh from GitHub"
              aria-label="Refresh from GitHub"
              className={`rounded p-1 transition cursor-pointer disabled:opacity-40 ${
                isDark ? 'hover:bg-white/10' : 'hover:bg-slate-900/10'
              }`}
            >
              <RefreshCw className={`h-3 w-3 ${repoLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
          <span>
            {repositories.length > 0
              ? `${repositories.length} public repos`
              : `${pinnedProjects.length} pinned repos`}
          </span>
          {lastSyncedAt && (
            <span className="opacity-70">
              Updated {lastSyncedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          )}
        </div>
      </aside>

      {/* Main Finder area */}
      <div className="flex min-w-0 flex-1 flex-col min-h-0">
        {/* Toolbar */}
        <div className={`flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5 ${borderCls}`}>
          <div className="flex items-center gap-2 min-w-0">
            {selectedProject && (
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs transition cursor-pointer ${
                  isDark
                    ? 'border-white/10 hover:bg-white/10'
                    : 'border-slate-900/10 hover:bg-slate-900/5'
                }`}
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back
              </button>
            )}
            <span className="truncate text-xs font-semibold">
              {selectedProject
                ? selectedProject.name
                : SIDEBAR_ITEMS.find((s) => s.id === section)?.label}
            </span>
            {!selectedProject && (
              <span className={`text-[11px] ${mutedCls}`}>({items.length})</span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="relative flex items-center">
              <Search className={`pointer-events-none absolute left-2.5 h-3.5 w-3.5 ${mutedCls}`} />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setSelectedProject(null)
                }}
                placeholder="Search projects…"
                className={`w-36 sm:w-48 rounded-lg border py-1 pl-8 pr-2.5 text-xs outline-none transition focus:border-emerald-400/60 ${
                  isDark
                    ? 'bg-white/5 border-white/10 text-slate-100 placeholder:text-slate-500'
                    : 'bg-slate-900/5 border-slate-900/10 text-slate-900 placeholder:text-slate-400'
                }`}
              />
            </label>

            <div className={`flex rounded-lg border p-0.5 ${borderCls}`}>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`rounded p-1 transition cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : mutedCls
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`rounded p-1 transition cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : mutedCls
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-auto p-4">
          {repoError && section === 'all' && (
            <div className="mb-3 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs text-amber-200">
              {repoError} Showing pinned projects instead.
            </div>
          )}

          {selectedProject ? (
            <div className="space-y-5">
            <div
              className={`rounded-xl border p-5 bg-gradient-to-br ${selectedProject.accent} ${borderCls}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400 ring-1 ring-emerald-400/25">
                    <Code2 className="h-3 w-3" /> {selectedProject.label}
                  </span>
                  <h2 className="text-2xl font-bold tracking-tight">{selectedProject.name}</h2>
                </div>

                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
                >
                  Open on GitHub <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

                <p className={`mt-4 text-sm leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                  {selectedProject.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {(selectedProject.tags || [selectedProject.language]).filter(Boolean).map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full border px-3 py-1 text-xs ${
                        isDark
                          ? 'border-white/15 bg-slate-950/40 text-slate-200'
                          : 'border-slate-900/15 bg-white/70 text-slate-800'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {'stars' in selectedProject && (
                  <div className={`mt-5 flex flex-wrap items-center gap-4 text-xs ${mutedCls}`}>
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-amber-400" /> {selectedProject.stars} stars
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" /> {selectedProject.forks} forks
                    </span>
                    {selectedProject.updatedAt && (
                      <span>
                        Updated {new Date(selectedProject.updatedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : items.length === 0 && section === 'featured' && !search.trim() ? (
            <div className={`flex h-48 flex-col items-center justify-center text-center text-sm ${mutedCls}`}>
              <Star className="mb-2 h-8 w-8 opacity-40" />
              <p>{pinnedSource === 'loading' ? 'Loading GitHub pins…' : pinnedSource === 'unavailable'
                ? 'Unable to load GitHub pins. Please refresh to try again.'
                : 'No pinned repositories on GitHub.'}</p>
            </div>
          ) : items.length === 0 ? (
            <div className={`flex h-48 flex-col items-center justify-center text-center text-sm ${mutedCls}`}>
              <Folder className="mb-2 h-8 w-8 opacity-40" />
              <p>No projects match &ldquo;{search}&rdquo;.</p>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {items.map((project) => (
                <button
                  key={project.name}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`group flex flex-col items-start rounded-xl border p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400/40 cursor-pointer ${borderCls} ${
                    isDark ? 'bg-white/[0.03] hover:bg-white/[0.06]' : 'bg-slate-900/[0.03] hover:bg-slate-900/[0.06]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
                      <Folder className="h-3.5 w-3.5" />
                      {project.language || 'Code'}
                    </span>
                    {'stars' in project && project.stars > 0 && (
                      <span className={`inline-flex items-center gap-1 text-[11px] ${mutedCls}`}>
                        <Star className="h-3 w-3 text-amber-400" /> {project.stars}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold tracking-tight group-hover:text-emerald-300 transition">
                    {project.name}
                  </h3>
                  <p className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${mutedCls}`}>
                    {project.description}
                  </p>
                  <span className="mt-3 text-[11px] font-medium text-emerald-400/90">
                    Inspect project →
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className={`divide-y rounded-xl border ${borderCls} ${isDark ? 'divide-white/5' : 'divide-slate-900/5'}`}>
              {items.map((project) => (
                <button
                  key={project.name}
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition cursor-pointer ${
                    isDark ? 'hover:bg-white/5' : 'hover:bg-slate-900/5'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Folder className="h-4 w-4 shrink-0 text-emerald-400" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">{project.name}</p>
                      <p className={`truncate text-xs ${mutedCls}`}>{project.description}</p>
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] ${isDark ? 'bg-white/10' : 'bg-slate-900/10'}`}>
                    {project.language || 'Code'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FinderApp
