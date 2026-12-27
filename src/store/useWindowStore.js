import { create } from 'zustand'

export const WINDOW_CONFIGS = {
  about: {
    id: 'about',
    title: 'About Arnold',
    subtitle: 'Profile & Skills',
    defaultSize: { width: 760, height: 540 },
    defaultPosition: { x: 110, y: 72 },
    minWidth: 340,
    minHeight: 360,
  },
  finder: {
    id: 'finder',
    title: 'Finder — Projects',
    subtitle: 'Pinned & GitHub Repos',
    defaultSize: { width: 880, height: 560 },
    defaultPosition: { x: 180, y: 92 },
    minWidth: 360,
    minHeight: 380,
  },
  terminal: {
    id: 'terminal',
    title: 'Terminal — arnold@macos',
    subtitle: 'Interactive Shell',
    defaultSize: { width: 680, height: 430 },
    defaultPosition: { x: 260, y: 140 },
    minWidth: 340,
    minHeight: 280,
  },
  resume: {
    id: 'resume',
    title: 'Resume.pdf — Preview',
    subtitle: 'Education & Experience',
    defaultSize: { width: 740, height: 560 },
    defaultPosition: { x: 210, y: 68 },
    minWidth: 340,
    minHeight: 380,
  },
  contact: {
    id: 'contact',
    title: 'Mail — Get in Touch',
    subtitle: 'Contact & Socials',
    defaultSize: { width: 620, height: 320 },
    defaultPosition: { x: 290, y: 140 },
    minWidth: 340,
    minHeight: 260,
  },
}

function getInitialWindows() {
  const initial = {}
  Object.entries(WINDOW_CONFIGS).forEach(([id, cfg], index) => {
    initial[id] = {
      id,
      isOpen: id === 'about',
      isMinimized: false,
      isMaximized: false,
      zIndex: id === 'about' ? 20 : 10 + index,
      position: { ...cfg.defaultPosition },
      size: { ...cfg.defaultSize },
    }
  })
  return initial
}

export const useWindowStore = create((set) => ({
  windows: getInitialWindows(),
  nextZIndex: 25,
  activeWindowId: 'about',
  theme: 'light',
  selectedFinderProject: null,
  selectedResumeRole: 'general',

  openWindow: (id) =>
    set((state) => {
      const target = state.windows[id]
      if (!target) return state
      const z = state.nextZIndex
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isOpen: true,
            isMinimized: false,
            zIndex: z,
          },
        },
        nextZIndex: z + 1,
        activeWindowId: id,
      }
    }),

  closeWindow: (id) =>
    set((state) => {
      const target = state.windows[id]
      if (!target) return state
      const updated = {
        ...state.windows,
        [id]: {
          ...target,
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
        },
      }
      const openRemaining = Object.values(updated)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)
      return {
        windows: updated,
        activeWindowId: openRemaining[0]?.id ?? null,
      }
    }),

  minimizeWindow: (id) =>
    set((state) => {
      const target = state.windows[id]
      if (!target) return state
      const updated = {
        ...state.windows,
        [id]: {
          ...target,
          isMinimized: true,
        },
      }
      const openRemaining = Object.values(updated)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex)
      return {
        windows: updated,
        activeWindowId: openRemaining[0]?.id ?? null,
      }
    }),

  toggleMaximize: (id) =>
    set((state) => {
      const target = state.windows[id]
      if (!target) return state
      const z = state.nextZIndex
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isMaximized: !target.isMaximized,
            isMinimized: false,
            zIndex: z,
          },
        },
        nextZIndex: z + 1,
        activeWindowId: id,
      }
    }),

  focusWindow: (id) =>
    set((state) => {
      const target = state.windows[id]
      if (!target || !target.isOpen || state.activeWindowId === id) return state
      const z = state.nextZIndex
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            isMinimized: false,
            zIndex: z,
          },
        },
        nextZIndex: z + 1,
        activeWindowId: id,
      }
    }),

  updatePosition: (id, position) =>
    set((state) => {
      const target = state.windows[id]
      if (!target) return state
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            position,
          },
        },
      }
    }),

  updateSize: (id, size) =>
    set((state) => {
      const target = state.windows[id]
      if (!target) return state
      return {
        windows: {
          ...state.windows,
          [id]: {
            ...target,
            size,
          },
        },
      }
    }),

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'dark' ? 'light' : 'dark',
    })),

  openProject: (project) =>
    set((state) => {
      const z = state.nextZIndex
      return {
        selectedFinderProject: project,
        windows: {
          ...state.windows,
          finder: {
            ...state.windows.finder,
            isOpen: true,
            isMinimized: false,
            zIndex: z,
          },
        },
        nextZIndex: z + 1,
        activeWindowId: 'finder',
      }
    }),

  clearSelectedFinderProject: () => set({ selectedFinderProject: null }),

  setSelectedResumeRole: (roleId) => set({ selectedResumeRole: roleId }),

  resetDesktop: () =>
    set({
      windows: getInitialWindows(),
      nextZIndex: 25,
      activeWindowId: 'about',
    }),
}))
