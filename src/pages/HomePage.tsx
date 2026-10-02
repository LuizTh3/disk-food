import { useState, useEffect, useRef } from 'react'
import { XCircle } from 'lucide-react'
import { Header } from '../components/Header'
import { CategoryTags } from '../components/CategoryTags'
import { CategorySection } from '../components/CategorySection'
import { FloatingCart } from '../components/FloatingCart'
import { SkeletonLoader } from '../components/SkeletonLoader'
import { Layout } from '../components/Layout'
import { OrderModal } from '../components/OrderModal'
import { OrderItems } from '../components/OrderItems'
import { OrderTypeSelector } from '../components/OrderTypeSelector'
import { MesaCheckoutForm } from '../components/MesaCheckoutForm'
import { DeliveryForm } from '../components/DeliveryForm'
import { PaymentSelector } from '../components/PaymentSelector'
import { CustomerInfo } from '../components/CustomerInfo'
import { CheckoutSummary } from '../components/CheckoutSummary'
import { LoginModal } from '../components/LoginModal'
import { OrderConfirmationModal } from '../components/OrderConfirmationModal'
import { SplashScreen } from '../components/SplashScreen'
import { usePublicData } from '../hooks/usePublicData'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useOrderForm } from '../hooks/useOrderForm'
import { useCartStore } from '../store/cartStore'
import { useUserStore } from '../store/userStore'
import { gerarUidDoTelefone } from '../utils/hash'
import { criarEnderecoEntrega, enderecoEstruturadoEstaPreenchido } from '../utils/address'

type CheckoutStep = 'carrinho' | 'endereco' | 'cliente_pagamento' | 'resumo'

export default function HomePage() {
  const data = usePublicData()
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>('carrinho')

  const usuario = useUserStore((state) => state.usuario)
  const preenchidoRef = useRef(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!useUserStore.getState().isLoggedIn) {
        setIsLoginModalOpen(true)
      }
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  const itensCarrinho = useCartStore((state) => state.itens)
  const adicionarItem = useCartStore((state) => state.adicionar)
  const removerItem = useCartStore((state) => state.remover)
  const limparCarrinho = useCartStore((state) => state.limpar)
  const quantidadeTotal = itensCarrinho.reduce((acc, item) => acc + item.quantidade, 0)

  const { formData, errors, setField, validateField, validateAll, reset } = useOrderForm()

  // Calcular categoryIds de forma segura antes de qualquer early return
  // para garantir que useScrollSpy seja chamado consistentemente em toda renderização
  const categoryIds = data
    ? data.categorias
        .filter((cat) => data.itens.some((item) => item.categoriaId === cat.id && item.disponivel))
        .sort((a, b) => a.ordem - b.ordem)
        .map((cat) => cat.id)
    : []

  const spyActiveId = useScrollSpy(categoryIds)

  // Preenchimento automático de dados do usuário logado
  // DEVE ficar antes de qualquer early return para respeitar as Rules of Hooks
  useEffect(() => {
    if (!usuario || !isModalOpen || preenchidoRef.current) return

    if (formData.nome === '') {
      setField('nome', usuario.nome)
    }
    if (formData.contato === '') {
      const digitos = usuario.telefone.replace(/\D/g, '')
      const ddd = digitos.slice(2, 4)
      const numero = digitos.slice(4)
      setField('contato', `${ddd} ${numero.slice(0, 5)}-${numero.slice(5)}`)
    }
    const enderecoUsuario = usuario.endereco

    if (
      enderecoEstruturadoEstaPreenchido(enderecoUsuario) &&
      formData.bairro === '' &&
      formData.logradouro === '' &&
      formData.numero === ''
    ) {
      setField('bairro', enderecoUsuario.bairro)
      setField('logradouro', enderecoUsuario.logradouro)
      setField('numero', enderecoUsuario.numero)
      setField('pontoReferencia', enderecoUsuario.referencia || '')
    }
    preenchidoRef.current = true
  }, [
    isModalOpen,
    usuario,
    formData.nome,
    formData.contato,
    formData.bairro,
    formData.logradouro,
    formData.numero,
    setField,
  ])

  useEffect(() => {
    if (!isModalOpen) {
      preenchidoRef.current = false
    }
  }, [isModalOpen])

  useEffect(() => {
    if (data) {
      useCartStore.getState().limparIndisponiveis(data.itens)
    }
  }, [data])

  if (!data) {
    return (
      <Layout>
        <div className="p-4">
          <SkeletonLoader type="header" />
          <div className="mt-4 space-y-4">
            <SkeletonLoader type="category" />
            <SkeletonLoader type="item" />
            <SkeletonLoader type="item" />
          </div>
        </div>
      </Layout>
    )
  }

  const { estabelecimento, categorias, itens } = data

  const itensPedido = useCartStore.getState().obterItensComDetalhes(itens)
  const subtotal = useCartStore.getState().subtotal(itens)

  // Filtrar apenas categorias com itens disponíveis
  const categoriasComItens = categorias
    .filter((cat) => itens.some((item) => item.categoriaId === cat.id && item.disponivel))
    .sort((a, b) => a.ordem - b.ordem)

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(categoryId)
    const element = document.getElementById(categoryId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSubmitError(null)
    setCheckoutStep('carrinho')
    reset()
  }

  const handleOpenCart = () => {
    if (!estabelecimento.aberto) {
      alert('O estabelecimento está fechado no momento. Pedidos não podem ser realizados.')
      return
    }
    setSubmitError(null)
    setCheckoutStep('carrinho')
    setIsModalOpen(true)
  }

  const handleEnviarPedido = async () => {
    setSubmitError(null)
    if (!estabelecimento.aberto) return
    const resultado = validateAll(subtotal)
    if (!resultado.isValid || itensPedido.length === 0) return

    setSubmitting(true)
    try {
      let usuario = useUserStore.getState().usuario
      const { pedidoService } = await import('../services/pedidoService')
      const { usuarioService } = await import('../services/usuarioService')

      const digitosContato = formData.contato.replace(/\D/g, '')
      const telefoneE164 = `+55${digitosContato}`
      const uidLocal = await gerarUidDoTelefone(telefoneE164)
      const enderecoEntrega = formData.tipoPedido === 'delivery'
        ? criarEnderecoEntrega(
            formData.logradouro,
            formData.numero,
            formData.bairro,
            formData.pontoReferencia,
          )
        : null

      await usuarioService.criarOuAtualizarPerfil(uidLocal, {
        nome: formData.nome.trim(),
        telefone: telefoneE164,
      })

      const perfil = await usuarioService.buscarPerfil(uidLocal)
      if (perfil) {
        useUserStore.getState().login(perfil)
        usuario = perfil
      }

      if (usuario) {
        await pedidoService.criar({
          usuarioId: usuario.uid,
          itens: itensPedido.map((item) => ({
            produtoId: item.itemId,
            nome: item.nome,
            ...(item.nomeVariacao != null ? { nomeVariacao: item.nomeVariacao } : {}),
            precoUnitario: item.precoUnitario,
            ...(item.precoBase != null ? { precoBase: item.precoBase } : {}),
            quantidade: item.quantidade,
            precoTotal: item.precoTotal,
            ...(item.itensFilhos
              ? {
                  itensFilhos: item.itensFilhos.map((f) => ({
                    itemId: f.itemId,
                    itemNome: f.itemNome,
                    subcategoriaTitulo: f.subcategoriaTitulo,
                    quantidade: f.quantidade,
                    precoCobrado: f.precoCobrado,
                    modo: f.modo,
                  })),
                }
              : {}),
          })),
          subtotal,
          taxaEntrega: 0,
          freteDefinido: formData.tipoPedido !== 'delivery',
          total: subtotal,
          formaPagamento: formData.metodoPagamento || 'pix',
          modalidade: formData.tipoPedido || 'mesa',
          ...(formData.mesaId ? {
            mesaId: formData.mesaId,
            mesaIdentificador: formData.mesaIdentificador || '',
          } : {}),
          ...(formData.tipoPedido === 'mesa' ? {
            nomeCliente: formData.nome.trim(),
            contato: formData.contato,
          } : {}),
          ...(enderecoEntrega ? { enderecoEntrega } : {}),
          status: 'aguardando',
          observacoes: formData.observacoes,
          troco: formData.troco,
        })

        if (enderecoEntrega) {
          await usuarioService.atualizarEndereco(usuario.uid, enderecoEntrega)
          const perfilAtualizado = await usuarioService.buscarPerfil(usuario.uid)
          if (perfilAtualizado) {
            useUserStore.getState().setUsuario(perfilAtualizado)
          }
        }
      }

      limparCarrinho()
      handleCloseModal()
      setIsConfirmationOpen(true)
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao enviar pedido. Tente novamente.'
      setSubmitError(mensagem)
    } finally {
      setSubmitting(false)
    }
  }

  const enderecoPreenchido = Boolean(
    formData.bairro.trim() &&
      formData.logradouro.trim() &&
      formData.numero.trim(),
  )

  const dadosClientePreenchidos = Boolean(
    formData.nome.trim().length >= 3 &&
      formData.contato.replace(/\D/g, '').length >= 10,
  )

  const pagamentoPreenchido = formData.tipoPedido !== 'delivery' || Boolean(formData.metodoPagamento)

  const podeEnviar = (() => {
    if (!estabelecimento.aberto) return false
    if (itensPedido.length === 0) return false
    if (!formData.tipoPedido) return false
    if (!dadosClientePreenchidos) return false

    if (formData.tipoPedido === 'mesa') {
      if (!formData.mesaId) return false
    }

    if (formData.tipoPedido === 'delivery') {
      if (!enderecoPreenchido) return false
      if (!pagamentoPreenchido) return false
      if (formData.metodoPagamento === 'dinheiro' && formData.troco.trim()) {
        const valorTroco = parseFloat(formData.troco.replace(',', '.'))
        if (!isNaN(valorTroco) && valorTroco < subtotal) return false
      }
    }

    return true
  })()

  const podeAvancarCarrinho = Boolean(
    estabelecimento.aberto &&
      itensPedido.length > 0 &&
      formData.tipoPedido &&
      (formData.tipoPedido !== 'mesa' || formData.mesaId),
  )

  const podeAvancarEndereco = formData.tipoPedido === 'delivery' && enderecoPreenchido

  const podeAvancarClientePagamento = dadosClientePreenchidos && pagamentoPreenchido

  const handleAvancar = () => {
    setSubmitError(null)

    if (checkoutStep === 'carrinho') {
      if (!podeAvancarCarrinho) return
      setCheckoutStep(formData.tipoPedido === 'delivery' ? 'endereco' : 'cliente_pagamento')
      return
    }

    if (checkoutStep === 'endereco') {
      const erroEndereco = validateField('endereco')
      if (erroEndereco || !podeAvancarEndereco) return
      setCheckoutStep('cliente_pagamento')
      return
    }

    if (checkoutStep === 'cliente_pagamento') {
      const erroNome = validateField('nome')
      const erroContato = validateField('contato')
      const erroTroco = validateField('troco', subtotal)
      if (erroNome || erroContato || erroTroco || !podeAvancarClientePagamento) return
      setCheckoutStep('resumo')
    }
  }

  const handleVoltarCheckout = () => {
    setSubmitError(null)

    if (checkoutStep === 'resumo') {
      setCheckoutStep('cliente_pagamento')
      return
    }

    if (checkoutStep === 'cliente_pagamento') {
      setCheckoutStep(formData.tipoPedido === 'delivery' ? 'endereco' : 'carrinho')
      return
    }

    if (checkoutStep === 'endereco') {
      setCheckoutStep('carrinho')
    }
  }

  const acaoPrimariaLabel = checkoutStep === 'resumo'
    ? submitting ? 'Enviando...' : 'Enviar pedido'
    : 'Avançar'

  const acaoPrimariaDesabilitada = checkoutStep === 'resumo'
    ? !podeEnviar || submitting
    : checkoutStep === 'carrinho'
    ? !podeAvancarCarrinho
    : checkoutStep === 'endereco'
    ? !podeAvancarEndereco
    : !podeAvancarClientePagamento

  const executarAcaoPrimaria = checkoutStep === 'resumo' ? handleEnviarPedido : handleAvancar

  return (
    <>
      <SplashScreen />
      <Layout>
        <Header estabelecimento={estabelecimento} onOpenLogin={() => setIsLoginModalOpen(true)} />

      {/* Barra de categorias sticky */}
      <div className="sticky top-0 z-30 bg-[var(--color-background)]/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <CategoryTags
          categorias={categoriasComItens}
          activeId={activeCategory || spyActiveId}
          onSelect={handleCategoryClick}
        />
      </div>

      {/* Seções de categorias */}
      <div className="px-4 py-4 space-y-8">
        {categoriasComItens.map((categoria) => {
          const itensCategoria = itens.filter(
            (item) => item.categoriaId === categoria.id && item.disponivel
          )

          return (
            <CategorySection
              key={categoria.id}
              id={categoria.id}
              categoria={categoria}
              itens={itensCategoria}
            />
          )
        })}
      </div>

      {/* Carrinho flutuante */}
      <FloatingCart
        quantidadeTotal={quantidadeTotal}
        onClick={handleOpenCart}
      />

      {/* Modal de finalização */}
      <OrderModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        footer={
          <>
            {submitError && (
              <div className="mb-3 p-3 bg-red-900/30 text-red-400 rounded-lg text-sm" role="alert">
                {submitError}
              </div>
            )}
            <div className="flex gap-3">
              {checkoutStep !== 'carrinho' && (
                <button
                  type="button"
                  onClick={handleVoltarCheckout}
                  disabled={submitting}
                  className="flex-1 py-3.5 px-4 rounded-xl font-semibold border border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface)] transition-all duration-200 touch-manipulation disabled:opacity-60"
                >
                  Voltar
                </button>
              )}
              <button
                type="button"
                onClick={executarAcaoPrimaria}
                disabled={acaoPrimariaDesabilitada}
                aria-disabled={acaoPrimariaDesabilitada}
                className={`flex-1 py-3.5 px-4 rounded-xl font-semibold text-white transition-all duration-200 touch-manipulation ${
                  !acaoPrimariaDesabilitada
                    ? 'bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] shadow-lg hover:shadow-xl'
                    : 'bg-[var(--color-text-secondary)] cursor-not-allowed opacity-60'
                }`}
              >
                {acaoPrimariaLabel}
              </button>
            </div>
          </>
        }
      >
        {!estabelecimento.aberto && (
          <div className="mb-4 p-3 bg-red-900/30 text-red-400 rounded-lg flex items-center gap-2" role="alert">
            <XCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-medium">Estabelecimento fechado. Pedidos não podem ser realizados.</span>
          </div>
        )}
        {checkoutStep === 'carrinho' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-3 duration-200">
            <OrderItems
              items={itensPedido}
              subtotal={subtotal}
              onUpdateQuantity={(itemId, delta) => {
                if (delta > 0) {
                  adicionarItem(itemId)
                } else {
                  removerItem(itemId)
                }
              }}
            />

            <OrderTypeSelector
              value={formData.tipoPedido}
              onChange={(tipo) => {
                setField('tipoPedido', tipo)
                useCartStore.getState().setTipoPedido(tipo)
                if (tipo !== 'delivery') {
                  setField('bairro', '')
                  setField('logradouro', '')
                  setField('numero', '')
                  setField('pontoReferencia', '')
                  setField('metodoPagamento', null)
                  setField('troco', '')
                }
                if (tipo !== 'mesa') {
                  setField('mesaId', null)
                  setField('mesaIdentificador', null)
                }
                if (tipo === 'delivery') {
                  setCheckoutStep('endereco')
                }
              }}
            />

            {formData.tipoPedido === 'mesa' && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                <MesaCheckoutForm
                  mesaId={formData.mesaId}
                  onSelectMesa={(id, ident) => {
                    setField('mesaId', id)
                    setField('mesaIdentificador', ident)
                    useCartStore.getState().setMesa(id, ident)
                  }}
                />
              </div>
            )}
          </div>
        )}

        {checkoutStep === 'endereco' && (
          <div className="animate-in fade-in slide-in-from-right-3 duration-200">
            <DeliveryForm
              bairro={formData.bairro}
              logradouro={formData.logradouro}
              numero={formData.numero}
              pontoReferencia={formData.pontoReferencia}
              errorEndereco={errors.endereco}
              onChangeBairro={(value) => setField('bairro', value)}
              onChangeLogradouro={(value) => setField('logradouro', value)}
              onChangeNumero={(value) => setField('numero', value)}
              onChangePontoReferencia={(value) => setField('pontoReferencia', value)}
              onBlurEndereco={() => validateField('endereco')}
            />
          </div>
        )}

        {checkoutStep === 'cliente_pagamento' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-3 duration-200">
            <CustomerInfo
              nome={formData.nome}
              contato={formData.contato}
              observacoes={formData.observacoes}
              errorNome={errors.nome}
              errorContato={errors.contato}
              onChangeNome={(value) => setField('nome', value)}
              onChangeContato={(value) => setField('contato', value)}
              onChangeObservacoes={(value) => setField('observacoes', value)}
              onBlurNome={() => validateField('nome')}
              onBlurContato={() => validateField('contato')}
            />

            {formData.tipoPedido === 'delivery' && (
              <PaymentSelector
                value={formData.metodoPagamento}
                onChange={(metodo) => setField('metodoPagamento', metodo)}
                troco={formData.troco}
                errorTroco={errors.troco}
                subtotal={subtotal}
                onChangeTroco={(value) => setField('troco', value)}
                onBlurTroco={() => validateField('troco', subtotal)}
              />
            )}
          </div>
        )}

        {checkoutStep === 'resumo' && (
          <div className="animate-in fade-in slide-in-from-right-3 duration-200">
            <CheckoutSummary
              formData={formData}
              itens={itensPedido}
              subtotal={subtotal}
            />
          </div>
        )}
      </OrderModal>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

      <OrderConfirmationModal
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
      />
    </Layout>
    </>
  )
}
