import React from 'react'
import { Plus, Trash2, ChevronUp, ChevronDown, Eye, EyeOff } from 'lucide-react'
import { Subcategoria } from '../../types'
import { SubcategoriaItemForm } from './SubcategoriaItemForm'

interface SubcategoriaFormProps {
  subcategorias: Subcategoria[]
  onAdicionar: () => void
  onRemover: (id: string) => void
  onAtualizar: (id: string, campos: Partial<Pick<Subcategoria, 'titulo' | 'modo' | 'limite'>>) => void
  onAdicionarItem: (subcategoriaId: string) => void
  onRemoverItem: (subcategoriaId: string, itemId: string) => void
  onAtualizarItem: (subcategoriaId: string, itemId: string, campos: { nome?: string; valor?: number }) => void
  onMoverItem: (subcategoriaId: string, itemId: string, direcao: 'cima' | 'baixo') => void
  onMover: (id: string, direcao: 'cima' | 'baixo') => void
  onAlternarAtivoSubcategoria?: (id: string) => void
  onAlternarAtivoItem?: (subcategoriaId: string, itemId: string) => void
}

export const SubcategoriaForm: React.FC<SubcategoriaFormProps> = ({
  subcategorias,
  onAdicionar,
  onRemover,
  onAtualizar,
  onAdicionarItem,
  onRemoverItem,
  onAtualizarItem,
  onMoverItem,
  onMover,
  onAlternarAtivoSubcategoria,
  onAlternarAtivoItem,
}) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-[var(--admin-text-secondary)]">
          Subcategorias *
        </label>
        <button
          type="button"
          onClick={onAdicionar}
          className="inline-flex items-center gap-1 text-sm text-[var(--admin-primary)] hover:text-[var(--admin-primary-hover)]"
        >
          <Plus className="w-4 h-4" />
          Adicionar subcategoria
        </button>
      </div>

      {subcategorias.length === 0 && (
        <p className="text-sm text-[var(--admin-text-secondary)] italic">
          Nenhuma subcategoria adicionada.
        </p>
      )}

      <div className="space-y-4">
        {subcategorias.map((sub, idx) => (
          <div
            key={sub.id}
            className="p-4 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--admin-text-secondary)] uppercase tracking-wider">
                Subcategoria {idx + 1}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onAlternarAtivoSubcategoria?.(sub.id)}
                  className={`p-1 rounded ${(sub.ativo ?? true) ? 'text-green-400 hover:bg-green-900/30' : 'text-red-400 hover:bg-red-900/30'}`}
                  aria-label={(sub.ativo ?? true) ? 'Inativar subcategoria' : 'Ativar subcategoria'}
                  title={(sub.ativo ?? true) ? 'Inativar' : 'Ativar'}
                >
                  {(sub.ativo ?? true) ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => onMover(sub.id, 'cima')}
                  disabled={idx === 0}
                  className="p-1 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded disabled:opacity-30"
                  aria-label="Mover subcategoria para cima"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onMover(sub.id, 'baixo')}
                  disabled={idx === subcategorias.length - 1}
                  className="p-1 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded disabled:opacity-30"
                  aria-label="Mover subcategoria para baixo"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onRemover(sub.id)}
                  className="p-1 text-red-400 hover:bg-red-900/30 rounded"
                  aria-label="Remover subcategoria"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-3 sm:col-span-1">
                <label
                  htmlFor={`sub-titulo-${sub.id}`}
                  className="block text-xs text-[var(--admin-text-secondary)] mb-1"
                >
                  Título *
                </label>
                <input
                  id={`sub-titulo-${sub.id}`}
                  type="text"
                  value={sub.titulo}
                  onChange={(e) => onAtualizar(sub.id, { titulo: e.target.value })}
                  placeholder="Ex: Sabores"
                  className="w-full px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-surface)] text-[var(--admin-text)] text-sm focus:ring-2 focus:ring-[var(--admin-primary)]"
                  aria-required="true"
                />
              </div>

              <div className="col-span-2 sm:col-span-1">
                <label
                  htmlFor={`sub-modo-${sub.id}`}
                  className="block text-xs text-[var(--admin-text-secondary)] mb-1"
                >
                  Modo *
                </label>
                <select
                  id={`sub-modo-${sub.id}`}
                  value={sub.modo}
                  onChange={(e) =>
                    onAtualizar(sub.id, { modo: e.target.value as Subcategoria['modo'] })
                  }
                  className="w-full px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-surface)] text-[var(--admin-text)] text-sm focus:ring-2 focus:ring-[var(--admin-primary)]"
                  aria-required="true"
                >
                  <option value="gratuito">Gratuito</option>
                  <option value="pago">Pago</option>
                </select>
              </div>

              <div className="col-span-1">
                <label
                  htmlFor={`sub-limite-${sub.id}`}
                  className="block text-xs text-[var(--admin-text-secondary)] mb-1"
                >
                  Limite *
                </label>
                <input
                  id={`sub-limite-${sub.id}`}
                  type="number"
                  min="0"
                  value={sub.limite}
                  onChange={(e) => onAtualizar(sub.id, { limite: Math.max(0, Number(e.target.value)) })}
                  onWheel={(e) => e.currentTarget.blur()}
                  className="w-full px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-surface)] text-[var(--admin-text)] text-sm focus:ring-2 focus:ring-[var(--admin-primary)]"
                  aria-required="true"
                  aria-describedby={`sub-limite-desc-${sub.id}`}
                />
                <p id={`sub-limite-desc-${sub.id}`} className="text-xs text-[var(--admin-text-secondary)] mt-0.5">
                  0 = bloqueado
                </p>
              </div>
            </div>

            <SubcategoriaItemForm
              itens={sub.itens}
              subcategoriaId={sub.id}
              onAdicionar={() => onAdicionarItem(sub.id)}
              onRemover={(itemId) => onRemoverItem(sub.id, itemId)}
              onAtualizar={(itemId, campos) => onAtualizarItem(sub.id, itemId, campos)}
              onMover={(itemId, direcao) => onMoverItem(sub.id, itemId, direcao)}
              onAlternarAtivo={(itemId) => onAlternarAtivoItem?.(sub.id, itemId)}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
