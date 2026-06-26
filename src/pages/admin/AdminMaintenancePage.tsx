import { Construction } from 'lucide-react'

export function AdminMaintenancePage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Construction className="w-16 h-16 text-[var(--admin-primary)] mb-6" />
      <h1 className="text-3xl font-bold text-[var(--admin-text)] mb-3">
        Painel em Manutenção
      </h1>
      <p className="text-lg text-[var(--admin-text-secondary)] max-w-md">
        O dashboard administrativo está em construção e estará disponível em breve. Acesse as configurações do estabelecimento em <strong>/configuracoes</strong> para gerenciar seus dados.
      </p>
    </div>
  )
}
