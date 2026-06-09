# Quickstart: Modal de Finalização de Pedido

**Feature**: 003-modal-finalizacao-pedido
**Date**: 2026-06-08

## Prerequisites

- Node.js ≥ 18
- npm
- Projeto já configurado (feature 001)

## Setup

```bash
# Na branch 003-modal-finalizacao-pedido
npm install
npm run dev
```

## Validation Scenarios

### Scenario 1: Abrir Modal e Revisar Itens

1. Adicione itens ao carrinho na página inicial
2. Clique no ícone flutuante do carrinho
3. **Esperado**: Modal abre com layout full-screen (mobile) ou centralizado (desktop)
4. Verifique se todos os itens exibem: quantidade, nome, preço unitário × quantidade
5. Clique em + ou − em um item
6. **Esperado**: Quantidade atualiza; se chegar a 0, item é removido

### Scenario 2: Selecionar Retirada e Preencher Dados

1. No modal aberto, selecione "Retirada"
2. **Esperado**: Endereço de retirada é exibido; campo de contato aparece
3. Preencha o contato: `68 99999-9999`
4. Preencha o nome: `João Silva`
5. **Esperado**: Botão "Enviar pedido pelo WhatsApp" habilita-se

### Scenario 3: Selecionar Delivery com Pagamento em Dinheiro

1. No modal aberto, selecione "Delivery"
2. **Esperado**: Campos de endereço, ponto de referência, contato e pagamento aparecem
3. Preencha endereço: `Rua das Flores, 123, Centro`
4. Preencha contato: `68 98888-8888`
5. Selecione pagamento "Dinheiro"
6. **Esperado**: Campo "Troco para quanto?" aparece
7. Deixe troco em branco
8. Preencha nome: `Maria Souza`
9. **Esperado**: Botão habilita-se

### Scenario 4: Enviar Pedido via WhatsApp

1. Com todos os dados preenchidos (cenário 2 ou 3)
2. Clique em "Enviar pedido pelo WhatsApp"
3. **Esperado**: WhatsApp abre com mensagem formatada contendo:
   - 🛒 Pedido + nome do estabelecimento
   - 📦 Lista de itens
   - 💰 Subtotal
   - 📍 Tipo de pedido + dados
   - 💳 Pagamento
   - 👤 Nome + observações

### Scenario 5: Validações

1. Tente enviar com campos vazios
2. **Esperado**: Botão permanece desabilitado
3. Preencha contato com `123` (menos de 10 dígitos)
4. **Esperado**: Mensagem de erro aparece ao perder foco (onBlur)
5. Preencha troco com valor menor que o subtotal
6. **Esperado**: Mensagem de erro aparece

### Scenario 6: Responsividade

1. Abra o modal em viewport mobile (375px)
2. **Esperado**: Modal full-screen, sem bordas arredondadas
3. Redimensione para desktop (1440px)
4. **Esperado**: Modal centralizado com max-w-lg, bordas arredondadas, overlay escurecido

## Test Commands

```bash
# Testes unitários
npm run test

# Build
npm run build

# Preview
npm run preview
```

## Links

- [Data Model](data-model.md)
- [Feature Spec](spec.md)
- [UI Contracts](contracts/)
