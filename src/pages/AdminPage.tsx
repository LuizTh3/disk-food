import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu } from 'lucide-react'
import AdminSidebar from '../components/admin/AdminSidebar'
import { useAdminNotificacaoSonora } from '../hooks/admin/useAdminNotificacaoSonora'

export const AdminPage: React.FC = () => {
  useAdminNotificacaoSonora()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[var(--admin-bg)]">
      <AdminSidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div className="flex-1 flex flex-col min-h-screen">
        {/* Mobile Header */}
        <header className="md:hidden flex items-center gap-3 p-4 bg-[var(--admin-surface)] border-b border-[var(--admin-border)]">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
            className="p-2 rounded-lg hover:bg-[var(--admin-border)] transition-colors"
          >
            <Menu className="w-6 h-6 text-[var(--admin-text)]" />
          </button>
          <h1 className="text-lg font-bold text-[var(--admin-text)]">Painel Admin</h1>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminPage
