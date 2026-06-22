# Quickstart: Validação da Feature 007

**Feature**: `007-produto-variacoes-admin-tipo`

## Pré-requisitos

- Node.js 18+ instalado
- Dependências do projeto instaladas (`npm install`)
- Firebase emulador ou projeto configurado (para testes com pedidos)
- Branch `007-produto-variacoes-admin-tipo` ativa

## Comandos

```bash
# 1. Build
npm run build

# 2. Dev server
npm run dev
```

## Cenários de Validação

### Cenário 1: Produto com Variações no Cardápio

**Passos**:
1. Acesse o cardápio público (`/`).
2. Localize um produto que possua `temVariacoes = true` (ex: "Refrigerante" com variações 300ml, 500ml, 1L).
3. Clique na foto do produto.

**Resultado esperado**:
- Modal de detalhes abre com foto ampliada, descrição completa, preço base selecionado por padrão e lista de variações.

**Passos adicionais**:
4. Selecione uma variação diferente do preço base (ex: "1L").
5. Ajuste a quantidade para 2.
6. Clique "Adicionar ao carrinho".

**Resultado esperado**:
- Modal fecha.
- Carrinho exibe o item com nome da variação (ex: "Refrigerante - 1L") e quantidade 2.
- Preço no carrinho reflete `precoUnitario da variação * quantidade`.

### Cenário 2: Produto sem Variações — Modal de Detalhes

**Passos**:
1. Acesse o cardápio público.
2. Localize um produto sem variações.
3. Clique na foto ou nome do produto.

**Resultado esperado**:
- Modal abre com foto ampliada, descrição completa e seletor de quantidade.
- Nenhuma lista de variações é exibida.

**Passos adicionais**:
4. Clique no botão "+" no card (não no modal).

**Resultado esperado**:
- Item adicionado diretamente ao carrinho com quantidade 1, sem abrir modal.

### Cenário 3: Soma de Quantidade no Carrinho

**Passos**:
1. Adicione "Refrigerante - 500ml" ao carrinho com quantidade 1.
2. Abra o modal do mesmo produto novamente.
3. Selecione "500ml" e mantenha quantidade 1.
4. Clique "Adicionar ao carrinho".

**Resultado esperado**:
- Carrinho exibe "Refrigerante - 500ml" com quantidade 2 (soma automática).
- Não cria dois itens separados.

### Cenário 4: Pedido de Retirada no Admin

**Passos**:
1. No painel admin (`/admin/pedidos`), localize um pedido com `modalidade = 'retirada'`.

**Resultado esperado**:
- Card resumido exibe badge "Retirada".

**Passos adicionais**:
2. Clique para expandir o pedido.

**Resultado esperado**:
- Campo "Frete" não é exibido.
- Total = subtotal.

**Passos adicionais**:
3. Clique "Receber pedido" (status `aguardando`).

**Resultado esperado**:
- Status muda para `em_preparo` sem solicitar valor de frete.

**Passos adicionais**:
4. Clique "Pronto para retirada" (status `em_preparo`).

**Resultado esperado**:
- Status muda para `pronto_para_retirada`.
- WhatsApp do cliente abre com mensagem "Seu pedido está pronto para retirada".

**Passos adicionais**:
5. Clique "Finalizar retirada".

**Resultado esperado**:
- Status muda para `retirado`.
- Nenhuma mensagem de WhatsApp é enviada.

### Cenário 5: Pedido de Entrega no Admin (Regressão)

**Passos**:
1. No painel admin, localize um pedido com `modalidade = 'delivery'`.
2. Expanda o pedido.

**Resultado esperado**:
- Campo "Frete" é exibido (Grátis por padrão).

**Passos adicionais**:
3. Clique "Receber pedido".

**Resultado esperado**:
- Input de frete aparece.
- Após inserir frete e confirmar, total = subtotal + frete.

**Passos adicionais**:
4. Clique "Enviar para entrega".

**Resultado esperado**:
- Status muda para `saiu_para_entrega`.
- WhatsApp abre com mensagem "Seu pedido saiu para entrega".

**Passos adicionais**:
5. Clique "Finalizar entrega".

**Resultado esperado**:
- Status muda para `entregue`.
- Nenhuma mensagem de WhatsApp é enviada.

### Cenário 6: Exibição de Variação no Admin

**Passos**:
1. Crie um pedido contendo um produto com variação (ex: "Refrigerante - 1L").
2. No painel admin, expanda o pedido.

**Resultado esperado**:
- Itens do pedido exibem: `{quantidade}x {nome} - {nomeVariacao}` (ex: "1x Refrigerante - 1L").

## Checklist Final

- [ ] Build passa sem erros (`npm run build`)
- [ ] Produtos com variações abrem modal ao clicar na foto/nome/botão "+"
- [ ] Produtos sem variações abrem modal ao clicar na foto/nome; botão "+" adiciona direto
- [ ] Carrinho soma quantidade para mesma variação adicionada duas vezes
- [ ] Pedido de retirada não exibe frete no admin
- [ ] Pedido de retirada aceita sem solicitar frete
- [ ] Pedido de entrega mantém fluxo de frete existente
- [ ] WhatsApp de retirada envia mensagem correta ("pronto para retirada")
- [ ] Status finais (`retirado`, `entregue`) não abrem WhatsApp
- [ ] Admin exibe nome da variação concatenado ao nome do produto
