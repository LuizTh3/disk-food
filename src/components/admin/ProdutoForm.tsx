import React, { useState, useEffect } from 'react'
import { Save, Plus, Trash2 } from 'lucide-react'
import { Produto, Variacao, UnidadeMedida } from '../../types'
import { useCategorias } from '../../hooks/admin/useCategorias'
import { ImageUploader } from './ImageUploader'
import { validarNome, validarPreco, validarVariacoes } from '../../utils/validators'

interface ProdutoFormProps {
  produto?: Produto | null
  onSave: (data: Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

const UNIDADES: UnidadeMedida[] = ['ml', 'g', 'mg', 'L', 'unidade', 'bolas']

export const ProdutoForm: React.FC<ProdutoFormProps> = ({ produto, onSave, onCancel }) => {
  const { categorias } = useCategorias()

  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [categoriaId, setCategoriaId] = useState('')
  const [temVariacoes, setTemVariacoes] = useState(false)
  const [precoUnico, setPrecoUnico] = useState('')
  const [variacoes, setVariacoes] = useState<Variacao[]>([])
  const [imagemUrl, setImagemUrl] = useState('')
  const [ativo, setAtivo] = useState(true)
  const [erros, setErros] = useState<Record<string, string>>({})

  useEffect(() => {
    if (produto) {
      setNome(produto.nome)
      setDescricao(produto.descricao || '')
      setCategoriaId(produto.categoriaId)
      setTemVariacoes(produto.temVariacoes)
      setPrecoUnico(produto.precoUnico ? String(produto.precoUnico) : '')
      setVariacoes(produto.variacoes || [])
      setImagemUrl(produto.imagemUrl || '')
      setAtivo(produto.ativo)
    } else {
      setNome('')
      setDescricao('')
      setCategoriaId('')
      setTemVariacoes(false)
      setPrecoUnico('')
      setVariacoes([])
      setImagemUrl('')
      setAtivo(true)
    }
    setErros({})
  }, [produto])

  const addVariacao = () => {
    setVariacoes([...variacoes, { quantidade: 0, unidade: 'ml', preco: 0 }])
  }

  const removeVariacao = (index: number) => {
    setVariacoes(variacoes.filter((_, i) => i !== index))
  }

  const updateVariacao = (index: number, field: keyof Variacao, value: string | number) => {
    const novas = [...variacoes]
    novas[index] = { ...novas[index], [field]: value }
    setVariacoes(novas)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setErros({})

    const novosErros: Record<string, string> = {}
    const erroNome = validarNome(nome)
    if (erroNome) novosErros.nome = erroNome
    if (!categoriaId) novosErros.categoriaId = 'Selecione uma categoria.'

    if (!temVariacoes) {
      const erroPreco = validarPreco(Number(precoUnico))
      if (erroPreco) novosErros.precoUnico = erroPreco
    } else {
      const erroVar = validarVariacoes(variacoes)
      if (erroVar) novosErros.variacoes = erroVar
    }

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros)
      return
    }

    const payload: Record<string, unknown> = {
      nome,
      categoriaId,
      temVariacoes,
      precoUnico: temVariacoes ? null : Number(precoUnico),
      variacoes: temVariacoes ? variacoes : [],
      ativo,
    }

    if (descricao) {
      payload.descricao = descricao
    }

    if (imagemUrl) {
      payload.imagemUrl = imagemUrl
    }

    onSave(payload as Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>)
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold text-[var(--admin-text)] mb-6">
        {produto ? 'Editar Produto' : 'Novo Produto'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="prod-nome" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Nome *
          </label>
          <input
            id="prod-nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)]"
            aria-required="true"
            aria-describedby={erros.nome ? 'erro-prod-nome' : undefined}
          />
          {erros.nome && <p id="erro-prod-nome" className="mt-1 text-sm text-red-400" role="alert">{erros.nome}</p>}
        </div>

        <div>
          <label htmlFor="prod-categoria" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Categoria *
          </label>
          <select
            id="prod-categoria"
            value={categoriaId}
            onChange={(e) => setCategoriaId(e.target.value)}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)]"
            aria-required="true"
            aria-describedby={erros.categoriaId ? 'erro-prod-cat' : undefined}
          >
            <option value="">Selecione...</option>
            {categorias.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.nome}</option>
            ))}
          </select>
          {erros.categoriaId && <p id="erro-prod-cat" className="mt-1 text-sm text-red-400" role="alert">{erros.categoriaId}</p>}
        </div>

        <div>
          <label htmlFor="prod-descricao" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Descrição
          </label>
          <textarea
            id="prod-descricao"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)]"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            id="prod-variacoes"
            type="checkbox"
            checked={temVariacoes}
            onChange={(e) => setTemVariacoes(e.target.checked)}
            className="w-5 h-5 text-[var(--admin-primary)]"
          />
          <label htmlFor="prod-variacoes" className="text-sm font-medium text-[var(--admin-text-secondary)]">
            Este produto tem mais de um tamanho?
          </label>
        </div>

        {!temVariacoes ? (
          <div>
            <label htmlFor="prod-preco" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
              Preço único *
            </label>
            <input
              id="prod-preco"
              type="number"
              step="0.01"
              min="0"
              value={precoUnico}
              onChange={(e) => setPrecoUnico(e.target.value)}
              className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)]"
              aria-required="true"
              aria-describedby={erros.precoUnico ? 'erro-prod-preco' : undefined}
            />
            {erros.precoUnico && <p id="erro-prod-preco" className="mt-1 text-sm text-red-400" role="alert">{erros.precoUnico}</p>}
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-[var(--admin-text-secondary)]">Variações *</label>
              <button
                type="button"
                onClick={addVariacao}
                className="inline-flex items-center gap-1 text-sm text-[var(--admin-primary)] hover:text-[var(--admin-primary-hover)]"
              >
                <Plus className="w-4 h-4" />
                Adicionar variação
              </button>
            </div>

            {erros.variacoes && <p className="mb-2 text-sm text-red-400" role="alert">{erros.variacoes}</p>}

            <div className="space-y-3">
              {variacoes.map((v, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-[var(--admin-bg)] rounded-lg">
                  <input
                    type="number"
                    placeholder="Qtd"
                    value={v.quantidade}
                    onChange={(e) => updateVariacao(i, 'quantidade', Number(e.target.value))}
                    className="w-20 px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  />
                  <select
                    value={v.unidade}
                    onChange={(e) => updateVariacao(i, 'unidade', e.target.value)}
                    className="px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  >
                    {UNIDADES.map((u) => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Preço"
                    value={v.preco}
                    onChange={(e) => updateVariacao(i, 'preco', Number(e.target.value))}
                    className="w-28 px-3 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)]"
                  />
                  <button
                    type="button"
                    onClick={() => removeVariacao(i)}
                    className="p-2 text-red-400 hover:bg-red-900/30 rounded-lg"
                    aria-label="Remover variação"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-2">Imagem do produto</label>
          <ImageUploader
            pasta="produtos"
            imagemUrl={imagemUrl}
            onUpload={setImagemUrl}
            onError={(msg) => setErros((prev) => ({ ...prev, imagem: msg }))}
          />
          {erros.imagem && <p className="mt-1 text-sm text-red-400" role="alert">{erros.imagem}</p>}
        </div>

        <div className="flex items-center gap-3">
          <input
            id="prod-ativo"
            type="checkbox"
            checked={ativo}
            onChange={(e) => setAtivo(e.target.checked)}
            className="w-5 h-5 text-[var(--admin-primary)]"
          />
          <label htmlFor="prod-ativo" className="text-sm font-medium text-[var(--admin-text-secondary)]">
            Ativo (exibir no cardápio)
          </label>
        </div>

        <div className="flex items-center gap-3 pt-4">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--admin-primary)] text-white font-medium rounded-lg hover:bg-[var(--admin-primary-hover)]"
          >
            <Save className="w-5 h-5" />
            Salvar
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] rounded-lg"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  )
}

export default ProdutoForm
