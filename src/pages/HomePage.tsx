import { useState } from 'react'
import { Header } from '../components/Header'
import { CategoryTags } from '../components/CategoryTags'
import { CategorySection } from '../components/CategorySection'
import { FloatingCart } from '../components/FloatingCart'
import { SkeletonLoader } from '../components/SkeletonLoader'
import { Layout } from '../components/Layout'
import { OrderModal } from '../components/OrderModal'
import { OrderItems } from '../components/OrderItems'
import { OrderTypeSelector } from '../components/OrderTypeSelector'
import { PickupForm } from '../components/PickupForm'
import { DeliveryForm } from '../components/DeliveryForm'
import { PaymentSelector } from '../components/PaymentSelector'
import { CustomerInfo } from '../components/CustomerInfo'
import { useStoreData } from '../hooks/useStoreData'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useOrderForm } from '../hooks/useOrderForm'
import { useWhatsAppMessage } from '../hooks/useWhatsAppMessage'
import { useCartStore } from '../store/cartStore'

export default function HomePage() {
  const data = useStoreData()
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const itensCarrinho = useCartStore((state) => state.itens)
  const adicionarItem = useCartStore((state) => state.adicionar)
  const removerItem = useCartStore((state) => state.remover)
  const limparCarrinho = useCartStore((state) => state.limpar)
  const quantidadeTotal = itensCarrinho.reduce((acc, item) => acc + item.quantidade, 0)

  const { formData, errors, setField, validateField, validateAll, reset } = useOrderForm()
  const { gerarUrl } = useWhatsAppMessage()

  // Calcular categoryIds de forma segura antes de qualquer early return
  // para garantir que useScrollSpy seja chamado consistentemente em toda renderização
  const categoryIds = data
    ? data.categorias
        .filter((cat) => data.itens.some((item) => item.categoriaId === cat.id && item.disponivel))
        .sort((a, b) => a.ordem - b.ordem)
        .map((cat) => cat.id)
    : []

  const spyActiveId = useScrollSpy(categoryIds)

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
    reset()
  }

  const handleEnviarPedido = () => {
    const resultado = validateAll(subtotal)
    if (resultado.isValid && itensPedido.length > 0) {
      const url = gerarUrl(formData, itensPedido, subtotal)
      window.open(url, '_blank')
      limparCarrinho()
      handleCloseModal()
    }
  }

  // Verificar se todos os campos obrigatórios estão preenchidos para habilitar o botão
  const podeEnviar = (() => {
    if (itensPedido.length === 0) return false
    if (!formData.tipoPedido) return false
    if (formData.nome.trim().length < 3) return false
    if (formData.contato.replace(/\D/g, '').length < 10) return false

    if (formData.tipoPedido === 'delivery') {
      if (formData.endereco.trim().length < 10) return false
      if (!formData.metodoPagamento) return false
      if (formData.metodoPagamento === 'dinheiro' && formData.troco.trim()) {
        const valorTroco = parseFloat(formData.troco.replace(',', '.'))
        if (!isNaN(valorTroco) && valorTroco < subtotal) return false
      }
    }

    return true
  })()

  return (
    <Layout>
      <Header estabelecimento={estabelecimento} />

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
        onClick={() => setIsModalOpen(true)}
      />

      {/* Modal de finalização */}
      <OrderModal isOpen={isModalOpen} onClose={handleCloseModal}>
        {/* Itens do pedido */}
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

        {/* Seleção de tipo de pedido */}
        <OrderTypeSelector
          value={formData.tipoPedido}
          onChange={(tipo) => {
            setField('tipoPedido', tipo)
            // Limpar campos específicos de delivery ao mudar de tipo
            if (tipo === 'retirada') {
              setField('endereco', '')
              setField('pontoReferencia', '')
              setField('metodoPagamento', null)
              setField('troco', '')
            }
          }}
        />

        {/* Formulário específico do tipo de pedido */}
        {formData.tipoPedido === 'retirada' && (
          <div className="animate-in fade-in slide-in-from-top-2 duration-200">
            <PickupForm
              contato={formData.contato}
              errorContato={errors.contato}
              onChangeContato={(value) => setField('contato', value)}
              onBlurContato={() => validateField('contato')}
            />
          </div>
        )}

        {formData.tipoPedido === 'delivery' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-top-2 duration-200">
            <DeliveryForm
              endereco={formData.endereco}
              pontoReferencia={formData.pontoReferencia}
              contato={formData.contato}
              errorEndereco={errors.endereco}
              errorContato={errors.contato}
              onChangeEndereco={(value) => setField('endereco', value)}
              onChangePontoReferencia={(value) => setField('pontoReferencia', value)}
              onChangeContato={(value) => setField('contato', value)}
              onBlurEndereco={() => validateField('endereco')}
              onBlurContato={() => validateField('contato')}
            />
            <PaymentSelector
              value={formData.metodoPagamento}
              onChange={(metodo) => setField('metodoPagamento', metodo)}
              troco={formData.troco}
              errorTroco={errors.troco}
              subtotal={subtotal}
              onChangeTroco={(value) => setField('troco', value)}
              onBlurTroco={() => validateField('troco', subtotal)}
            />
          </div>
        )}

        {/* Dados do cliente */}
        <CustomerInfo
          nome={formData.nome}
          observacoes={formData.observacoes}
          errorNome={errors.nome}
          onChangeNome={(value) => setField('nome', value)}
          onChangeObservacoes={(value) => setField('observacoes', value)}
          onBlurNome={() => validateField('nome')}
        />

        {/* Botão de envio */}
        <div className="pt-2">
          <button
            onClick={handleEnviarPedido}
            disabled={!podeEnviar}
            aria-disabled={!podeEnviar}
            className={`w-full py-3.5 px-4 rounded-xl font-semibold text-white transition-all duration-200 ${
              podeEnviar
                ? 'bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] shadow-lg hover:shadow-xl'
                : 'bg-[var(--color-text-secondary)] cursor-not-allowed opacity-60'
            }`}
          >
            Enviar pedido pelo WhatsApp
          </button>
        </div>
      </OrderModal>
    </Layout>
  )
}
