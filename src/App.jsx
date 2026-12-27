import { WallpaperLayer } from './components/WallpaperLayer'
import { MenuBar } from './components/MenuBar'
import { DesktopIcons } from './components/DesktopIcons'
import { Dock } from './components/Dock'
import { WindowFrame } from './components/WindowFrame'
import { AboutApp } from './components/apps/AboutApp'
import { FinderApp } from './components/apps/FinderApp'
import { TerminalApp } from './components/apps/TerminalApp'
import { ResumeApp } from './components/apps/ResumeApp'
import { ContactApp } from './components/apps/ContactApp'
import { profile } from './data/portfolio'
import { useGitHubSync } from './hooks/useGitHubSync'
import { useWindowStore } from './store/useWindowStore'

function App() {
  const {
    repositories,
    pinned,
    repoLoading,
    repoError,
    pinnedSource,
    lastSyncedAt,
    refresh,
  } = useGitHubSync()

  const theme = useWindowStore((s) => s.theme)
  const windows = useWindowStore((s) => s.windows)
  const openWindow = useWindowStore((s) => s.openWindow)
  const isDark = theme === 'dark'

  const anyVisibleWindow = Object.values(windows).some((w) => w.isOpen && !w.isMinimized)

  return (
    <main
      className={`relative h-dvh w-screen overflow-hidden transition-colors duration-300 ${
        isDark ? 'text-slate-100' : 'text-slate-900'
      }`}
    >
      <WallpaperLayer />
      <MenuBar />
      <DesktopIcons pinnedProjects={pinned} />

      {/* Subtle desktop hero watermark positioned cleanly in the open sky */}
      {!anyVisibleWindow && (
        <div className="pointer-events-none fixed inset-0 z-[1] flex flex-col items-start justify-start px-6 pt-[16vh] text-left sm:px-10 sm:pt-[19vh] md:px-14">
          <div className="max-w-lg">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.42em] ${
                isDark
                  ? 'text-amber-200/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]'
                  : 'text-slate-800/90'
              }`}
            >
              @{profile.handle}
            </p>
            <h1
              className={`mt-2.5 text-3xl sm:text-5xl md:text-[3.4rem] font-bold leading-[1.06] tracking-tight ${
                isDark
                  ? 'text-white drop-shadow-[0_4px_22px_rgba(4,10,24,0.75)]'
                  : 'text-slate-900 drop-shadow-[0_1px_12px_rgba(255,255,255,0.65)]'
              }`}
            >
              {profile.name}
            </h1>
            <p
              className={`mt-3 max-w-md text-sm sm:text-base ${
                isDark
                  ? 'text-slate-200/95 drop-shadow-[0_2px_12px_rgba(4,10,24,0.7)]'
                  : 'text-slate-800 drop-shadow-[0_1px_8px_rgba(255,255,255,0.6)]'
              }`}
            >
              {profile.tagline}
            </p>
            <button
              type="button"
              onClick={() => openWindow('finder')}
              className={`pointer-events-auto mt-6 rounded-lg px-5 py-2.5 text-xs font-semibold shadow-lg transition cursor-pointer ${
                isDark
                  ? 'bg-amber-300 text-slate-950 hover:bg-amber-200 shadow-amber-400/20'
                  : 'bg-emerald-500 text-white hover:bg-emerald-400'
              }`}
            >
              Open Projects Finder
            </button>
          </div>
        </div>
      )}

      {/* Application Windows */}
      <WindowFrame id="about">
        <AboutApp />
      </WindowFrame>

      <WindowFrame id="finder">
        <FinderApp
          repositories={repositories}
          pinnedProjects={pinned}
          repoLoading={repoLoading}
          repoError={repoError}
          pinnedSource={pinnedSource}
          lastSyncedAt={lastSyncedAt}
          onRefresh={refresh}
        />
      </WindowFrame>

      <WindowFrame id="terminal">
        <TerminalApp repositories={repositories} pinnedProjects={pinned} />
      </WindowFrame>

      <WindowFrame id="resume">
        <ResumeApp pinnedProjects={pinned} />
      </WindowFrame>

      <WindowFrame id="contact">
        <ContactApp />
      </WindowFrame>

      <Dock />
    </main>
  )
}

export default App
