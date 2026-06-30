import React from 'react'
import { Plus, Trash2, ChevronUp, ChevronDown, Eye, EyeOff } from 'lucide-react'
import { SubcategoriaItem } from '../../types'

interface SubcategoriaItemFormProps {
  itens: SubcategoriaItem[]
  subcategoriaId: string
  onAdicionar: () => void
  onRemover: (itemId: string) => void
  onAtualizar: (itemId: string, campos: { nome?: string; valor?: number }) => void
  onMover: (itemId: string, direcao: 'cima' | 'baixo') => void
  onAlternarAtivo?: (itemId: string) => void
}

export const SubcategoriaItemForm: React.FC<SubcategoriaItemFormProps> = ({
  itens,
  onAdicionar,
  onRemover,
  onAtualizar,
  onMover,
  onAlternarAtivo,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-[var(--admin-text-secondary)]">
          Itens
        </span>
        <button
          type="button"
          onClick={onAdicionar}
          className="inline-flex items-center gap-1 text-xs text-[var(--admin-primary)] hover:text-[var(--admin-primary-hover)]"
        >
          <Plus className="w-3 h-3" />
          Adicionar item
        </button>
      </div>

      {itens.length === 0 && (
        <p className="text-xs text-[var(--admin-text-secondary)] italic">
          Nenhum item adicionado.
        </p>
      )}

      <div className="space-y-2">
        {itens.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center gap-2 p-2 bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-lg"
          >
            <div className="flex flex-col gap-0.5">
              <button
                type="button"
                onClick={() => onAlternarAtivo?.(item.id)}
                className={`p-0.5 rounded ${(item.ativo ?? true) ? 'text-green-400 hover:bg-green-900/30' : 'text-red-400 hover:bg-red-900/30'}`}
                aria-label={(item.ativo ?? true) ? 'Inativar item' : 'Ativar item'}
                title={(item.ativo ?? true) ? 'Inativar' : 'Ativar'}
              >
                {(item.ativo ?? true) ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              </button>
              <button
                type="button"
                onClick={() => onMover(item.id, 'cima')}
                disabled={idx === 0}
                className="p-0.5 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded disabled:opacity-30"
                aria-label="Mover item para cima"
              >
                <ChevronUp className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => onMover(item.id, 'baixo')}
                disabled={idx === itens.length - 1}
                className="p-0.5 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded disabled:opacity-30"
                aria-label="Mover item para baixo"
              >
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>

            <input
              type="text"
              value={item.nome}
              onChange={(e) => onAtualizar(item.id, { nome: e.target.value })}
              placeholder="Nome do item"
              className="flex-1 min-w-0 px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] text-sm focus:ring-2 focus:ring-[var(--admin-primary)]"
              aria-label="Nome do item"
              aria-required="true"
            />

            <div className="flex items-center gap-1 shrink-0">
              <span className="text-xs text-[var(--admin-text-secondary)]">R$</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={item.valor}
                onChange={(e) => onAtualizar(item.id, { valor: Math.max(0, Number(e.target.value)) })}
                onWheel={(e) => e.currentTarget.blur()}
                className="w-20 px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] text-sm focus:ring-2 focus:ring-[var(--admin-primary)]"
                aria-label="Valor do item (0 = grátis)"
              />
            </div>

            <button
              type="button"
              onClick={() => onRemover(item.id)}
              className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg shrink-0"
              aria-label="Remover item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
