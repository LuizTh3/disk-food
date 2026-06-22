# Plano de Implementação: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

**Feature**: `001-admin-auth-orders`  
**Branch**: `001-admin-auth-orders`  
**Spec**: [spec.md](spec.md)

## Contexto Técnico

- **Stack**: React 18 + Vite + TypeScript, Tailwind CSS, React Router DOM v6, Zustand, Firebase (Auth + Firestore), Cloudinary
- **Tema**: O projeto já possui sistema de tema escuro na interface pública (`useTheme.ts` usando `localStorage` + classe `dark` no `<html>`). O painel admin usa classes Tailwind hardcoded (`bg-gray-50`, `text-gray-800`) e **não** é compatível com tema escuro atualmente.
- **Autenticação**: Firebase Auth já está inicializado (`firebase.ts`). O admin atualmente não tem autenticação — qualquer um acessa `/admin`.
- **Pedidos**: `pedidoService.ts` já existe com CRUD básico. `StatusPedido` atual não inclui `aguardando`. O fluxo atual redireciona para WhatsApp após finalizar pedido.
- **Rotas**: `App.tsx` define `/admin` com rotas aninhadas. Precisaremos adicionar `/admin/pedidos` e `/admin/login`.

## Constitution Check

| Princípio | Status | Justificativa |
|-----------|--------|---------------|
| I. Mobile-First e Fluxo Linear | ✅ | A mudança de fluxo remove redirecionamento abrupto para WhatsApp; o cliente agora recebe confirmação visual antes de acompanhar o pedido. Fluxo linear preservado. |
| II. Separação de Interfaces | ✅ | Tema do admin será isolado do tema público. Autenticação do admin é separada da autenticação do cliente. Rota `/admin/pedidos` é exclusiva do admin. |
| III. Acessibilidade e Segurança | ✅ | Login obrigatório protege o painel. Sessão usa persistência nativa do Firebase Auth (browserLocalPersistence). Tema escuro respeita contraste WCAG 2.1 AA. |
| IV. Idioma e Padrões de Código | ✅ | Todo código em pt-BR. Imports explícitos. |
| V. Arquitetura de Dados Preparatória | ✅ | Firestore já é o backend. Nenhuma mudança arquitetural necessária. |

## Fase 0: Pesquisa e Decisões Técnicas

### Decisões já tomadas (via /speckit.clarify)

| Decisão | Escolha | Racional |
|---------|---------|----------|
| Persistência de sessão admin | Firebase Auth `browserLocalPersistence` | Mais seguro que localStorage manual; SDK gerencia tokens |
| Alerta de novos pedidos | Som `public/songs/pedido.mp3` | Requisito do usuário; toca ao detectar novo pedido "Aguardando" |
| Número do pedido | Sequencial semanal (reseta toda segunda) | Facilita comunicação; sem conflitos via Firestore transaction |

### Decisões técnicas adicionais

| Decisão | Escolha | Racional |
|---------|---------|----------|
| Tema escuro do admin | Novo hook `useAdminTheme` separado de `useTheme` | Independência do tema público (Constituição II). Persistência em `localStorage` com chave `diskfood-admin-theme`. |
| Listener de pedidos | `onSnapshot` do Firestore na coleção `pedidos` | Tempo real para admin e cliente; otimizado com query por `createdAt` desc |
| Contador semanal de pedidos | Documento `config/sequencialPedidos` no Firestore | Campo `ultimoNumero` + `semanaAtual` (formato YYYY-WNN); transaction atomática |
| Proteção de rotas admin | Componente `AdminProtectedRoute` | Wrapper que verifica `onAuthStateChanged` e redireciona para `/admin/login` |
| WhatsApp messages | Funções utilitárias em `utils/whatsappMessages.ts` | Centraliza templates de mensagem; fácil manutenção e teste |

## Fase 1: Modelo de Dados e Contratos

Artefatos gerados:
- [data-model.md](data-model.md)
- [contracts/ui-contract.md](contracts/ui-contract.md)
- [contracts/service-contract.md](contracts/service-contract.md)
- [quickstart.md](quickstart.md)

## Fase 2: Implementação por Blocos

### Bloco A: Fundação — Autenticação e Tema do Admin

**Objetivo**: Proteger o painel admin com login e tema escuro.

1. **Atualizar tipos** (`src/types/index.ts`):
   - Adicionar `aguardando` ao `StatusPedido`
   - Adicionar `numeroPedido?: number` e `motivoCancelamento?: string` ao `Pedido`

2. **Criar serviço de autenticação admin** (`src/services/adminAuthService.ts`):
   - `login(email, senha)` → `signInWithEmailAndPassword`
   - `logout()` → `signOut`
   - `onAuthStateChanged` listener para estado global
   - Persistência: `browserLocalPersistence`

3. **Criar store de admin** (`src/store/adminStore.ts`):
   - Estado: `adminUser`, `isAuthenticated`, `isLoading`
   - Ações: `login`, `logout`, `setAdminUser`
   - NÃO persistir em localStorage (Firebase Auth já faz isso)

4. **Criar hook `useAdminTheme`** (`src/hooks/admin/useAdminTheme.ts`):
   - Independentemente de `useTheme`
   - Chave `localStorage`: `diskfood-admin-theme`
   - Aplica classe `dark` no `<html>` apenas quando no contexto admin

5. **Criar componente `AdminProtectedRoute`** (`src/components/admin/AdminProtectedRoute.tsx`):
   - Verifica `adminStore.isAuthenticated`
   - Se não autenticado: redireciona `/admin/login`
   - Exibe loader enquanto verifica sessão

6. **Criar tela `AdminLoginPage`** (`src/pages/AdminLoginPage.tsx`):
   - Formulário: email, senha, botão "Entrar"
   - Validação de campos obrigatórios
   - Mensagem de erro em caso de falha
   - Acessibilidade: `aria-required`, `role="alert"`, contraste

7. **Atualizar `App.tsx`**:
   - Adicionar rota `/admin/login` → `AdminLoginPage`
   - Envolver rotas admin em `AdminProtectedRoute`
   - Adicionar `/admin/pedidos` → nova tela (Bloco C)

8. **Atualizar `AdminPage.tsx` e `AdminSidebar.tsx`**:
   - Adicionar botão de alternar tema
   - Adicionar botão de logout
   - Compatibilizar cores com dark mode (trocar `bg-gray-50` por `bg-[var(--color-background)]` ou usar classes dark:)

### Bloco B: Fluxo de Pedidos do Cliente — Sem Redirecionamento WhatsApp

**Objetivo**: Alterar o final do fluxo do cliente para salvar pedido e mostrar confirmação.

1. **Atualizar `HomePage.tsx` — `handleEnviarPedido`**:
   - Remover `window.open(url, '_blank')` (redirecionamento WhatsApp)
   - Manter salvamento no Firestore (`pedidoService.criar`)
   - Após salvar, exibir modal de confirmação (novo componente)
   - Redirecionar para `/pedidos` após fechar modal

2. **Criar componente `OrderConfirmationModal`** (`src/components/OrderConfirmationModal.tsx`):
   - Mensagem: "Pedido enviado! Em instantes você receberá uma mensagem do estabelecimento."
   - Botão "Ver meus pedidos" → navega `/pedidos`
   - Botão "Continuar comprando" → fecha modal

3. **Atualizar `useWhatsAppMessage.ts`**:
   - Manter funções para gerar mensagens (ainda usadas pelo admin)
   - Criar funções específicas para mensagens do admin (sem emojis, formais)

### Bloco C: Tela de Pedidos do Administrador

**Objetivo**: Criar `/admin/pedidos` com lista cascata, modal de detalhes e gestão de status.

1. **Criar serviço de sequencial de pedidos** (`src/services/sequencialService.ts`):
   - `obterProximoNumero()` → Firestore transaction em `config/sequencialPedidos`
   - Lógica: verifica `semanaAtual`; se mudou, reseta `ultimoNumero` para 0
   - Retorna `numeroPedido` incrementado

2. **Atualizar `pedidoService.ts`**:
   - `atualizarStatus(pedidoId, status, dadosOpcionais)` → `updateDoc`
   - `listarTodos()` → `onSnapshot` com `orderBy('createdAt', 'desc')`
   - `atualizarTaxaEntrega(pedidoId, taxa)` → recalcula total

3. **Criar hook `useAdminPedidos`** (`src/hooks/admin/useAdminPedidos.ts`):
   - Listener em tempo real de todos os pedidos (`onSnapshot`)
   - Estado: `pedidos`, `novosPedidosCount`
   - Efeito colateral: tocar som quando `novosPedidosCount` aumenta

4. **Criar componente `AdminPedidoList`** (`src/components/admin/AdminPedidoList.tsx`):
   - Lista em cascata (mais recentes no topo)
   - Card resumido: número, nome cliente, telefone, itens (resumo), total, status badge
   - Botão "Expandir" abre modal
   - Scroll próprio ou paginação se >50 pedidos

5. **Criar componente `AdminPedidoModal`** (`src/components/admin/AdminPedidoModal.tsx`):
   - Exibe todos os detalhes do pedido
   - Ações condicionais baseadas no status:
     - `aguardando`: "Receber pedido" (abre input frete) + "Cancelar pedido" (abre input motivo)
     - `em_preparo`: "Enviar para entrega" / "Pronto para retirada" + "Entrar em contato"
     - `saiu_para_entrega` / `pronto_para_retirada`: "Finalizar entrega" / "Finalizar retirada"
   - Input de frete: number, opcional; zero/vazio = grátis
   - Input de motivo cancelamento: text, opcional
   - Botão "Cliente": abre WhatsApp com confirmação de recebimento
   - Botão "Entrar em contato": abre WhatsApp com template genérico editável

6. **Criar página `AdminPedidosPage`** (`src/pages/AdminPedidosPage.tsx`):
   - Usa `useAdminPedidos`
   - Renderiza `AdminPedidoList`
   - Estado do modal aberto/fechado

7. **Criar utilitários de mensagem WhatsApp** (`src/utils/adminWhatsApp.ts`):
   - `gerarMensagemRecebimento(pedido)` → texto formal sem emojis
   - `gerarMensagemContato(pedido)` → template "Bom dia..." editável
   - `gerarMensagemEntrega(pedido)` → "Pedido saiu para entrega"
   - Todas retornam URL `https://wa.me/{telefone}?text={mensagem}`

### Bloco D: Acompanhamento de Status pelo Cliente

**Objetivo**: Atualizar tela `/pedidos` do cliente para mostrar status em tempo real.

1. **Atualizar `usePedidos.ts`**:
   - Já usa `onSnapshot` (?), verificar se reflete mudanças de status
   - Se não, adicionar listener ativo

2. **Atualizar `OrderHistory.tsx`** e **`OrderHistoryItem.tsx`**:
   - Exibir status atual com badge colorido
   - Se `cancelado`, exibir `motivoCancelamento` se existir
   - Se `aguardando`, exibir mensagem "Aguardando confirmação do estabelecimento"

3. **Atualizar `OrderDetail.tsx`**:
   - Exibir status completo
   - Exibir `taxaEntrega` real (pode ter sido alterada pelo admin)
   - Exibir `total` recalculado

### Bloco E: Ajustes Finais e Testes

1. **Atualizar índices do Firestore**:
   - Índice composto: `pedidos` → `createdAt` (desc) para listagem admin

2. **Verificar build**:
   - `npm run build` sem erros de TypeScript
   - Verificar rotas protegidas

3. **Testes manuais conforme quickstart.md**

## Dependências entre Blocos

```
A (Fundação) ─┬─→ B (Fluxo Cliente)
              ├─→ C (Tela Admin Pedidos)
              └─→ D (Status Cliente) ─→ depende de C (status atualizado)
```

## Ordem de Implementação Recomendada

1. Bloco A (autenticação + tema) — desbloqueia todo o resto
2. Bloco B (fluxo cliente sem WhatsApp) — pode ser testado independentemente
3. Bloco C (tela admin pedidos) — núcleo operacional
4. Bloco D (status no cliente) — depende de C funcionando
5. Bloco E (ajustes finais)

## Riscos e Mitigações

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| Firebase Auth email/senha não configurado no console | Alto | Verificar console antes de implementar; fallback para mock em dev |
| Som de notificação bloqueado pelo navegador | Médio | Informar usuário que pode precisar de interação primeiro; não bloquear fluxo |
| Transaction do contador semanal falha (concorrência) | Baixo | Firestore transactions são atômicas; retry automático |
| Tema escuro quebra componentes antigos do admin | Médio | Revisar todos os componentes admin; usar `dark:` do Tailwind |

## Pontos de Extensão Futura

- Notificações push do navegador para novos pedidos
- Múltiplos usuários admin com diferentes permissões
- Dashboard com estatísticas de pedidos (vendas por dia, etc.)
- Impressão automática de comanda na cozinha
