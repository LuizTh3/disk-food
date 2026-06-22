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
        <h2 className="text-2xl font-bold text-gray-800">Categorias</h2>
        <button
          onClick={() => {
            setCategoriaEditando(null)
            setModalOpen(true)
          }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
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
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <Plus className="w-5 h-5" />
              Adicionar categoria
            </button>
          }
        />
      ) : (
        <div className="bg-white rounded-xl border overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Ordem</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nome</th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-600">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {categorias.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-700">{cat.ordem}</td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-medium">{cat.nome}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setCategoriaEditando(cat)
                          setModalOpen(true)
                        }}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        aria-label={`Editar ${cat.nome}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setConfirmDelete(cat.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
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
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-amber-500" />
              <h3 className="text-lg font-semibold">Tem certeza?</h3>
            </div>
            <p className="text-sm text-gray-600 mb-6">
              Os produtos desta categoria não serão excluídos, mas ficarão sem categoria.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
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
