import { useEffect, useRef, useState } from 'react'
import {
  FileText,
  FolderGit2,
  Mail,
  Terminal,
  UserRound,
} from 'lucide-react'
import { GitHubIcon } from './BrandIcons'
import { profile } from '../data/portfolio'
import { useWindowStore } from '../store/useWindowStore'

const DOCK_ITEMS = [
  {
    id: 'finder',
    label: 'Finder',
    subtitle: 'Projects',
    icon: FolderGit2,
    gradient: 'from-sky-400 to-blue-600',
  },
  {
    id: 'about',
    label: 'About',
    subtitle: 'Profile',
    icon: UserRound,
    gradient: 'from-emerald-400 to-teal-600',
  },
  {
    id: 'terminal',
    label: 'Terminal',
    subtitle: 'CLI',
    icon: Terminal,
    gradient: 'from-slate-700 to-slate-950',
  },
  {
    id: 'resume',
    label: 'Resume',
    subtitle: 'CV',
    icon: FileText,
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    id: 'contact',
    label: 'Mail',
    subtitle: 'Contact',
    icon: Mail,
    gradient: 'from-violet-500 to-indigo-600',
  },
  {
    id: 'github',
    label: 'GitHub',
    subtitle: 'External',
    icon: GitHubIcon,
    gradient: 'from-zinc-700 to-zinc-900',
    href: profile.github,
  },
]

export function Dock() {
  const dockRef = useRef(null)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [mouseX, setMouseX] = useState(null)

  const windows = useWindowStore((s) => s.windows)
  const openWindow = useWindowStore((s) => s.openWindow)
  const focusWindow = useWindowStore((s) => s.focusWindow)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)
  const activeWindowId = useWindowStore((s) => s.activeWindowId)
  const theme = useWindowStore((s) => s.theme)
  const isDark = theme === 'dark'

  const [itemCenters, setItemCenters] = useState([])

  useEffect(() => {
    const updateCenters = () => {
      if (!dockRef.current) return
      const buttons = dockRef.current.querySelectorAll('[data-dock-item]')
      const rect = dockRef.current.getBoundingClientRect()
      const centers = Array.from(buttons).map((el) => {
        const b = el.getBoundingClientRect()
        return b.left + b.width / 2 - rect.left
      })
      setItemCenters(centers)
    }

    updateCenters()
    window.addEventListener('resize', updateCenters)
    return () => window.removeEventListener('resize', updateCenters)
  }, [])

  const getScale = (index) => {
    if (mouseX === null || !itemCenters[index]) return 1
    const dist = Math.abs(mouseX - itemCenters[index])
    const maxDist = 115
    if (dist > maxDist) return 1
    const normalized = 1 - dist / maxDist
    return 1 + normalized * normalized * 0.42
  }

  const handleDockClick = (item) => {
    if (item.href) {
      window.open(item.href, '_blank', 'noopener,noreferrer')
      return
    }
    const win = windows[item.id]
    if (!win) return
    if (win.isOpen && !win.isMinimized && activeWindowId === item.id) {
      minimizeWindow(item.id)
    } else if (win.isOpen) {
      focusWindow(item.id)
    } else {
      openWindow(item.id)
    }
  }

  return (
    <div className="fixed bottom-3 left-0 right-0 z-[950] flex justify-center px-3 pointer-events-none">
      <nav
        ref={dockRef}
        aria-label="Application dock"
        onMouseMove={(e) => {
          const rect = dockRef.current?.getBoundingClientRect()
          if (rect) setMouseX(e.clientX - rect.left)
        }}
        onMouseLeave={() => {
          setMouseX(null)
          setHoveredIndex(null)
        }}
        className={`pointer-events-auto flex items-end gap-2 sm:gap-2.5 rounded-2xl border px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-colors ${
          isDark
            ? 'bg-slate-950/60 border-white/15'
            : 'bg-white/65 border-slate-900/15'
        }`}
      >
        {DOCK_ITEMS.map((item, idx) => {
          const Icon = item.icon
          const win = item.href ? null : windows[item.id]
          const isOpen = Boolean(win?.isOpen)
          const isActive = activeWindowId === item.id && win && !win.isMinimized
          const scale = getScale(idx)
          const translateY = (scale - 1) * -28

          return (
            <div
              key={item.id}
              className={`relative flex flex-col items-center ${hoveredIndex === idx ? 'z-30' : 'z-10'}`}
            >
              {/* Hover tooltip — stays clearly above the magnified icon */}
              {hoveredIndex === idx && (
                <div
                  style={{
                    transform: `translateY(${translateY - 12}px)`,
                  }}
                  className={`pointer-events-none absolute bottom-full mb-2 z-50 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-medium shadow-xl backdrop-blur-xl transition-transform duration-150 ease-out ${
                    isDark
                      ? 'bg-slate-900/95 border-white/20 text-white'
                      : 'bg-white/95 border-slate-900/15 text-slate-900'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1/2 -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b ${
                      isDark
                        ? 'bg-slate-900/95 border-white/20'
                        : 'bg-white/95 border-slate-900/15'
                    }`}
                  />
                </div>
              )}

              <button
                type="button"
                data-dock-item={item.id}
                aria-label={`${item.label} — ${item.subtitle}`}
                onClick={() => handleDockClick(item)}
                onMouseEnter={() => setHoveredIndex(idx)}
                style={{
                  transform: `translateY(${translateY}px) scale(${scale})`,
                  transformOrigin: 'bottom center',
                }}
                className={`group relative z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.gradient} text-white shadow-lg ring-1 ring-white/25 transition-transform duration-150 ease-out active:scale-95 cursor-pointer ${
                  isActive ? 'ring-2 ring-emerald-300/80' : ''
                }`}
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6 drop-shadow" strokeWidth={2} />
                <span className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-b from-white/25 to-transparent opacity-80" />
              </button>

              {/* Running indicator dot */}
              <span
                className={`mt-1 h-1 w-1 rounded-full transition-all duration-200 ${
                  isOpen
                    ? isActive
                      ? 'w-2 bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]'
                      : isDark
                        ? 'bg-white/70'
                        : 'bg-slate-700/70'
                    : 'bg-transparent'
                }`}
                aria-hidden="true"
              />
            </div>
          )
        })}
      </nav>
    </div>
  )
}

export default Dock
