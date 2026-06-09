# UI Contracts: Página Inicial do Cardápio

**Feature**: 001-pagina-inicial-cardapio
**Date**: 2026-06-08

## Component Contracts

### Header

- **Props**: `estabelecimento: Estabelecimento`
- **Render**: Imagem de perfil (circular), título, subtítulo, área clicável para informações de funcionamento
- **Behavior**: Ao clicar na área de informações, abre modal overlay com `horarioFuncionamento` e `informacoes`
- **Accessibility**: Imagem com `alt` descritivo; modal com `role="dialog"`, `aria-modal="true"`, botão de fechar com `aria-label="Fechar informações"`

### Sidebar (Menu Lateral)

- **Props**: `isOpen: boolean`, `onClose: () => void`, `items: MenuItem[]`
- **Render**: Overlay escuro (backdrop), painel deslizante da esquerda, lista de links
- **Behavior**: `isOpen` controla visibilidade; clique no backdrop ou botão de fechar dispara `onClose`; animação de slide ≤ 300ms
- **Accessibility**: Painel com `role="navigation"`, `aria-label="Menu principal"`; backdrop com `role="button"` e `aria-label="Fechar menu"`

### CategoryTags

- **Props**: `categorias: Categoria[]`, `activeId: string | null`, `onSelect: (id: string) => void`
- **Render**: Lista horizontal scrollable de botões/pills; item ativo com estilo diferenciado
- **Behavior**: Clicar em tag dispara `onSelect` + scroll suave para seção; `activeId` atualizado via scroll spy
- **Accessibility**: Lista com `role="tablist"`; cada tag com `role="tab"`, `aria-selected` refletindo ativo

### ItemCard

- **Props**: `item: ItemCardapio`, `quantidade: number`, `onAdd: () => void`, `onRemove: () => void`
- **Render**: Imagem, nome, descrição, preço, controles de quantidade (+ e - condicional)
- **Behavior**: `onAdd` sempre visível; `onRemove` visível apenas se `quantidade >= 1`; preço formatado em BRL
- **Accessibility**: Botões com `aria-label` descritivos (ex.: "Adicionar 1 unidade de {nome}"); imagem com `alt` = nome do item

### FloatingCart

- **Props**: `quantidadeTotal: number`
- **Render**: Ícone de carrinho + badge numérico; posicionado `fixed` no canto inferior direito
- **Behavior**: Visível apenas se `quantidadeTotal > 0`; animação de entrada/saída suave; acompanha scroll via `fixed`
- **Accessibility**: Botão com `aria-label="Carrinho com {quantidadeTotal} itens"`; badge com `role="status"`

## Theme Contract

- Paleta definida via variáveis CSS em `:root` (ex.: `--color-primary`, `--color-secondary`, `--color-background`)
- Cores aplicadas via Tailwind (custom theme extension ou classe utilitária)
- Menu lateral usa `--color-sidebar-bg` para fundo
- Temas alternativos: ajustar valores no CSS, rebuild necessário

## Responsive Breakpoints

| Breakpoint | Largura | Comportamento |
|------------|---------|---------------|
| Mobile | 340px – 639px | Layout full-width, tags scrollable horizontal, 1 coluna de itens |
| Tablet | 640px – 1023px | Conteúdo centralizado, tags scrollable, 2 colunas de itens |
| Desktop | 1024px+ | Conteúdo centralizado com max-width, 2-3 colunas de itens |

## Animation Contracts

| Elemento | Animação | Duração | Easing |
|----------|----------|---------|--------|
| Menu lateral | Slide da esquerda | 250ms | ease-out |
| Modal | Fade in + scale | 200ms | ease-out |
| Floating cart | Fade in + translateY | 200ms | ease-out |
| Scroll suave | scrollIntoView | 500ms | smooth |
| Skeleton loader | Pulse shimmer | 1.5s | infinite |

## Placeholder & Fallback Contracts

### Imagem de Perfil do Estabelecimento

- **Falha ao carregar**: Exibir SVG placeholder circular com ícone de loja/estabelecimento (`<svg>` com `aria-label="Imagem do estabelecimento não disponível"`) ou div com background color `--color-placeholder-bg`
- **Nunca exibir `alt` vazio para imagem de perfil; sempre usar `alt` descritivo ou fallback visual acessível**

### Estado Vazio Completo

- **Condição**: Todas as categorias sem itens disponíveis
- **Render**: Exibir mensagem centralizada "Cardápio indisponível no momento" com ícone ilustrativo
- **Comportamento**: Barra de tags oculta; skeleton loaders não exibidos; layout não quebra
- **Accessibility**: Mensagem com `role="status"` para leitores de tela
