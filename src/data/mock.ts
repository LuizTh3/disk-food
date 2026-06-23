import { Produto, ItemCardapio } from '../types'

export const produtosMock: Produto[] = [
  {
    id: 'prod-dinamico-001',
    nome: '2 Bolas de Sorvete',
    descricao: 'Escolha seus sabores favoritos',
    categoriaId: 'cat-001',
    tipo: 'dinamico',
    temVariacoes: false,
    variacoes: [],
    precoUnico: 5.00,
    subcategorias: [
      {
        id: 'sub-001',
        titulo: 'Sabores',
        modo: 'gratuito',
        limite: 2,
        ordem: 0,
        itens: [
          { id: 'item-001', nome: 'Maracujá', valor: 0, ordem: 0 },
          { id: 'item-002', nome: 'Morango', valor: 0, ordem: 1 },
          { id: 'item-003', nome: 'Buriti', valor: 0, ordem: 2 },
          { id: 'item-004', nome: 'Cupuaçu', valor: 0, ordem: 3 },
        ],
      },
      {
        id: 'sub-002',
        titulo: 'Adicionais',
        modo: 'pago',
        limite: 2,
        ordem: 1,
        itens: [
          { id: 'item-005', nome: 'Calda de Chocolate', valor: 2.00, ordem: 0 },
          { id: 'item-006', nome: 'Jujuba', valor: 1.50, ordem: 1 },
          { id: 'item-007', nome: 'Flocos', valor: 1.00, ordem: 2 },
        ],
      },
    ],
    ativo: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'prod-dinamico-002',
    nome: 'Açaí na Tigela',
    descricao: 'Monte seu açaí com acompanhamentos',
    categoriaId: 'cat-001',
    tipo: 'dinamico',
    temVariacoes: false,
    variacoes: [],
    precoUnico: 8.00,
    subcategorias: [
      {
        id: 'sub-003',
        titulo: 'Frutas',
        modo: 'gratuito',
        limite: 3,
        ordem: 0,
        itens: [
          { id: 'item-008', nome: 'Banana', valor: 0, ordem: 0 },
          { id: 'item-009', nome: 'Morango', valor: 0, ordem: 1 },
          { id: 'item-010', nome: 'Kiwi', valor: 0, ordem: 2 },
          { id: 'item-011', nome: 'Manga', valor: 0, ordem: 3 },
          { id: 'item-012', nome: 'Uva', valor: 0, ordem: 4 },
        ],
      },
      {
        id: 'sub-004',
        titulo: 'Coberturas',
        modo: 'pago',
        limite: 2,
        ordem: 1,
        itens: [
          { id: 'item-013', nome: 'Leite Condensado', valor: 1.50, ordem: 0 },
          { id: 'item-014', nome: 'Cobertura de Chocolate', valor: 2.00, ordem: 1 },
          { id: 'item-015', nome: 'Cobertura de Morango', valor: 2.00, ordem: 2 },
        ],
      },
    ],
    ativo: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

export const mockCardapioItens: ItemCardapio[] = produtosMock.map((p) => ({
  id: p.id,
  categoriaId: p.categoriaId,
  nome: p.nome,
  descricao: p.descricao,
  preco: p.precoUnico || 0,
  imagem: p.imagemUrl,
  disponivel: p.ativo,
  temVariacoes: p.temVariacoes,
  tipo: p.tipo,
  variacoes: p.variacoes,
  subcategorias: p.subcategorias,
}))
