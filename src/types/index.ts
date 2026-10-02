/**
 * Tipos fundamentais do cardápio digital.
 * Estrutura preparada para futura migração para Firebase Firestore.
 */

export interface Estabelecimento {
  id: string
  nome: string
  subtitulo: string
  imagemPerfil: string
  whatsapp: string
  horarioFuncionamento: string
  informacoes?: string
  aberto?: boolean
}

export interface Categoria {
  id: string
  nome: string
  ordem: number
}

export interface ItemCardapio {
  id: string
  categoriaId: string
  nome: string
  descricao?: string
  preco: number
  imagem?: string
  disponivel: boolean
  temVariacoes?: boolean
  tipo?: TipoProduto
  variacoes?: Variacao[]
  subcategorias?: Subcategoria[]
  ordem: number
}

export interface SelecaoDinamicaCarrinho {
  grupoId: string
  produtoId: string
  subcategoriaId: string
  subcategoriaTitulo: string
  itemId: string
  itemNome: string
  quantidade: number
  precoCobrado: number
  modo: 'gratuito' | 'pago'
}

export interface ItemCarrinho {
  itemId: string
  quantidade: number
  nomeVariacao?: string
  precoUnitario?: number
  precoBase?: number
  grupoId?: string
  ehPaiDinamico?: boolean
  itensFilhos?: SelecaoDinamicaCarrinho[]
}

export interface MenuData {
  estabelecimento: Estabelecimento
  categorias: Categoria[]
  itens: ItemCardapio[]
}

/**
 * Tipos para o modal de finalização de pedido.
 */

export type TipoPedido = 'mesa' | 'delivery'

export type MetodoPagamento = 'pix' | 'dinheiro' | 'credito' | 'debito'

export interface ItemPedido {
  itemId: string
  nome: string
  nomeVariacao?: string
  precoUnitario: number
  precoBase?: number
  quantidade: number
  precoTotal: number
  itensFilhos?: SelecaoDinamicaCarrinho[]
}

export interface OrderFormData {
  tipoPedido: TipoPedido | null
  nome: string
  contato: string
  bairro: string
  logradouro: string
  numero: string
  pontoReferencia: string
  metodoPagamento: MetodoPagamento | null
  troco: string
  observacoes: string
  mesaId: string | null
  mesaIdentificador: string | null
}

export interface ValidationResult {
  isValid: boolean
  errors: Record<string, string>
}

/**
 * Tipos do painel administrativo.
 */

export interface EstabelecimentoAdmin {
  id: string
  nome: string
  subcategorias: string[]
  horarioFuncionamento: string
  enderecoRetirada: string
  whatsapp: string
  imagemUrl?: string
  aberto: boolean
  somAtivo: boolean
}

export interface Categoria {
  id: string
  nome: string
  ordem: number
}

export type TipoProduto = 'simples' | 'variacoes' | 'dinamico'

export interface SubcategoriaItem {
  id: string
  nome: string
  valor: number
  ordem: number
  ativo?: boolean
}

export interface Subcategoria {
  id: string
  titulo: string
  modo: 'gratuito' | 'pago'
  limite: number
  itens: SubcategoriaItem[]
  ordem: number
  ativo?: boolean
}

export interface Produto {
  id: string
  nome: string
  descricao?: string
  categoriaId: string
  temVariacoes: boolean
  tipo?: TipoProduto
  precoUnico?: number | null
  variacoes: Variacao[]
  subcategorias?: Subcategoria[]
  imagemUrl?: string
  ativo: boolean
  ordem: number
  createdAt: Date
  updatedAt: Date
}

export interface Variacao {
  quantidade: number
  unidade: 'ml' | 'g' | 'mg' | 'L' | 'unidade'
  preco: number
}

export type UnidadeMedida = 'ml' | 'g' | 'mg' | 'L' | 'unidade'

export interface ImageUploadResult {
  url: string
  success: boolean
  error?: string
}

/**
 * Tipos de usuário e pedidos.
 */

export interface Mesa {
  id: string
  identificador: string
  ordem: number
  createdAt: Date
  updatedAt: Date
}

export interface Endereco {
  logradouro: string
  numero: string
  complemento?: string
  bairro: string
  cidade: string
  referencia?: string
}

export interface Usuario {
  uid: string
  nome: string
  telefone: string
  endereco?: Endereco
  createdAt?: Date
  updatedAt?: Date
}

export type StatusPedido =
  | 'aguardando'
  | 'em_preparo'
  | 'saiu_para_entrega'
  | 'entregue'
  | 'finalizado'
  | 'cancelado'

export type OrderDeliveryState =
  | 'frete_definido'
  | 'aguardando_confirmacao'
  | 'em_preparo'
  | 'em_entrega'
  | 'concluido'
  | 'cancelado'

export interface OrderTransitionPayload {
  orderId: string
  action: string
  reason: string
  novoFrete?: number
}

export interface ItemPedidoFirestore {
  produtoId: string
  nome: string
  nomeVariacao?: string
  imagemUrl?: string
  precoUnitario: number
  precoBase?: number
  quantidade: number
  precoTotal: number
  itensFilhos?: {
    itemId: string
    itemNome: string
    subcategoriaTitulo: string
    quantidade: number
    precoCobrado: number
    modo: string
  }[]
}

export interface Pedido {
  id: string
  usuarioId: string
  numeroPedido?: number
  itens: ItemPedidoFirestore[]
  subtotal: number
  taxaEntrega: number
  freteDefinido?: boolean
  total: number
  formaPagamento: MetodoPagamento
  modalidade: TipoPedido
  mesaId?: string
  mesaIdentificador?: string
  nomeCliente?: string
  contato?: string
  enderecoEntrega?: Endereco | null
  status: StatusPedido
  motivoCancelamento?: string
  observacoes?: string
  troco?: string
  desconto?: number
  cupom?: string
  createdAt: Date
  updatedAt: Date
}
