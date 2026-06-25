# Contratos: Componentes de Interface

## PerfilPage

**Arquivo**: `src/pages/PerfilPage.tsx` (novo)

**Rota**: `/perfil` (acessível pelo menu horizontal do cliente)

**Props**: Nenhuma (usa `useUserStore`)

**Seções**:
- Cabeçalho: "Meu Perfil" + botão voltar
- Formulário:
  - Nome (input text, `aria-required="true"`)
  - Número de Contato (input tel, máscara `XX XXXXX-XXXX`)
  - Endereço (textarea ou grupo de inputs)
- Botão "Salvar alterações"
- Feedback visual de sucesso/erro ao salvar

**Integração com menu horizontal**: Link "Perfil" no Header ao lado do carrinho (visível apenas quando logado).

---

## LogoutButton + LogoutConfirmModal

**Arquivo**: `src/components/cliente/LogoutButton.tsx` + `LogoutConfirmModal.tsx`

**LogoutButton**: Ícone/opção "Sair" no menu lateral (Sidebar).

**LogoutConfirmModal**:

**Props**:
```typescript
interface LogoutConfirmModalProps {
  aberto: boolean
  onFechar: () => void
  onConfirmar: () => void
}
```

**Requisitos**:
- `role="alertdialog"`
- Título: "Sair da conta"
- Mensagem: "Tem certeza que deseja sair?"
- Botões: "Cancelar" (fecha modal) e "Sair" (executa logout)
- Foco gerenciado ao abrir/fechar
- Ao confirmar: `userStore.logout()`, `cartStore.limpar()`, redirecionar para `/`

---

## MesaList + MesaForm (Admin)

### MesaList

**Arquivo**: `src/components/admin/MesaList.tsx` (novo)

**Rota pai**: `/admin/mesas`

**Props**: Nenhuma (usa `useMesas` hook)

**Estados**:
- Carregando: `<LoadingState />`
- Vazio: `<EmptyState mensagem="Nenhuma mesa cadastrada" />`
- Erro: `<ErrorState mensagem="..." />`
- Normal: lista de mesas

**Cada item da lista exibe**:
- Identificador da mesa
- Botão "Editar" → abre MesaForm em modo edição
- Botão "Excluir" → modal de confirmação de exclusão

**Modal de confirmação de exclusão**:
- Título: "Excluir mesa"
- Mensagem: "Tem certeza que deseja excluir a mesa [identificador]?"
- Se mesa tem pedidos ativos: exibir mensagem de bloqueio
- Botões: "Cancelar" e "Excluir"

### MesaForm

**Arquivo**: `src/components/admin/MesaForm.tsx` (novo)

**Props**:
```typescript
interface MesaFormProps {
  mesa?: Mesa | null  // null = criação, non-null = edição
  onFechar: () => void
  onSalvar: (data: Omit<Mesa, 'id' | 'createdAt' | 'updatedAt'>) => void
}
```

**Requisitos de acessibilidade**:
- Campo identificador: `aria-required="true"`, label em pt-BR
- Erro de campo vazio: `role="alert"`, `aria-describedby` vinculado
- Erro de duplicata: exibir mensagem específica

**Estados internos**:
- `identificador: string` (preenchido via useEffect na edição)
- `erros: Record<string, string>`
- `salvando: boolean`

---

## CheckoutModal (alterações)

**Arquivo**: `src/components/cliente/CheckoutModal.tsx`

**Alterações**:
- OrderTypeSelector: substituir opção "Retirada" por "Mesa"
- Quando `tipoPedido === 'mesa'`:
  - Exibir `MesaSelector` para selecionar mesa
  - Exibir campos: Nome, Contato, Observações
  - Ocultar campos: Endereço, Pagamento, Troco
- Quando `tipoPedido === 'delivery'`: manter comportamento atual

---

## MesaSelector

**Arquivo**: `src/components/shared/MesaSelector.tsx` (novo)

**Props**:
```typescript
interface MesaSelectorProps {
  mesas: Mesa[]
  mesaSelecionada: string | null
  onChange: (mesaId: string) => void
}
```

**Comportamento**:
- Select dropdown com todas as mesas cadastradas
- Placeholder: "Selecione uma mesa"
- Se lista vazia: exibir "Nenhuma mesa disponível" e bloquear

---

## AdminPedidoCard + AdminPedidoModal (alterações)

### AdminPedidoCard (alterações)

**Arquivo**: `src/components/admin/AdminPedidoCard.tsx`

**Alterações**:
- Badge de modalidade: "Mesa [identificador]" quando `modalidade === 'mesa'`
- Flag visual "Em Preparo" logo abaixo da flag "Aguardando":
  - `aguardando`: badge amarelo "Aguardando"
  - `em_preparo`: badge azul "Em Preparo"

### AdminPedidoModal (alterações)

**Arquivo**: `src/components/admin/AdminPedidoModal.tsx`

**Alterações**:
- Botões contextuais para Mesa:

  | Status | Botão 1 | Botão 2 | Botão 3 |
  |--------|---------|---------|---------|
  | `aguardando` (mesa) | **Receber** | **Cancelar** | — |
  | `em_preparo` (mesa) | **Finalizar** | **Cancelar** | **Cliente** |
  | `finalizado` (mesa) | — | — | — |

- "Receber": muda status para `em_preparo`
- "Finalizar": muda status para `finalizado`
- "Cancelar": abre `CancelOrderModal` com motivo obrigatório
- "Cliente": abre WhatsApp com template Mesa
- Exibir identificador da mesa no cabeçalho do modal

---

## StatusFilter

**Arquivo**: `src/components/admin/StatusFilter.tsx` (novo)

**Props**:
```typescript
interface StatusFilterProps {
  statusSelecionado: string  // 'todos' | StatusPedido
  onChange: (status: string) => void
}
```

**Opções**: Todos, Aguardando, Em Preparo, Saiu para Entrega, Finalizado

**Comportamento**: Filtra a lista de pedidos na `AdminPedidosPage`
