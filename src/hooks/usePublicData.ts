/**
 * Hook para carregar dados públicos do cardápio via Firestore.
 * Substitui os dados mockados do arquivo JSON.
 */

import { useState, useEffect } from 'react'
import { MenuData } from '../types'
import { estabelecimentoService } from '../services/estabelecimentoService'
import { categoriaService } from '../services/categoriaService'
import { produtoService } from '../services/produtoService'

export function usePublicData(): MenuData | null {
  const [data, setData] = useState<MenuData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let unsubscribeProd: (() => void) | null = null
    let unsubscribeCat: (() => void) | null = null

    const unsubscribeEstab = estabelecimentoService.subscribe((est) => {
      if (unsubscribeCat) unsubscribeCat()
      if (unsubscribeProd) unsubscribeProd()

      unsubscribeCat = categoriaService.subscribe((cats) => {
        unsubscribeProd = produtoService.subscribe((prods) => {
          const ativos = prods.filter((p) => p.ativo)

          const menuData: MenuData = {
            estabelecimento: {
              id: est?.id || 'default',
              nome: est?.nome || 'Estabelecimento',
              subtitulo: est?.subcategorias?.join(', ') || '',
              imagemPerfil: est?.imagemUrl || '',
              whatsapp: est?.whatsapp || '',
              horarioFuncionamento: est?.horarioFuncionamento || '',
              informacoes: est?.enderecoRetirada || '',
              aberto: est?.aberto ?? true,
            },
            categorias: cats
              .filter((c) => ativos.some((p) => p.categoriaId === c.id))
              .sort((a, b) => a.ordem - b.ordem),
            itens: ativos
              .map((p) => ({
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
                subcategorias: p.subcategorias
                  ?.filter((s) => s.ativo !== false)
                  .map((s) => ({
                    ...s,
                    itens: s.itens.filter((i) => i.ativo !== false),
                  })),
                ordem: p.ordem ?? Number.MAX_SAFE_INTEGER,
              }))
              .sort((a, b) => a.ordem - b.ordem),
          }

          setData(menuData)
          setLoading(false)
        })
      })
    })

    return () => {
      unsubscribeEstab()
      if (unsubscribeCat) unsubscribeCat()
      if (unsubscribeProd) unsubscribeProd()
    }
  }, [])

  if (loading) return null
  return data
}
