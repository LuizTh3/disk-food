# Quickstart: Impressão Térmica de Pedidos

**Feature**: Impressão Térmica de Pedidos  
**Date**: 2026-07-14

## Prerequisites

- Node.js e dependências do projeto instaladas (`npm install`)
- Projeto rodando localmente (`npm run dev`)
- Pelo menos um pedido criado no painel admin ou nos dados mockados
- Uma impressora térmica de 80mm configurada no sistema operacional (ou usar "Salvar como PDF" para validar o layout)

## Validation Steps

### 1. Start the application

```bash
npm run dev
```

Acesse `http://localhost:5173/admin/pedidos`.

### 2. Open an order modal

- Na lista de pedidos, clique em qualquer pedido para abrir o modal `AdminPedidoModal`.
- Verifique que o botão **Imprimir** aparece no cabeçalho ou área de ações do modal.

### 3. Trigger print

- Clique no botão **Imprimir**.
- A caixa de diálogo de impressão do navegador deve abrir em até 2 segundos.

### 4. Validate thermal layout

- Selecione a impressora térmica de 80mm (ou "Microsoft Print to PDF" / "Salvar como PDF").
- Verifique no preview que:
  - A largura do conteúdo é de aproximadamente 80mm.
  - Todos os dados obrigatórios aparecem: número do pedido, status, data/hora, nome e contato do cliente, itens (nome, quantidade, preço unitário, subtotal), observações/variações, subtotal, frete (se delivery), total, forma de pagamento e desconto/cupom (se houver).
  - A fonte dos dados principais está em negrito e com tamanho mínimo de 14pt.
  - Itens com observações longas ou variações quebram linha sem truncar.

### 5. Cancel and return

- Cancele a impressão na caixa de diálogo.
- O modal do pedido deve permanecer aberto e funcional.

## Expected Outcomes

- O botão Imprimir está visível em todo pedido no painel admin.
- A impressão utiliza a caixa de diálogo nativa do navegador.
- O comprovante cabe em papel térmico de 80mm.
- O conteúdo é legível com fonte grande e negrita.
- Nenhuma alteração de estado do pedido ocorre ao cancelar a impressão.
