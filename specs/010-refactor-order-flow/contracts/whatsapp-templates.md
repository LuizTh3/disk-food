# Contratos: Templates WhatsApp

**Arquivo**: `src/utils/adminWhatsApp.ts`

## Funções

### `gerarMensagemContato(pedido: Pedido, nomeCliente: string): string`

Gera texto para "Entrar em Contato" (FR-008).

**Formato**:
```
Olá, [nomeCliente]! 😊
Aqui está o resumo do seu pedido #[numeroPedido]:

[Nx] [nomeItem] ([variacao]) - R$ [precoTotal]
  [subcategoria]: [itemFilho] - R$ [precoFilho] (se > 0)
  ...

Total: R$ [total]
```

**Restrições**:
- Deve terminar exatamente em `Total: R$X`
- Sem informações extras após o total
- Itens detalhados com subcategorias e valores individuais para filhos
- Itens grátis (precoCobrado = 0): exibir sem valor ou "Grátis"

---

### `gerarMensagemRecebimento(pedido: Pedido, nomeCliente: string): string`

Gera texto para notificação de "em preparo" (FR-009).

**Formato**:
```
Olá, [nomeCliente]! Recebemos o seu pedido #N! 🎉

Aqui estão os detalhes:

[itens detalhados, mesmo formato do contato]

📋 Forma de pagamento: [formaPagamento]
📍 Endereço: [logradouro], [numero] - [bairro]
📍 Ponto de referência: [referencia] (se existir)

Obrigado por escolher a [nomeEstabelecimento]! 🍦
```

**Restrições**:
- Incluir ponto de referência condicionalmente (só se existir)
- Incluir endereço apenas para delivery
- Não incluir informações de frete separadamente (já incluso no total)

---

### `gerarMensagemEntrega(pedido: Pedido, nomeCliente: string): string`

Gera texto para "saiu para entrega" (FR-010).

**Formato**:
```
Oba, [nomeCliente]! O seu pedido já saiu para entrega! 🚗💨

Fique atento ao seu celular e campainha.

Obrigado por escolher a [nomeEstabelecimento]! 🍦
```

---

### `gerarMensagemRetirada(pedido: Pedido, nomeCliente: string): string`

Gera texto para "pronto para retirada" (FR-010).

**Formato**:
```
Oba, [nomeCliente]! O seu pedido já está pronto para retirada! 🎉

Passe no endereço do estabelecimento para buscar.

Obrigado por escolher a [nomeEstabelecimento]! 🍦
```

---

### `gerarUrlWhatsApp(telefone: string, mensagem: string): string`

**Comportamento**:
- Telefone: apenas dígitos (sem formatação)
- Mensagem: codificada para URL (encodeURIComponent)
- Retorno: `https://wa.me/[55][telefone]?text=[mensagem]`

### `formatarTelefoneWhatsApp(telefone: string): string`

Remove todos os caracteres não-dígitos do telefone.
