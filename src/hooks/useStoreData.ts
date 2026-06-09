import { useState, useEffect } from 'react'
import { MenuData } from '../types'

export function useStoreData(): MenuData | null {
  const [data, setData] = useState<MenuData | null>(null)

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/src/data/menu.json')
        const menuData: MenuData = await response.json()
        setData(menuData)
      } catch (error) {
        console.error('Erro ao carregar dados do cardápio:', error)
        setData(null)
      }
    }

    loadData()
  }, [])

  return data
}
