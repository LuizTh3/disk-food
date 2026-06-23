# Quickstart: Refatoração do Fluxo de Pedidos

## Pré-requisitos

- Node.js 18+
- npm
- Projeto clonado em `C:\Projetos\disk-food`

## Setup

```bash
npm install
npm run dev
```

Acessar: `http://localhost:5173`

## Cenários de Validação

### US1 — Admin visualiza resumo do pedido na lista

1. Acessar `/admin/pedidos`
2. Verificar que cada card exibe:
   - `Pedido #N`
   - Data/hora no formato pt-BR
   - `Cliente: [nome]`
   - Resumo de itens: `Nx [nome], ...`
   - `Total: R$ X.XX`
   - Badge de status
   - Botão `Expandir`

**Teste automatizado sugerido**: renderizar `AdminPedidoCard` com mock de pedido de 3 itens; verificar exibição de todos os campos.

---

### US2 — Admin visualiza detalhes ao expandir

1. Clicar em `Expandir` em um card
2. Verificar modal com:
   - Itens com nome, variação, quantidade, preço unitário, subtotal
   - Itens filhos (se produto dinâmico): subcategoria, nome, valor
   - Endereço (se delivery) com ponto de referência
   - Forma de pagamento
   - Observações

**Teste automatizado**: renderizar `AdminPedidoModal` com pedido contendo `itensFilhos` e `enderecoEntrega.referencia`; verificar exibição dos filhos e da referência.

---

### US3 — Admin edita frete durante preparo

1. Aceitar pedido com delivery → status `em_preparo`
2. Verificar `Editar frete` disponível
3. Alterar valor para R$ 5,00
4. Verificar total recalculado (`subtotal + 5,00`)
5. Alterar para R$ 0,00 → exibir "Frete: Grátis"
6. Verificar que edição não disponível em outros status

**Teste automatizado**: renderizar `FreightEditor` com valor mock; alterar valor e verificar callback com novo valor.

---

### US4 — Admin cancela pedido em qualquer status

1. Com pedido em `aguando`, `em_preparo`, `saiu_para_entrega` ou `pronto_para_retirada`:
   - Verificar botão `Cancelar` visível
   - Clicar → modal de motivo aparece
   - Tentar confirmar sem motivo → erro `role="alert"`
   - Preencher motivo → confirmar → status muda para `cancelado`
   - Botão `Entrar em contato` reaparece

**Teste automatizado**: renderizar `CancelOrderModal`; submeter sem motivo → erro; submeter com motivo → callback chamado com motivo.

---

### US5 — Cliente insere telefone sem parênteses

1. Abrir modal de finalização (adicionar item ao carrinho, clicar no carrinho)
2. Selecionar delivery ou retirada
3. No campo de contato, digitar: `68 99973-9841`
4. Verificar formatação: `68 99973-9841` (sem parênteses)
5. Recarregar com perfil salvo → campo preenchido no mesmo formato

**Teste automatizado**: `aplicarMascaraTelefone('68999739841')` deve retornar `'68 99973-9841'`.

---

### US6 — Admin envia mensagens reformuladas

1. No modal de detalhes do pedido:
   - Clicar `Entrar em contato` → `wa.me` abre com texto contendo itens e terminando em `Total: R$X`
   - Clicar `Cliente` com pedido `em_preparo` → `wa.me` com texto de recebimento contendo itens, pagamento, endereço, referência
   - Avançar para `saiu_para_entrega` → `wa.me` com "Oba, [nome]! O seu pedido já saiu para entrega!"
   - Avançar para `pronto_para_retirada` → `wa.me` com "Oba, [nome]! O seu pedido já está pronto para retirada!"

**Teste automatizado**: mockar pedido, chamar cada função de template, verificar saída contra regex dos formatos especificados.

## Verificação Final

```bash
npm run build     # Compilação TypeScript + Vite
npm run lint      # ESLint sem novos erros
npm run test      # Todos os testes passam
```

## Arquivos de Referência

- [Data Model](../data-model.md)
- [Admin Components Contract](./contracts/admin-components.md)
- [WhatsApp Templates Contract](./contracts/whatsapp-templates.md)
- [Tasks File](../tasks.md) (gerado na Fase 2)
