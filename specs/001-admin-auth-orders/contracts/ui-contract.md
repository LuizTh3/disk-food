# UI Contract: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

## Roteamento

```
/admin/login          → AdminLoginPage (pública, redireciona se já autenticado)
/admin                → AdminPage (protegida) → EstabelecimentoForm
/admin/categorias     → AdminPage (protegida) → CategoriaList
/admin/produtos       → AdminPage (protegida) → ProdutoList
/admin/pedidos        → AdminPage (protegida) → AdminPedidosPage (NOVO)
```

## Fluxo de Autenticação

```
[Usuário não autenticado]
    │
    ▼
Acessa /admin/*
    │
    ▼
Redirect → /admin/login
    │
    ▼
Formulário: email + senha
    │
    ▼
Sucesso ──► /admin (dashboard)
    │
    ▼
[AdminSidebar exibe: logout + toggle tema]
```

## Estrutura do Layout Admin

```
┌─────────────────────────────────────┐
│  [Sidebar]      │  [Header Mobile]  │
│  - Logo         │  Menu │ Tema      │
│  - Dashboard    ├───────────────────┤
│  - Categorias   │                   │
│  - Produtos     │   [Outlet]        │
│  - Pedidos (NOVO)                   │
│  - Tema Toggle  │   Conteúdo da     │
│  - Logout       │   página atual    │
└─────────────────┴───────────────────┘
```

## Tela `/admin/pedidos` — Layout

```
┌─────────────────────────────────────┐
│  PEDIDOS                    [🔔]   │  ← badge com count de "aguardando"
├─────────────────────────────────────┤
│                                     │
│  ┌─ Pedido #3 (NOVO) ───────────┐  │  ← mais recente no topo
│  │ Maria Silva · (68) 99999-8888 │  │
│  │ 2 itens · R$ 58,90            │  │
│  │ [Aguardando]        [Expandir]│  │
│  └───────────────────────────────┘  │
│  ┌─ Pedido #2 ──────────────────┐  │
│  │ João Souza · (68) 98888-7777  │  │
│  │ 1 item · R$ 32,00             │  │
│  │ [Em preparo]        [Expandir]│  │
│  └───────────────────────────────┘  │
│  ┌─ Pedido #1 ──────────────────┐  │  ← mais antigo embaixo
│  │ Ana Lima · (68) 97777-6666    │  │
│  │ 3 itens · R$ 94,50            │  │
│  │ [Entregue]          [Expandir]│  │
│  └───────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

## Modal de Detalhes do Pedido

```
┌─────────────────────────────────────────┐
│  Pedido #3                    [X]       │
├─────────────────────────────────────────┤
│  Cliente: Maria Silva                   │
│  Telefone: (68) 99999-8888              │
│  Data: 21/06/2026 14:30                 │
├─────────────────────────────────────────┤
│  ITENS                                  │
│  2x Pizza Calabresa .......... R$ 45,90 │
│  1x Refrigerante 2L ........... R$ 13,00│
├─────────────────────────────────────────┤
│  Subtotal .................... R$ 58,90 │
│  Frete ....................... R$ 5,00  │
│  TOTAL ....................... R$ 63,90 │
├─────────────────────────────────────────┤
│  Pagamento: PIX                         │
│  Endereço: Rua das Flores, 123          │
│  Obs: Sem cebola                        │
├─────────────────────────────────────────┤
│  [Receber pedido]  [Cancelar]  [Cliente]│
│  [Entrar em contato]                    │
└─────────────────────────────────────────┘
```

**Ações por status**:

| Status | Ações disponíveis |
|--------|-------------------|
| `aguardando` | Receber pedido (→ input frete), Cancelar (→ input motivo), Entrar em contato |
| `em_preparo` | Enviar para entrega / Pronto para retirada, Cliente, Entrar em contato |
| `saiu_para_entrega` | Finalizar entrega |
| `pronto_para_retirada` | Finalizar retirada |
| `entregue` / `retirado` | (apenas visualizar) |
| `cancelado` | (apenas visualizar, exibe motivo) |

## Tema Escuro — Variáveis CSS

O tema do admin usará variáveis CSS distintas do tema público:

```css
/* Tema claro admin */
html.admin-theme {
  --admin-bg: #ffffff;
  --admin-surface: #f9fafb;
  --admin-text: #111827;
  --admin-text-secondary: #6b7280;
  --admin-border: #e5e7eb;
  --admin-primary: #2563eb;
  --admin-primary-hover: #1d4ed8;
}

/* Tema escuro admin */
html.admin-theme.dark {
  --admin-bg: #0f172a;
  --admin-surface: #1e293b;
  --admin-text: #f1f5f9;
  --admin-text-secondary: #94a3b8;
  --admin-border: #334155;
  --admin-primary: #3b82f6;
  --admin-primary-hover: #60a5fa;
}
```

Todos os componentes admin devem usar `bg-[var(--admin-bg)]`, `text-[var(--admin-text)]`, etc.

## Estados de Erro e Loading

| Estado | Comportamento |
|--------|---------------|
| Carregando pedidos | Skeleton cards em cascata |
| Sem pedidos | Mensagem "Nenhum pedido recebido ainda" com ícone |
| Erro de conexão | Banner vermelho com retry |
| Login inválido | Alerta abaixo do formulário: "Email ou senha incorretos" |
| Sessão expirada | Redireciona silenciosamente para `/admin/login` |
