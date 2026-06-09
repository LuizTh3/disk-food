# UI Contracts: Modal de Finalização de Pedido

**Feature**: 003-modal-finalizacao-pedido
**Date**: 2026-06-08

## Component Contracts

### OrderModal

- **Props**: `isOpen: boolean`, `onClose: () => void`
- **Render**: Overlay escurecido (`bg-black/50 backdrop-blur-sm`), painel centralizado com scroll interno
- **Layout**: 
  - Mobile: `fixed inset-0`, sem bordas arredondadas, full-screen
  - Desktop: `max-w-lg mx-auto`, `rounded-2xl`, `max-h-[90vh]`, centralizado vertical/horizontal
- **Behavior**: `isOpen` controla visibilidade; animação de fade-in 300ms; scroll interno no conteúdo
- **Accessibility**: Modal com `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-title"`; foco inicial no botão de fechar; trap focus dentro do modal

### OrderItems

- **Props**: `items: ItemCarrinho[]`, `onUpdateQuantity: (itemId: string, delta: number) => void`
- **Render**: Lista de itens com controles de quantidade; subtotal ao final
- **Behavior**: `delta` de +1 ou -1; se quantidade chega a 0, item é removido; subtotal recalculado em tempo real
- **Accessibility**: Cada item tem `aria-label` descritivo; controles com `aria-label` "Adicionar/Remover [nome]"

### OrderTypeSelector

- **Props**: `value: TipoPedido | null`, `onChange: (tipo: TipoPedido) => void`
- **Render**: Dois cards selecionáveis lado a lado: "Retirada" e "Delivery"
- **Behavior**: Um card ativo por vez; estilo visual diferenciado para o ativo; `aria-selected` no ativo
- **Accessibility**: Cards com `role="radio"`, `aria-checked` para o selecionado; grupo com `role="radiogroup"`

### DeliveryForm

- **Props**: `data: DeliveryData`, `errors: Record<string, string>`, `onChange: (field, value) => void`
- **Render**: Inputs de endereço (obrigatório), ponto de referência (opcional), contato (obrigatório), pagamento
- **Behavior**: Validação onBlur; mensagens de erro com `role="alert"` e `aria-describedby` associado ao campo
- **Accessibility**: Todos os inputs com `label` associado via `htmlFor`; campos obrigatórios com `aria-required="true"`

### PaymentSelector

- **Props**: `value: MetodoPagamento | null`, `onChange: (metodo: MetodoPagamento) => void`, `subtotal: number`
- **Render**: Quatro cards: Pix, Dinheiro, Crédito, Débito
- **Behavior**: Um card ativo por vez; se "Dinheiro", exibe input de troco
- **Accessibility**: Cards com `role="radio"`, `aria-checked`; input de troco com `aria-label` e validação numérica

### CustomerInfo

- **Props**: `nome: string`, `observacoes: string`, `errors: Record<string, string>`, `onChange: (field, value) => void`
- **Render**: Input de nome (obrigatório) e textarea de observações (opcional)
- **Behavior**: Validação onBlur; nome mínimo 3 caracteres
- **Accessibility**: Labels associados, `aria-required` no nome, `aria-describedby` para mensagens de erro

## Form Validation Contract

| Campo | Evento | Regra | Mensagem de Erro |
|-------|--------|-------|-------------------|
| Nome | onBlur | ≥ 3 caracteres | "Nome deve ter pelo menos 3 caracteres" |
| Contato | onBlur | ≥ 10 dígitos numéricos | "Número inválido" |
| Endereço | onBlur | ≥ 10 caracteres (se Delivery) | "Endereço muito curto" |
| Troco | onBlur | Numérico e ≥ subtotal (se Dinheiro) | "Troco deve ser maior ou igual ao subtotal" |
| TipoPedido | onSubmit | Selecionado | "Selecione o tipo de pedido" |
| Pagamento | onSubmit | Selecionado (se Delivery) | "Selecione a forma de pagamento" |
| Itens | onSubmit | ≥ 1 item | "Adicione pelo menos 1 item ao pedido" |

## WhatsApp Message Contract

- **URL**: `https://wa.me/{numero}?text={mensagemCodificada}`
- **Codificação**: `encodeURIComponent(mensagem)` para quebras de linha e caracteres especiais
- **Número**: `5568999739841` (configurável em `CONFIG.whatsappNumber`)

## Responsive Breakpoints

| Breakpoint | Modal Layout |
|------------|--------------|
| Mobile (< 640px) | `fixed inset-0`, full-screen, sem border-radius |
| Tablet/Desktop (≥ 640px) | `max-w-lg`, `mx-auto`, `rounded-2xl`, `max-h-[90vh]` |

## Animation Contracts

| Elemento | Animação | Duração | Easing |
|----------|----------|---------|--------|
| Modal overlay | Fade in | 300ms | ease-out |
| Modal panel | Scale + fade | 300ms | ease-out |
| Cards selecionáveis | Border/background transition | 200ms | ease-out |
| Error messages | Fade in + slide | 200ms | ease-out |
