import { StatusPedido } from '../../types'

interface StatusFilterProps {
  value: StatusPedido | 'todos'
  onChange: (status: StatusPedido | 'todos') => void
}

const opcoes: { label: string; value: StatusPedido | 'todos' }[] = [
  { label: 'Todos', value: 'todos' },
  { label: 'Aguardando', value: 'aguardando' },
  { label: 'Em Preparo', value: 'em_preparo' },
  { label: 'Saiu p/ Entrega', value: 'saiu_para_entrega' },
  { label: 'Entregue', value: 'entregue' },
  { label: 'Finalizado', value: 'finalizado' },
  { label: 'Cancelado', value: 'cancelado' },
]

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Filtrar por status">
      {opcoes.map((opcao) => (
        <button
          key={opcao.value}
          type="button"
          role="radio"
          aria-checked={value === opcao.value}
          onClick={() => onChange(opcao.value)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            value === opcao.value
              ? 'bg-[var(--admin-primary)] text-white'
              : 'bg-[var(--admin-surface)] border border-[var(--admin-border)] text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)]'
          }`}
        >
          {opcao.label}
        </button>
      ))}
    </div>
  )
}
