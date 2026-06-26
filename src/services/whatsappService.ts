import { Pedido } from '../types'
import {
  gerarMensagemRecebimento,
  gerarMensagemContato,
  gerarMensagemEntrega,
  gerarUrlWhatsApp,
} from '../utils/adminWhatsApp'

export const whatsappService = {
  abrirWhatsAppPedido(pedido: Pedido, nomeCliente: string, template: 'recebimento' | 'contato' | 'entrega') {
    const contato = pedido.contato || ''
    if (!contato) return

    const templates = {
      recebimento: gerarMensagemRecebimento,
      contato: gerarMensagemContato,
      entrega: gerarMensagemEntrega,
    }

    const mensagem = templates[template](pedido, nomeCliente)
    const url = gerarUrlWhatsApp(contato, mensagem)
    window.open(url, '_blank')
  },

  abrirWhatsAppContato(telefone: string, mensagem: string) {
    const url = gerarUrlWhatsApp(telefone, mensagem)
    window.open(url, '_blank')
  },

  formatarNumero(telefone: string): string {
    return telefone.replace(/\D/g, '')
  },
}
