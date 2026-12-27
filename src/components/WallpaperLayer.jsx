import { lazy, Suspense } from 'react'
import { useWindowStore } from '../store/useWindowStore'

const CastleScene3D = lazy(() => import('./CastleScene3D.jsx'))

export function WallpaperLayer() {
  const theme = useWindowStore((s) => s.theme)
  const isDark = theme === 'dark'

  return (
    <div className="fixed inset-0 overflow-hidden select-none pointer-events-none" aria-hidden="true">
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, #060e20 0%, #0e203d 42%, #13324b 66%, #091d28 100%)'
            : 'linear-gradient(180deg, #3c86d6 0%, #7ec0ee 42%, #c6e6f5 68%, #9bd4d6 100%)',
        }}
      >
        <Suspense fallback={null}>
          <CastleScene3D />
        </Suspense>
        {/* Subtle upper-left gradient tint so hero typography stays razor-sharp */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse 52% 42% at 20% 24%, rgba(5,12,26,0.42), transparent 72%)'
              : 'radial-gradient(ellipse 52% 42% at 20% 24%, rgba(255,255,255,0.18), transparent 70%)',
          }}
        />
      </div>
    </div>
  )
}

export default WallpaperLayer
