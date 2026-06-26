# Quickstart: Refatoração de Configurações e Fluxo de Pedidos Delivery

**Date**: 2026-06-25

## Prerequisites

- Node.js 18+
- Firebase project configurado (Auth + Firestore)
- Cloudinary configurado para imagens de produtos
- Conta admin@frutos.com existente no Firebase Authentication

## Setup

1. **Checkout da branch**:
   ```bash
   git checkout 013-refactor-config-delivery
   ```

2. **Instalar dependências** (se necessário):
   ```bash
   npm install
   ```

3. **Configurar variáveis de ambiente** (`.env`):
   ```env
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_CLOUDINARY_CLOUD_NAME=...
   ```

## Running the Application

```bash
npm run dev
```

Acesse `http://localhost:5173`

## Validation Scenarios

### Scenario 1: Fluxo Completo de Pedido Delivery

1. Acesse `/pedidos` como administrador.
2. Localize um pedido delivery novo.
3. Defina o frete e confirme.
4. **Expected**: Estado muda para "Frete Definido"; botões WhatsApp, Editar Frete, Cancelar aparecem.
5. Clique em WhatsApp.
6. **Expected**: Chat do WhatsApp do cliente abre com mensagem formatada.
7. Retorne à página.
8. **Expected**: Botão "Confirmar Pedido" aparece ao lado do botão WhatsApp.
9. Clique em "Confirmar Pedido", informe um motivo e confirme.
10. **Expected**: Estado muda para "Em Preparo"; botões Enviar para Entrega, Cancelar, Contatar Cliente aparecem.
11. Clique em "Enviar para Entrega", informe um motivo e confirme.
12. **Expected**: Estado muda para "Em Entrega"; botões Finalizar, Cancelar aparecem.
13. Clique em "Finalizar", informe um motivo e confirme.
14. **Expected**: Estado muda para "Concluído".

### Scenario 2: Página de Configurações

1. Acesse `/configuracoes`.
2. **Expected**: Seção "Informações do Estabelecimento" com campos editáveis e botão Salvar.
3. Altere um campo e salve.
4. **Expected**: Apenas os dados daquela seção são persistidos.
5. Role para baixo até "Definições".
6. **Expected**: Campos Senha Atual, Nova Senha, Confirmar Nova Senha com botão Salvar.
7. Preencha com senha válida (mínimo 6 caracteres, 1 letra, 1 número) e salve.
8. **Expected**: Senha atualizada com sucesso.

### Scenario 3: Tela de Manutenção

1. Acesse `/admin`.
2. **Expected**: Mensagem indicando que o dashboard está em manutenção.

### Scenario 4: Histórico com Imagens

1. Acesse `/pedidos/{slug}` de um cliente com pedidos anteriores.
2. **Expected**: Cada item de pedido exibe a imagem do produto correspondente.

### Scenario 5: Modal de Produto

1. Acesse o cardápio público como cliente.
2. Clique em um produto para abrir o modal.
3. **Expected**: A imagem ocupa uma proporção maior do modal comparado à versão anterior.

## Running Tests

```bash
npm test
```

## Expected Test Coverage

- Transições de estado do pedido delivery
- Validação de motivo obrigatório
- Validação de senha (tamanho, complexidade, confirmação)
- Mapeamento de estados antigos para novos
- Coleta de imagens no histórico
- Renderização da tela de manutenção em `/admin`
