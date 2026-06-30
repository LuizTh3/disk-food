import React, { useState, useEffect } from 'react'
import { Save, Plus, Trash2, AlertCircle } from 'lucide-react'
import { Produto, Variacao, UnidadeMedida, TipoProduto } from '../../types'
import { useCategorias } from '../../hooks/admin/useCategorias'
import { useProdutoDinamico } from '../../hooks/admin/useProdutoDinamico'
import { ImageUploader } from './ImageUploader'
import { SubcategoriaForm } from './SubcategoriaForm'
import { validarNome, validarPreco, validarVariacoes } from '../../utils/validators'

interface ProdutoFormProps {
  produto?: Produto | null
  onSave: (data: Omit<Produto, 'id' | 'createdAt' | 'updatedAt'>) => void
  onCancel: () => void
}

const UNIDADES: UnidadeMedida[] = ['ml', 'g', 'mg', 'L', 'unidade']

export const ProdutoForm: React.FC<ProdutoFormProps> = ({ produto, onSave, onCancel }) => {
  const { categorias } = useCategorias()

  const [nome, setNome] = useState('')
  const [descricao, setDescricao] = useState('')
  const [categoriaId, setCategoriaId] = useState('')
  const [tipo, setTipo] = useState<TipoProduto>('simples')
  const [precoUnico, setPrecoUnico] = useState('')
  const [variacoes, setVariacoes] = useState<Variacao[]>([])
  const [imagemUrl, setImagemUrl] = useState('')
  const [ativo, setAtivo] = useState(true)
  const [ordem, setOrdem] = useState('')
  const [erros, setErros] = useState<Record<string, string>>({})

  const {
    subcategorias,
    erro: erroDinamico,
    adicionarSubcategoria,
    removerSubcategoria,
    atualizarSubcategoria,
    adicionarItem,
    removerItem,
    atualizarItem,
    moverItem,
    moverSubcategoria,
    alternarAtivoSubcategoria,
    alternarAtivoItem,
    carregar: carregarSubcategorias,
    validar: validarSubcategoriasHook,
    limpar: limparSubcategorias,
  } = useProdutoDinamico()

  useEffect(() => {
    if (produto) {
      setNome(produto.nome)
      setDescricao(produto.descricao || '')
      setCategoriaId(produto.categoriaId)
      setTipo(produto.tipo || 'simples')
      setPrecoUnico(produto.precoUnico ? String(produto.precoUnico) : '')
      setVariacoes(produto.variacoes || [])
      setImagemUrl(produto.imagemUrl || '')
      setAtivo(produto.ativo)
      setOrdem(String(produto.ordem ?? 0))
      if (produto.subcategorias) {
        carregarSubcategorias(produto.subcategorias)
      }
    } else {
      setNome('')
      setDescricao('')
      setCategoriaId('')
      setTipo('simples')
      setPrecoUnico('')
      setVariacoes([])
      setImagemUrl('')
      setAtivo(true)
      setOrdem('')
      limparSubcategorias()
    }
    setErros({})
  }, [produto, carregarSubcategorias, limparSubcategorias])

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

    if (tipo === 'simples') {
      const erroPreco = validarPreco(Number(precoUnico))
      if (erroPreco) novosErros.precoUnico = erroPreco
    } else if (tipo === 'dinamico' && precoUnico) {
      const erroPreco = validarPreco(Number(precoUnico))
      if (erroPreco) novosErros.precoUnico = erroPreco
    } else if (tipo === 'variacoes') {
      const erroVar = validarVariacoes(variacoes)
      if (erroVar) novosErros.variacoes = erroVar
    } else if (tipo === 'dinamico') {
      if (!validarSubcategoriasHook()) {
        novosErros.subcategorias = erroDinamico || 'Verifique as subcategorias.'
      }
    }

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros)
      return
    }

    const ordemNum = ordem ? Number(ordem) : 0

    const payload: Record<string, unknown> = {
      nome,
      categoriaId,
      tipo,
      temVariacoes: tipo === 'variacoes',
      precoUnico: tipo === 'simples' || tipo === 'dinamico' ? (precoUnico ? Number(precoUnico) : null) : null,
      variacoes: tipo === 'variacoes' ? variacoes : [],
      subcategorias: tipo === 'dinamico' ? subcategorias : [],
      ativo,
      ordem: ordemNum,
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
          <label htmlFor="prod-ordem" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Ordem
          </label>
          <input
            id="prod-ordem"
            type="number"
            min="0"
            value={ordem}
            onChange={(e) => setOrdem(e.target.value)}
            onWheel={(e) => e.currentTarget.blur()}
            placeholder="0"
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)]"
          />
          <p className="mt-1 text-xs text-[var(--admin-text-secondary)]">Número da ordem de exibição. Menor valor aparece primeiro.</p>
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

        <div>
          <label className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-2">
            Tipo do produto *
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['simples', 'variacoes', 'dinamico'] as TipoProduto[]).map((opcao) => (
              <button
                key={opcao}
                type="button"
                onClick={() => setTipo(opcao)}
                className={`px-4 py-3 rounded-lg border-2 text-sm font-medium transition-all ${
                  tipo === opcao
                    ? 'border-[var(--admin-primary)] bg-[var(--admin-primary)]/10 text-[var(--admin-primary)]'
                    : 'border-[var(--admin-border)] text-[var(--admin-text-secondary)] hover:border-[var(--admin-primary)]/50'
                }`}
                aria-pressed={tipo === opcao}
              >
                {opcao === 'simples' && 'Simples'}
                {opcao === 'variacoes' && 'Com Variações'}
                {opcao === 'dinamico' && 'Dinâmico'}
              </button>
            ))}
          </div>
        </div>

        {(tipo === 'simples' || tipo === 'dinamico') && (
          <div>
            <label htmlFor="prod-preco" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
              {tipo === 'dinamico' ? 'Preço base' : 'Preço único'} {tipo === 'simples' ? '*' : '(opcional)'}
            </label>
            <input
              id="prod-preco"
              type="number"
              step="0.01"
              min="0"
              value={precoUnico}
              onChange={(e) => setPrecoUnico(e.target.value)}
              onWheel={(e) => e.currentTarget.blur()}
              className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)]"
              aria-required={tipo === 'simples' ? 'true' : 'false'}
              aria-describedby={erros.precoUnico ? 'erro-prod-preco' : undefined}
            />
            {erros.precoUnico && <p id="erro-prod-preco" className="mt-1 text-sm text-red-400" role="alert">{erros.precoUnico}</p>}
          </div>
        )}

        {tipo === 'variacoes' && (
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

        {tipo === 'dinamico' && (
          <div>
            {erros.subcategorias && (
              <div className="flex items-center gap-2 mb-3 p-3 bg-red-900/20 border border-red-500/30 rounded-lg" role="alert">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <p className="text-sm text-red-400">{erros.subcategorias}</p>
              </div>
            )}
            {erroDinamico && (
              <div className="flex items-center gap-2 mb-3 p-3 bg-red-900/20 border border-red-500/30 rounded-lg" role="alert">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <p className="text-sm text-red-400">{erroDinamico}</p>
              </div>
            )}
            <SubcategoriaForm
              subcategorias={subcategorias}
              onAdicionar={adicionarSubcategoria}
              onRemover={removerSubcategoria}
              onAtualizar={atualizarSubcategoria}
              onAdicionarItem={adicionarItem}
              onRemoverItem={removerItem}
              onAtualizarItem={atualizarItem}
              onMoverItem={moverItem}
              onMover={moverSubcategoria}
              onAlternarAtivoSubcategoria={alternarAtivoSubcategoria}
              onAlternarAtivoItem={alternarAtivoItem}
            />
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
