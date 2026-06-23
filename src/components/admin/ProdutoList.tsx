import React, { useState } from 'react'
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react'
import { useProdutos } from '../../hooks/admin/useProdutos'
import { useCategorias } from '../../hooks/admin/useCategorias'
import { Produto } from '../../types'
import { ProdutoForm } from './ProdutoForm'
import { EmptyState } from './EmptyState'
import { LoadingState } from './LoadingState'
import { ErrorState } from './ErrorState'
import { formatarPreco, formatarFaixaPreco } from '../../utils/formatters'

export const ProdutoList: React.FC = () => {
  const { produtos, loading, error, create, update, remove } = useProdutos()
  const { categorias } = useCategorias()
  const [formOpen, setFormOpen] = useState(false)
  const [produtoEditando, setProdutoEditando] = useState<Produto | null>(null)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const produtosPorCategoria = () => {
    const map = new Map<string, Produto[]>()
    const semCategoria: Produto[] = []

    produtos.forEach((p) => {
      if (p.categoriaId && categorias.some((c) => c.id === p.categoriaId)) {
        const lista = map.get(p.categoriaId) || []
        lista.push(p)
        map.set(p.categoriaId, lista)
      } else {
        semCategoria.push(p)
      }
    })

    return { map, semCategoria }
  }

  const handleSave = async (data: Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (produtoEditando) {
      await update(produtoEditando.id, data)
    } else {
      await create(data)
    }
    setFormOpen(false)
    setProdutoEditando(null)
  }

  const handleDelete = async (id: string) => {
    await remove(id)
    setConfirmDelete(null)
  }

  const renderProdutoCard = (produto: Produto) => (
    <div key={produto.id} className="flex items-center gap-4 p-4 bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-lg">
      {produto.imagemUrl ? (
        <img
          src={produto.imagemUrl}
          alt={produto.nome}
          className="w-16 h-16 object-cover rounded-lg"
        />
      ) : (
        <div className="w-16 h-16 bg-[var(--admin-bg)] rounded-lg flex items-center justify-center text-[var(--admin-text-secondary)] text-xs">
          Sem imagem
        </div>
      )}

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h4 className="font-medium text-[var(--admin-text)] truncate">{produto.nome}</h4>
          {produto.tipo === 'dinamico' && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-900/30 text-purple-400 text-xs rounded-full">
              Dinâmico
            </span>
          )}
          {!produto.ativo && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-600 text-gray-200 text-xs rounded-full">
              <EyeOff className="w-3 h-3" />
              Inativo
            </span>
          )}
          {produto.ativo && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-900/30 text-green-400 text-xs rounded-full">
              <Eye className="w-3 h-3" />
              Ativo
            </span>
          )}
        </div>
        <p className="text-sm text-[var(--admin-text-secondary)] mt-0.5">
          {produto.temVariacoes
            ? formatarFaixaPreco(produto.variacoes)
            : formatarPreco(produto.precoUnico || 0)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            setProdutoEditando(produto)
            setFormOpen(true)
          }}
          className="p-2 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded-lg"
          aria-label={`Editar ${produto.nome}`}
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button
          onClick={() => setConfirmDelete(produto.id)}
          className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg"
          aria-label={`Excluir ${produto.nome}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  )

  if (loading) return <LoadingState />
  if (error) return <ErrorState mensagem="Erro ao carregar produtos." onRetry={() => window.location.reload()} />

  const { map, semCategoria } = produtosPorCategoria()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-[var(--admin-text)]">Produtos</h2>
        <button
          onClick={() => {
            setProdutoEditando(null)
            setFormOpen(true)
          }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--admin-primary)] text-white rounded-lg hover:bg-[var(--admin-primary-hover)]"
        >
          <Plus className="w-5 h-5" />
          Adicionar
        </button>
      </div>

      {produtos.length === 0 ? (
        <EmptyState
          titulo="Nenhum produto cadastrado"
          descricao="Clique em + para adicionar um novo produto."
          acao={
            <button
              onClick={() => setFormOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--admin-primary)] text-white rounded-lg hover:bg-[var(--admin-primary-hover)]"
            >
              <Plus className="w-5 h-5" />
              Adicionar produto
            </button>
          }
        />
      ) : (
        <div className="space-y-8">
          {categorias.map((cat) => {
            const lista = map.get(cat.id) || []
            if (lista.length === 0) return null
            return (
              <div key={cat.id}>
                <h3 className="text-lg font-semibold text-[var(--admin-text)] mb-3">{cat.nome}</h3>
                <div className="space-y-3">
                  {lista.map(renderProdutoCard)}
                </div>
              </div>
            )
          })}

          {semCategoria.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-[var(--admin-text-secondary)] mb-3">Sem categoria</h3>
              <div className="space-y-3">
                {semCategoria.map(renderProdutoCard)}
              </div>
            </div>
          )}
        </div>
      )}

      {formOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-auto">
          <div className="bg-[var(--admin-surface)] rounded-xl shadow-xl w-full max-w-3xl max-h-[90vh] overflow-auto p-6">
            <ProdutoForm
              produto={produtoEditando}
              onSave={handleSave}
              onCancel={() => {
                setFormOpen(false)
                setProdutoEditando(null)
              }}
            />
          </div>
        </div>
      )}

      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-[var(--admin-surface)] rounded-xl shadow-xl w-full max-w-sm p-6">
            <h3 className="text-lg font-semibold text-[var(--admin-text)] mb-4">Confirmar exclusão</h3>
            <p className="text-sm text-[var(--admin-text-secondary)] mb-6">
              Tem certeza que deseja excluir este produto?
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

export default ProdutoList
