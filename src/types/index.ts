/**
 * Tipos fundamentais do cardápio digital.
 * Estrutura preparada para futura migração para Firebase Firestore.
 */

export interface Estabelecimento {
  id: string
  nome: string
  subtitulo: string
  imagemPerfil: string
  horarioFuncionamento: string
  informacoes?: string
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
}

export interface ItemCarrinho {
  itemId: string
  quantidade: number
}

export interface MenuData {
  estabelecimento: Estabelecimento
  categorias: Categoria[]
  itens: ItemCardapio[]
}
