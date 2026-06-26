import { useState, useEffect, useCallback, useRef } from 'react'

const SPLASH_STORAGE_KEY = 'diskfood_splash_last_seen'
const CYCLE_DURATION_MS = 12 * 60 * 60 * 1000 // 12 horas
const TIMEOUT_SECONDS = 4
const FADE_DURATION_MS = 750

type SplashScreenState = 'idle' | 'visible' | 'transitioning' | 'hidden' | 'skipped'

interface UseSplashScreenReturn {
  shouldShow: boolean
  isTransitioning: boolean
  skip: () => void
  startTransition: () => void
}

function getStorage(): Storage | null {
  try {
    const test = '__storage_test__'
    localStorage.setItem(test, test)
    localStorage.removeItem(test)
    return localStorage
  } catch {
    try {
      const test = '__session_test__'
      sessionStorage.setItem(test, test)
      sessionStorage.removeItem(test)
      return sessionStorage
    } catch {
      return null
    }
  }
}

function getLastSeenTimestamp(): number | null {
  const storage = getStorage()
  if (!storage) return null
  try {
    const raw = storage.getItem(SPLASH_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return typeof parsed.timestamp === 'number' ? parsed.timestamp : null
  } catch {
    return null
  }
}

function setLastSeenTimestamp(): void {
  const storage = getStorage()
  if (!storage) return
  try {
    storage.setItem(SPLASH_STORAGE_KEY, JSON.stringify({ timestamp: Date.now() }))
  } catch {
    // Silenciosamente falha se storage não está disponível
  }
}

function shouldShowSplash(): boolean {
  // Verifica preferência de movimento reduzido
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }

  const lastSeen = getLastSeenTimestamp()
  if (!lastSeen) return true

  return Date.now() - lastSeen > CYCLE_DURATION_MS
}

export function useSplashScreen(): UseSplashScreenReturn {
  const [state, setState] = useState<SplashScreenState>('idle')
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const fadeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (state === 'idle') {
      const show = shouldShowSplash()
      if (show) {
        setState('visible')
      } else {
        setState('hidden')
      }
    }
  }, [state])

  // Timeout de segurança de 4 segundos
  useEffect(() => {
    if (state === 'visible') {
      timeoutRef.current = setTimeout(() => {
        setState('skipped')
      }, TIMEOUT_SECONDS * 1000)
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }
  }, [state])

  const startTransition = useCallback(() => {
    if (state === 'visible') {
      setState('transitioning')
      // Limpa o timeout de segurança pois o vídeo terminou normalmente
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }
  }, [state])

  const skip = useCallback(() => {
    if (state === 'visible' || state === 'transitioning') {
      setState('skipped')
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
      if (fadeTimeoutRef.current) {
        clearTimeout(fadeTimeoutRef.current)
        fadeTimeoutRef.current = null
      }
    }
  }, [state])

  // Gerencia a transição de fade-out
  useEffect(() => {
    if (state === 'transitioning') {
      fadeTimeoutRef.current = setTimeout(() => {
        setLastSeenTimestamp()
        setState('hidden')
      }, FADE_DURATION_MS)
    } else if (state === 'skipped') {
      fadeTimeoutRef.current = setTimeout(() => {
        setLastSeenTimestamp()
        setState('hidden')
      }, FADE_DURATION_MS / 2) // Fade mais rápido quando pulado
    }
    return () => {
      if (fadeTimeoutRef.current) {
        clearTimeout(fadeTimeoutRef.current)
        fadeTimeoutRef.current = null
      }
    }
  }, [state])

  return {
    shouldShow: state === 'visible' || state === 'transitioning' || (state === 'idle' && shouldShowSplash()),
    isTransitioning: state === 'transitioning',
    skip,
    startTransition,
  }
}
