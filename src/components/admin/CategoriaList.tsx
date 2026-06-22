import React, { useState } from 'react'
import { Plus, Pencil, Trash2, AlertTriangle } from 'lucide-react'
import { useCategorias } from '../../hooks/admin/useCategorias'
import { Categoria } from '../../types'
import { CategoriaModal } from './CategoriaModal'
import { EmptyState } from './EmptyState'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'

export const CategoriaList: React.FC = () => {
  const { categorias, loading, error, create, update, remove } = useCategorias()
  const [modalOpen, setModalOpen] = useState(false)
  const [categoriaEditando, setCategoriaEditando] = useState<Categoria | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const handleSave = async (data: Omit<Categoria, 'id'>) => {
    if (categoriaEditando) {
      await update(categoriaEditando.id, data)
    } else {
      await create(data)
    }
    setModalOpen(false)
    setCategoriaEditando(null)
  }

  const handleDelete = async (id: string) => {
    await remove(id)
    setConfirmDelete(null)
  }

  if (loading) return <LoadingState />
  if (error) return <ErrorState mensagem="Erro ao carregar categorias." onRetry={() => window.location.reload()} />

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[var(--admin-text)]">Categorias</h2>
        <button
          onClick={() => {
            setCategoriaEditando(null)
            setModalOpen(true)
          }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--admin-primary)] text-white rounded-lg hover:bg-[var(--admin-primary-hover)]"
        >
          <Plus className="w-5 h-5" />
          Adicionar
        </button>
      </div>

      {categorias.length === 0 ? (
        <EmptyState
          titulo="Nenhuma categoria cadastrada"
          descricao="Clique em + para adicionar uma nova categoria."
          acao={
            <button
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--admin-primary)] text-white rounded-lg hover:bg-[var(--admin-primary-hover)]"
            >
              <Plus className="w-5 h-5" />
              Adicionar categoria
            </button>
          }
        />
      ) : (
        <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] overflow-hidden">
          <table className="w-full">
            <thead className="bg-[var(--admin-bg)]">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-[var(--admin-text-secondary)]">Ordem</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-[var(--admin-text-secondary)]">Nome</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-[var(--admin-text-secondary)]">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {categorias.map((cat) => (
                <tr key={cat.id} className="hover:bg-[var(--admin-border)]">
                  <td className="px-4 py-3 text-sm text-[var(--admin-text-secondary)]">{cat.ordem}</td>
                  <td className="px-4 py-3 text-sm text-[var(--admin-text)] font-medium">{cat.nome}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setCategoriaEditando(cat)
                          setModalOpen(true)
                        }}
                        className="p-2 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded-lg"
                        aria-label={`Editar ${cat.nome}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(cat.id)}
                        className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg"
                        aria-label={`Excluir ${cat.nome}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalOpen && (
        <CategoriaModal
          categoria={categoriaEditando}
          onClose={() => {
            setModalOpen(false)
            setCategoriaEditando(null)
          }}
          onSave={handleSave}
        />
      )}

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[var(--admin-surface)] rounded-xl shadow-xl w-full max-w-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-amber-500" />
              <h3 className="text-lg font-semibold text-[var(--admin-text)]">Tem certeza?</h3>
            </div>
            <p className="text-sm text-[var(--admin-text-secondary)] mb-6">
              Os produtos desta categoria não serão excluídos, mas ficarão sem categoria.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded-lg"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleDelete(confirmDelete)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CategoriaList
