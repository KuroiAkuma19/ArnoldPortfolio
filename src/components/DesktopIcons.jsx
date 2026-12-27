import { useWindowStore } from '../store/useWindowStore'

function MacFolderIcon() {
  return (
    <svg viewBox="0 0 64 52" className="h-12 w-14 drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]" aria-hidden="true">
      <defs>
        <linearGradient id="folderBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="folderFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="35%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      {/* Back tab */}
      <path
        d="M4 10C4 6.686 6.686 4 10 4h13.5a5 5 0 0 1 3.74 1.68L30.5 9.5H54c3.314 0 6 2.686 6 6v26c0 3.314-2.686 6-6 6H10c-3.314 0-6-2.686-6-6V10Z"
        fill="url(#folderBack)"
      />
      {/* Subtle paper edge */}
      <rect x="8" y="12" width="48" height="10" rx="2" fill="rgba(255,255,255,0.65)" />
      {/* Front body */}
      <rect x="4" y="15" width="56" height="33" rx="6" fill="url(#folderFront)" />
      {/* Top highlight */}
      <path
        d="M10 15.75h44c2.9 0 5.25 2.35 5.25 5.25H4.75c0-2.9 2.35-5.25 5.25-5.25Z"
        fill="rgba(255,255,255,0.28)"
      />
    </svg>
  )
}

export function DesktopIcons({ pinnedProjects = [] }) {
  const openProject = useWindowStore((s) => s.openProject)
  const theme = useWindowStore((s) => s.theme)
  const isDark = theme === 'dark'

  const desktopFolders = pinnedProjects.slice(0, 6)

  return (
    <div
      className="fixed top-12 right-4 z-[5] hidden sm:flex flex-col gap-2.5"
      aria-label="Pinned GitHub project folders"
    >
      {desktopFolders.map((project) => (
        <button
          key={project.name}
          type="button"
          onClick={() => openProject(project)}
          title={`Open ${project.name} in Finder`}
          className="group flex w-32 flex-col items-center gap-1 rounded-xl p-1.5 transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 cursor-pointer"
        >
          <div className="transition duration-200 group-hover:scale-105 group-hover:-translate-y-0.5">
            <MacFolderIcon />
          </div>
          <span
            className={`max-w-full rounded px-1.5 py-0.5 text-[10.5px] font-medium leading-tight text-center drop-shadow whitespace-normal [overflow-wrap:normal] ${
              isDark ? 'text-slate-100 bg-slate-950/45' : 'text-slate-800 bg-white/75'
            }`}
          >
            {project.name}
          </span>
        </button>
      ))}
    </div>
  )
}

export default DesktopIcons
