import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, List, Package, ClipboardList, X, LogOut, Table2, Cog } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { adminAuthService } from '../../services/adminAuthService'

interface AdminSidebarProps {
  mobileOpen: boolean
  onClose: () => void
}

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/pedidos', label: 'Pedidos', icon: ClipboardList },
  { to: '/admin/categorias', label: 'Categorias', icon: List },
  { to: '/admin/produtos', label: 'Produtos', icon: Package },
  { to: '/admin/mesas', label: 'Mesas', icon: Table2 },
  { to: '/admin/configuracoes', label: 'Configurações', icon: Cog },
]

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ mobileOpen, onClose }) => {
  const location = useLocation()

  const handleLogout = async () => {
    await adminAuthService.logout()
  }

  const navContent = (
    <nav className="flex flex-col gap-1 p-4 flex-1">
      {links.map((link) => {
        const isActive = location.pathname === link.to
        const Icon = link.icon
        return (
          <Link
            key={link.to}
            to={link.to}
            onClick={onClose}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive
                ? 'bg-[var(--admin-primary)] text-white'
                : 'text-[var(--admin-text)] hover:bg-[var(--admin-border)]'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{link.label}</span>
          </Link>
        )
      })}
    </nav>
  )

  const footerContent = (
    <div className="p-4 border-t border-[var(--admin-border)] flex items-center justify-between">
      <ThemeToggle />
      <button
        onClick={handleLogout}
        className="flex items-center gap-2 px-3 py-2 rounded-lg text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] transition-colors"
        aria-label="Sair"
        title="Sair"
      >
        <LogOut className="w-5 h-5 text-red-500" />
        <span className="text-sm text-red-500 font-medium">Sair</span>
      </button>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[var(--admin-surface)] border-r border-[var(--admin-border)] h-screen sticky top-0">
        <div className="p-4 border-b border-[var(--admin-border)]">
          <h1 className="text-xl font-bold text-[var(--admin-text)]">Painel Admin</h1>
        </div>
        {navContent}
        {footerContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="fixed top-0 left-0 w-64 h-full bg-[var(--admin-surface)] z-50 shadow-xl md:hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-[var(--admin-border)]">
              <h1 className="text-xl font-bold text-[var(--admin-text)]">Painel Admin</h1>
              <button onClick={onClose} aria-label="Fechar menu">
                <X className="w-6 h-6 text-[var(--admin-text-secondary)]" />
              </button>
            </div>
            {navContent}
            {footerContent}
          </aside>
        </>
      )}
    </>
  )
}

export default AdminSidebar
