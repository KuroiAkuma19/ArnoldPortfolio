import { useEffect, useState } from 'react'
import {
  BatteryCharging,
  Moon,
  RotateCcw,
  Sun,
  Wifi,
} from 'lucide-react'
import { profile } from '../data/portfolio'
import { useWindowStore, WINDOW_CONFIGS } from '../store/useWindowStore'

function formatClock(date) {
  return date.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function MenuBar() {
  const [clock, setClock] = useState(() => formatClock(new Date()))

  const activeWindowId = useWindowStore((s) => s.activeWindowId)
  const openWindow = useWindowStore((s) => s.openWindow)
  const theme = useWindowStore((s) => s.theme)
  const toggleTheme = useWindowStore((s) => s.toggleTheme)
  const resetDesktop = useWindowStore((s) => s.resetDesktop)

  const isDark = theme === 'dark'
  const activeTitle = activeWindowId
    ? WINDOW_CONFIGS[activeWindowId]?.title.split(' — ')[0]
    : 'Finder'

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatClock(new Date())), 15000)
    return () => window.clearInterval(id)
  }, [])

  const quickLinks = [
    { id: 'finder', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'terminal', label: 'Terminal' },
    { id: 'resume', label: 'Resume' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[900] flex h-8 items-center justify-between px-3 sm:px-4 text-xs backdrop-blur-2xl border-b transition-colors duration-300 ${
        isDark
          ? 'bg-slate-950/60 border-white/10 text-slate-100'
          : 'bg-white/65 border-slate-900/10 text-slate-900'
      }`}
    >
      {/* Left side: name, active app, quick menus */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <button
          type="button"
          onClick={resetDesktop}
          title="Reset Desktop"
          className="font-semibold tracking-tight opacity-95 hover:opacity-100 cursor-pointer shrink-0"
        >
          {profile.firstName}
        </button>

        <span className="font-semibold shrink-0">{activeTitle}</span>

        <nav className="hidden md:flex items-center gap-1" aria-label="Application menu">
          {quickLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => openWindow(link.id)}
              className={`rounded-lg px-2 py-0.5 transition cursor-pointer ${
                isDark
                  ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                  : 'text-slate-600 hover:bg-slate-900/10 hover:text-slate-950'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Right side: reset layout, theme toggle, status icons & clock */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <button
          type="button"
          onClick={resetDesktop}
          title="Reset window positions"
          aria-label="Reset window positions"
          className={`rounded-lg p-1 transition cursor-pointer ${
            isDark ? 'hover:bg-white/10 text-slate-300' : 'hover:bg-slate-900/10 text-slate-700'
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          className={`rounded-lg p-1 transition cursor-pointer ${
            isDark ? 'hover:bg-white/10 text-amber-300' : 'hover:bg-slate-900/10 text-slate-700'
          }`}
        >
          {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>

        <Wifi className="hidden sm:block h-3.5 w-3.5 opacity-75" aria-hidden="true" />
        <BatteryCharging className="hidden sm:block h-4 w-4 opacity-75" aria-hidden="true" />

        <time className="font-medium tabular-nums text-[11px] sm:text-xs opacity-90">{clock}</time>
      </div>
    </header>
  )
}

export default MenuBar
