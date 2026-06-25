# Quickstart: Perfil do Usuário, Mesas e Fluxo de Pedidos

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

### US1 — Cliente visualiza e edita perfil

1. Logar na aplicação (informar nome + telefone)
2. Selecionar "Perfil" no menu horizontal (Header)
3. Verificar campos preenchidos: Nome, Número de Contato, Endereço
4. Alterar o Nome → clicar "Salvar alterações"
5. Verificar mensagem de sucesso
6. Recarregar página → verificar nome persiste
7. Tentar salvar com campo nome vazio → ver erro `role="alert"`

**Teste automatizado**: renderizar `PerfilForm` com usuário mock; alterar campos; verificar `onSave` chamado com dados corretos.

---

### US2 — Cliente sai da conta

1. Estando logado, abrir menu lateral (hamburger)
2. Clicar "Sair"
3. Verificar modal de confirmação com `role="alertdialog"`
4. Clicar "Cancelar" → modal fecha, permanece logado
5. Abrir menu lateral novamente, clicar "Sair"
6. Clicar "Sair" no modal → desconectado, redirecionado para Home
7. Verificar carrinho foi limpo (se havia itens)

**Teste automatizado**: renderizar `LogoutConfirmModal`; clicar "Cancelar" → `onFechar` chamado; clicar "Sair" → `onConfirmar` chamado.

---

### US3 — Admin gerencia mesas (CRUD)

1. Acessar `/admin` e fazer login
2. Verificar "Mesas" no menu lateral
3. Clicar em "Mesas" → ver lista vazia com `EmptyState`
4. Clicar "Adicionar Mesa"
5. Informar identificador "05" → salvar → ver mesa na lista
6. Clicar "Editar" na mesa "05" → alterar para "06" → salvar → ver atualização
7. Clicar "Excluir" na mesa "06" → confirmar → mesa removida
8. Tentar cadastrar mesa com identificador vazio → ver erro
9. Tentar cadastrar mesa duplicada → ver erro

**Teste automatizado**: renderizar `MesaList` com mock data; adicionar/editar/excluir; verificar chamadas ao hook.

---

### US4 — Cliente faz pedido Mesa

1. Adicionar itens ao carrinho
2. Clicar no carrinho → abrir modal de finalização
3. Verificar opções: "Mesa" e "Delivery" (sem "Retirada")
4. Selecionar "Mesa"
5. Verificar seletor de mesas com opções cadastradas
6. Selecionar mesa "05"
7. Preencher Nome, Contato, Observações
8. Confirmar pedido → verificar pedido enviado como tipo Mesa
9. Testar sem mesas cadastradas: selecionar Mesa → ver "Nenhuma mesa disponível"

**Teste automatizado**: renderizar `CheckoutModal` com opção Mesa; selecionar mesa; preencher campos; submeter; verificar dados do pedido.

---

### US5 — Admin gerencia fluxo de pedido Mesa

1. Com pedido Mesa em `aguardando`:
   - Verificar botões: "Receber", "Cancelar" (sem "Cliente")
   - Clicar "Cancelar" → informar motivo obrigatório → confirmar → status `cancelado`
2. Com novo pedido Mesa em `aguardando`:
   - Clicar "Receber" → status muda para `em_preparo`
   - Verificar flag "Em Preparo" (badge azul abaixo de "Aguardando")
   - Verificar botão "Cliente" aparece
   - Clicar "Cliente" → WhatsApp abre com template Mesa (confirmação + itens + mesa + total)
   - Clicar "Finalizar" → status `finalizado`, botões somem
3. Verificar que em `finalizado` não há botões de ação
4. Verificar flag "Em Preparo" é exibida em todos os pedidos com status `em_preparo`

**Teste automatizado**: mockar pedido Mesa; simular transições de status; verificar botões corretos em cada estado.

---

### US6 — Admin filtra pedidos por status

1. Acessar `/admin/pedidos` com múltiplos pedidos em diferentes status
2. Verificar filtros: Todos, Aguardando, Em Preparo, Saiu para Entrega, Finalizado
3. Selecionar "Aguardando" → apenas pedidos com esse status
4. Selecionar "Em Preparo" → apenas pedidos em preparo
5. Selecionar "Finalizado" → apenas pedidos finalizados
6. Selecionar "Saiu para Entrega" → apenas delivery em saída
7. Selecionar "Todos" → todos os pedidos
8. Testar filtro sem resultados → exibir "Nenhum pedido encontrado"

**Teste automatizado**: renderizar `StatusFilter`; selecionar cada opção; verificar `onChange` com valor correto.

---

## Verificação Final

```bash
npm run build     # Compilação TypeScript + Vite (sem erros)
npm run lint      # ESLint sem novos erros
npm run test      # Todos os testes passam
```

## Checklist de Remoção "Retirada"

- [ ] `TipoPedido`: tipo `'retirada'` removido, adicionado `'mesa'`
- [ ] `StatusPedido`: `'pronto_para_retirada'` e `'retirado'` removidos
- [ ] `OrderTypeSelector`: opção "Retirada" removida, "Mesa" adicionada
- [ ] `useWhatsAppMessage.ts`: lógica de retirada removida
- [ ] `AdminPedidoModal.tsx`: botões de retirada removidos, lógica `pronto_para_retirada`/`retirado` removida
- [ ] `AdminPedidoCard.tsx`: badge "Retirada" removido
- [ ] `pedidoService.ts`: validação de retirada removida
- [ ] `useWhatsAppTemplate.ts`: `gerarMensagemRetirada` removida
- [ ] `adminWhatsApp.ts`: referências a `'retirada'` removidas
- [ ] `config.ts`: Endereco de retirada mantido apenas se usado pelo estabelecimento
- [ ] `useOrderForm.ts`: lógica de limpeza condicional por retirada adaptada
- [ ] `EstabelecimentoForm.tsx`: campo "Endereco de retirada" removido ou adaptado

## Arquivos de Referência

- [Data Model](../data-model.md)
- [Componentes UI Contract](./contracts/componentes-ui.md)
- [WhatsApp Templates Contract](./contracts/whatsapp-templates.md)
- [Plan File](../plan.md)
- [Tasks File](../tasks.md) (gerado na Fase 2)
