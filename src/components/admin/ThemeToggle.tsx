import { Sun, Moon } from 'lucide-react'
import { useAdminTheme } from '../../hooks/admin/useAdminTheme'

export function ThemeToggle() {
  const { theme, toggle } = useAdminTheme()

  return (
    <button
      onClick={toggle}
      aria-label={theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
      title={theme === 'light' ? 'Tema escuro' : 'Tema claro'}
      className="p-2 rounded-lg hover:bg-[var(--admin-border)] transition-colors text-[var(--admin-text-secondary)]"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5 text-blue-500" />
      ) : (
        <Sun className="w-5 h-5 text-yellow-500" />
      )}
    </button>
  )
}
