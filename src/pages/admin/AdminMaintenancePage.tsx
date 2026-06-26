import { PanelsTopLeft } from 'lucide-react'

export function AdminMaintenancePage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <PanelsTopLeft className="w-16 h-16 text-[var(--admin-primary)] mb-6" />

      <p className="text-lg text-[var(--admin-text-secondary)] max-w-md">
        Acesse os itens do menu lateral para gerenciar pedidos, produtos, categorias e configurações do sistema.
      </p>
    </div>
  )
}
