import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Maximize2, Minimize2, Minus, X } from 'lucide-react'
import { useWindowStore, WINDOW_CONFIGS } from '../store/useWindowStore'

export function WindowFrame({ id, children }) {
  const cfg = WINDOW_CONFIGS[id]
  const win = useWindowStore((s) => s.windows[id])
  const activeWindowId = useWindowStore((s) => s.activeWindowId)
  const focusWindow = useWindowStore((s) => s.focusWindow)
  const closeWindow = useWindowStore((s) => s.closeWindow)
  const minimizeWindow = useWindowStore((s) => s.minimizeWindow)
  const toggleMaximize = useWindowStore((s) => s.toggleMaximize)
  const updatePosition = useWindowStore((s) => s.updatePosition)
  const updateSize = useWindowStore((s) => s.updateSize)
  const theme = useWindowStore((s) => s.theme)

  const frameRef = useRef(null)
  const dragState = useRef(null)
  const resizeState = useRef(null)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )

  const isDark = theme === 'dark'
  const isActive = activeWindowId === id

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // GSAP entrance animation when window opens / restores
  useEffect(() => {
    if (!win?.isOpen || win.isMinimized || !frameRef.current) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    gsap.fromTo(
      frameRef.current,
      { opacity: 0, scale: 0.94, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 0.28, ease: 'power3.out', clearProps: 'transform' },
    )
  }, [win?.isOpen, win?.isMinimized])

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (dragState.current) {
        const { startX, startY, originX, originY } = dragState.current
        const nextX = Math.max(0, Math.min(window.innerWidth - 160, originX + (e.clientX - startX)))
        const nextY = Math.max(32, Math.min(window.innerHeight - 120, originY + (e.clientY - startY)))
        updatePosition(id, { x: nextX, y: nextY })
      } else if (resizeState.current) {
        const { startX, startY, originW, originH } = resizeState.current
        const nextW = Math.max(cfg.minWidth, Math.min(window.innerWidth - 24, originW + (e.clientX - startX)))
        const nextH = Math.max(cfg.minHeight, Math.min(window.innerHeight - 110, originH + (e.clientY - startY)))
        updateSize(id, { width: nextW, height: nextH })
      }
    }

    const handlePointerUp = () => {
      dragState.current = null
      resizeState.current = null
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [cfg.minHeight, cfg.minWidth, id, updatePosition, updateSize])

  if (!win || !win.isOpen || win.isMinimized) return null

  const startDrag = (e) => {
    if (isMobile || win.isMaximized || e.target.closest('button')) return
    focusWindow(id)
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: win.position.x,
      originY: win.position.y,
    }
  }

  const startResize = (e) => {
    if (isMobile || win.isMaximized) return
    e.stopPropagation()
    focusWindow(id)
    resizeState.current = {
      startX: e.clientX,
      startY: e.clientY,
      originW: win.size.width,
      originH: win.size.height,
    }
  }

  const desktopStyle = win.isMaximized
    ? {
        top: 32,
        left: 8,
        right: 8,
        bottom: 86,
        zIndex: win.zIndex,
      }
    : {
        top: Math.max(36, Math.min(win.position.y, window.innerHeight - 160)),
        left: Math.max(8, Math.min(win.position.x, window.innerWidth - 180)),
        width: Math.min(win.size.width, window.innerWidth - 20),
        height: Math.min(win.size.height, window.innerHeight - 130),
        zIndex: win.zIndex,
      }

  const mobileStyle = {
    top: 38,
    left: 8,
    right: 8,
    bottom: 88,
    zIndex: win.zIndex,
  }

  return (
    <section
      ref={frameRef}
      role="dialog"
      aria-label={cfg.title}
      onPointerDown={() => focusWindow(id)}
      style={isMobile ? mobileStyle : desktopStyle}
      className={`fixed flex flex-col overflow-hidden rounded-2xl border shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-2xl transition-shadow duration-200 ${
        isDark
          ? isActive
            ? 'bg-slate-950/82 border-white/20 text-slate-100 ring-1 ring-emerald-400/20'
            : 'bg-slate-950/72 border-white/10 text-slate-200'
          : isActive
            ? 'bg-white/85 border-slate-900/15 text-slate-900 ring-1 ring-emerald-500/25'
            : 'bg-white/75 border-slate-900/10 text-slate-700'
      }`}
    >
      {/* macOS Titlebar */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={() => !isMobile && toggleMaximize(id)}
        className={`flex h-10 shrink-0 items-center justify-between px-3.5 border-b select-none ${
          isMobile || win.isMaximized ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
        } ${
          isDark
            ? 'bg-white/[0.04] border-white/10'
            : 'bg-slate-900/[0.04] border-slate-900/10'
        }`}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => closeWindow(id)}
            aria-label={`Close ${cfg.title}`}
            className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#ff5f57] text-slate-950/80 transition hover:brightness-110 cursor-pointer"
          >
            <X className="h-2.5 w-2.5 opacity-0 group-hover:opacity-100" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => minimizeWindow(id)}
            aria-label={`Minimize ${cfg.title}`}
            className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#febc2e] text-slate-950/80 transition hover:brightness-110 cursor-pointer"
          >
            <Minus className="h-2.5 w-2.5 opacity-0 group-hover:opacity-100" strokeWidth={2.5} />
          </button>
          <button
            type="button"
            onClick={() => !isMobile && toggleMaximize(id)}
            aria-label={win.isMaximized ? `Restore ${cfg.title}` : `Maximize ${cfg.title}`}
            className="group flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#28c840] text-slate-950/80 transition hover:brightness-110 cursor-pointer disabled:opacity-50"
            disabled={isMobile}
          >
            {win.isMaximized ? (
              <Minimize2 className="h-2 w-2 opacity-0 group-hover:opacity-100" strokeWidth={2.5} />
            ) : (
              <Maximize2 className="h-2 w-2 opacity-0 group-hover:opacity-100" strokeWidth={2.5} />
            )}
          </button>
        </div>

        <div className="truncate px-3 text-center text-xs font-medium tracking-tight opacity-90">
          {cfg.title}
        </div>

        <div className="w-12 text-right text-[10px] opacity-45 hidden sm:block">
          {cfg.id}
        </div>
      </div>

      {/* Content */}
      <div className="relative flex-1 min-h-0 overflow-auto">{children}</div>

      {/* Resize handle */}
      {!isMobile && !win.isMaximized && (
        <div
          onPointerDown={startResize}
          aria-hidden="true"
          className="absolute bottom-0 right-0 h-4 w-4 cursor-nwse-resize"
        >
          <svg
            viewBox="0 0 12 12"
            className={`absolute bottom-1 right-1 h-2.5 w-2.5 ${
              isDark ? 'text-white/30' : 'text-slate-900/30'
            }`}
          >
            <path d="M11 1L1 11M11 5L5 11M11 9L9 11" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </div>
      )}
    </section>
  )
}

export default WindowFrame
