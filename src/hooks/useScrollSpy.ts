import { useState, useEffect, useCallback } from 'react'

export function useScrollSpy(categoryIds: string[], options?: IntersectionObserverInit) {
  const [activeId, setActiveId] = useState<string | null>(null)

  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const visibleEntries = entries.filter((entry) => entry.isIntersecting)
    if (visibleEntries.length > 0) {
      // Seleciona a entrada com maior ratio de interseção
      const mostVisible = visibleEntries.reduce((prev, current) =>
        prev.intersectionRatio > current.intersectionRatio ? prev : current
      )
      setActiveId(mostVisible.target.id)
    }
  }, [])

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-80px 0px -40% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
      ...options,
    }

    const observer = new IntersectionObserver(handleIntersection, observerOptions)

    categoryIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) {
        observer.observe(element)
      }
    })

    return () => {
      observer.disconnect()
    }
  }, [categoryIds, handleIntersection, options])

  return activeId
}
