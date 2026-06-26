import { useCallback } from 'react'
import { useSplashScreen } from '../hooks/useSplashScreen'

export function SplashScreen() {
  const { shouldShow, isTransitioning, skip, startTransition } = useSplashScreen()

  const handleVideoEnded = useCallback(() => {
    startTransition()
  }, [startTransition])

  const handleVideoError = useCallback(() => {
    // Se o vídeo falhar, inicia transição imediatamente
    startTransition()
  }, [startTransition])

  const handleClick = useCallback(() => {
    skip()
  }, [skip])

  // Se não deve mostrar, não renderiza nada
  if (!shouldShow) {
    return null
  }

  return (
    <div
      className={`
        fixed inset-0 z-[100] flex items-center justify-center
        bg-[#076b2b]
        transition-opacity ease-out
        ${isTransitioning ? 'opacity-0 duration-700' : 'opacity-100 duration-300'}
      `}
      onClick={handleClick}
      role="presentation"
      aria-hidden="true"
    >
      {/* Container do vídeo */}
      <div className="relative z-10 w-full max-w-md px-6 landscape:max-w-lg">
        <video
          src="/splash%20screen/splash1.mp4"
          muted
          playsInline
          autoPlay
          onEnded={handleVideoEnded}
          onError={handleVideoError}
          className="w-full h-auto rounded-2xl shadow-2xl"
        />
      </div>

      {/* Indicador de toque para pular */}
      <div className="absolute bottom-8 left-0 right-0 text-center z-10 landscape:bottom-4">
        <p className="text-sm text-[var(--color-text-secondary)] opacity-60 animate-pulse">
          Toque para pular
        </p>
      </div>
    </div>
  )
}
