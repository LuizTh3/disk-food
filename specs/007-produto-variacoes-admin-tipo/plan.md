# Plano de Implementação: Variações de Produto e Comportamento por Tipo de Pedido no Admin

**Feature**: `007-produto-variacoes-admin-tipo`  
**Branch**: `007-produto-variacoes-admin-tipo`  
**Spec**: [spec.md](spec.md)

## Contexto Técnico

- **Stack**: React 18 + Vite + TypeScript, Tailwind CSS, React Router DOM v6, Zustand, Firebase (Auth + Firestore), Cloudinary
- **Tipos existentes**: `ItemCardapio` (público) não possui campos de variação; `Produto` (admin) já possui `temVariacoes` e `variacoes: Variacao[]`. `ItemCarrinho` usa apenas `itemId` e `quantidade`.
- **Carrinho**: `cartStore.ts` armazena `ItemCarrinho[]` com `itemId` string; `adicionar`, `remover`, `subtotal` e `obterItensComDetalhes` trabalham com `item.id` diretamente. Não há suporte para variações.
- **Cardápio público**: `ItemCard` exibe foto, nome, descrição truncada, preço e botões +/-. Clique na foto/nome não abre modal. Botão "+" adiciona diretamente com quantidade 1.
- **Criação de pedido**: `HomePage.tsx` chama `obterItensComDetalhes(itens)` que mapeia `itemId` para `ItemCardapio.id`. Os itens do pedido são salvos como `ItemPedidoFirestore[]` com `produtoId`, `nome`, `precoUnitario`, `quantidade`, `precoTotal`.
- **Admin pedidos**: `AdminPedidoModal` já diferencia `delivery` vs `retirada` nos botões e status, mas exibe campo "Frete" para todos os pedidos e sempre solicita frete ao aceitar. `AdminPedidoList` não exibe modalidade no card resumido.
- **WhatsApp admin**: `gerarMensagemEntrega` gera mensagem genérica "saiu para entrega"; não há mensagem específica para "pronto para retirada".

## Constitution Check

| Princípio | Status | Justificativa |
|-----------|--------|---------------|
| I. Mobile-First e Fluxo Linear | ✅ | O modal de variações segue padrão iFood (foto grande, ações fixas na parte inferior), otimizado para mobile. Fluxo linear preservado: navegar → selecionar variação → carrinho → modalidade → WhatsApp. |
| II. Separação de Interfaces | ✅ | O modal de detalhes é um componente da interface pública. As mudanças no admin (`AdminPedidoModal`, `AdminPedidoList`) são isoladas do fluxo do cliente. |
| III. Acessibilidade e Segurança | ✅ | Modal terá `role="dialog"`, `aria-modal="true"`, botão de fechar com `aria-label`, seleção de variação via radio com labels associadas. |
| IV. Idioma e Padrões de Código | ✅ | Todo código em pt-BR. Imports explícitos. Nenhum import com asterisco. |
| V. Arquitetura de Dados Preparatória | ✅ | Estrutura de variações já existe nos tipos admin (`Produto.variacoes`). Será reutilizada no tipo público `ItemCardapio` sem necessidade de migração arquitetural. |

## Fase 0: Pesquisa e Decisões Técnicas

### Decisões já tomadas (via /speckit.clarify)

| Decisão | Escolha | Racional |
|---------|---------|----------|
| Duplicação de variação no carrinho | Soma quantidade no item existente | Padrão de carrinhos de e-commerce; evita poluição visual |
| Clique em produto sem variações | Abre modal de detalhes com foto ampliada, descrição e seletor de quantidade | Experiência unificada tipo iFood; botão "+" continua adicionando direto |
| Exibição de variação no admin | Nome da variação concatenado ao nome do produto | Admin precisa identificar exatamente qual item preparar |
| WhatsApp no final do pedido | Não envia mensagem nos status finais ("Retirado"/"Entregue") | Apenas status intermediários abrem WhatsApp |
| Preço base com variações | Tratado como opção padrão selecionada por default | Cliente pode escolher preço base ou uma variação; nunca fica sem opção |

### Decisões técnicas adicionais

| Decisão | Escolha | Racional |
|---------|---------|----------|
| Identificador de variação no carrinho | `itemId` composto: `{produtoId}__var_{index}` (ex: `abc123__var_0`) | String simples, fácil de parsear, compatível com estrutura atual do `cartStore` |
| `ItemPedidoFirestore` com variação | Campo `nomeVariacao?: string` adicionado | Permite exibir "Produto - Variação" no admin sem alterar a estrutura de pedidos existente no Firestore |
| Modal unificado | Um único componente `ProductDetailModal` para todos os produtos | Reduz duplicação de código; comportamento adapta via props (`temVariacoes`) |
| Atualização do `ItemCardapio` | Adicionar `temVariacoes?: boolean` e `variacoes?: Variacao[]` (opcionais) | Backward-compatible com produtos existentes sem variações |

## Fase 1: Modelo de Dados e Contratos

Artefatos gerados:
- [data-model.md](data-model.md)
- [contracts/ui-contract.md](contracts/ui-contract.md)
- [contracts/service-contract.md](contracts/service-contract.md)
- [quickstart.md](quickstart.md)

## Fase 2: Implementação por Blocos

### Bloco A: Tipos e Modelo de Dados

**Objetivo**: Atualizar tipos TypeScript para suportar variações no cardápio público e no carrinho.

1. **Atualizar `src/types/index.ts`**:
   - `ItemCardapio`: adicionar `temVariacoes?: boolean` e `variacoes?: Variacao[]`
   - `ItemCarrinho`: adicionar `nomeVariacao?: string` e `precoUnitario?: number` (para facilitar subtotal sem lookup)
   - `ItemPedido`: adicionar `nomeVariacao?: string`
   - `ItemPedidoFirestore`: adicionar `nomeVariacao?: string`

2. **Atualizar dados mockados** (se houver):
   - Adicionar pelo menos 2 produtos com variações no cardápio de desenvolvimento/teste

### Bloco B: Modal de Detalhes do Produto

**Objetivo**: Criar modal unificado que exibe detalhes expandidos e permite selecionar variações.

1. **Criar componente `ProductDetailModal`** (`src/components/ProductDetailModal.tsx`):
   - Props: `item: ItemCardapio`, `isOpen: boolean`, `onClose: () => void`, `onAdicionar: (itemId: string, quantidade: number, nomeVariacao?: string, precoUnitario?: number) => void`
   - Layout mobile-first: foto grande no topo (aspect-video ou h-48), informações no meio, ações fixas na parte inferior
   - Se `temVariacoes`: exibe lista de variações como radio group; preço base selecionado por padrão; cada variação mostra quantidade, unidade e preço
   - Se não `temVariacoes`: exibe apenas descrição completa, preço e seletor de quantidade
   - Seletor de quantidade: botões +/- com valor central; mínimo 1
   - Botão "Adicionar ao carrinho": exibe preço total dinâmico; desabilitado se variação obrigatória não selecionada (mas preço base sempre está selecionado por padrão)
   - Fechar: botão X, clique no overlay, ou tecla Escape
   - Acessibilidade: `role="dialog"`, `aria-modal="true"`, radio group com `role="radiogroup"` e `aria-checked`

2. **Atualizar `ItemCard`** (`src/components/ItemCard.tsx`):
   - Tornar foto, nome e descrição clicáveis: abrem `ProductDetailModal`
   - Botão "+" continua adicionando diretamente com quantidade 1
   - Para produtos com variações, botão "+" também abre o modal (qualquer interação abre o modal)
   - Usar estado local para controlar abertura do modal

### Bloco C: Carrinho com Suporte a Variações

**Objetivo**: Atualizar `cartStore.ts` para armazenar e manipular itens com variações.

1. **Atualizar `cartStore.ts`**:
   - `adicionar`: alterar assinatura para `adicionar(itemId: string, quantidade: number, nomeVariacao?: string, precoUnitario?: number)`
   - Se item com mesmo `itemId` já existe, somar quantidade (FR-008-A)
   - `subtotal`: usar `precoUnitario` do `ItemCarrinho` quando disponível; fallback para lookup no `menuItens`
   - `obterItensComDetalhes`: retornar `nomeVariacao` e `precoUnitario` no `ItemPedido`
   - `obterQuantidade`: manter comportamento atual por `itemId`
   - Persistência: `zustand/middleware` `persist` continua funcionando (string simples em `itemId`)

2. **Atualizar `ItemCard`**:
   - Após adicionar via modal, chamar `adicionar` com `itemId` composto e dados da variação
   - Botão "+" direto no card: para produtos sem variações, chamar `adicionar(item.id, 1)`; para produtos com variações, abrir modal

### Bloco D: Criação de Pedido com Variações

**Objetivo**: Garantir que pedidos criados incluam informação de variação corretamente.

1. **Atualizar `HomePage.tsx`** (`handleEnviarPedido`):
   - O `obterItensComDetalhes` já retornará `nomeVariacao` em cada `ItemPedido`
   - Mapear para `ItemPedidoFirestore` incluindo `nomeVariacao`
   - O `subtotal` e `total` já serão calculados corretamente pelo `cartStore`

2. **Atualizar `OrderDetail.tsx`** e **`OrderHistoryItem.tsx`** (se necessário):
   - Exibir `nomeVariacao` concatenado ao nome do produto quando presente

### Bloco E: Comportamento do Admin por Tipo de Pedido

**Objetivo**: Adaptar o painel admin para comportamentos diferentes entre entrega e retirada.

1. **Atualizar `AdminPedidoList`** (`src/components/admin/AdminPedidoList.tsx` ou criar):
   - Adicionar badge/modalidade no card resumido: "Entrega" ou "Retirada"
   - Destaque visual diferente (cor ou ícone) para cada modalidade

2. **Atualizar `AdminPedidoModal`** (`src/components/admin/AdminPedidoModal.tsx`):
   - **Frete**: só exibir campo "Frete" se `pedido.modalidade === 'delivery'`. Se `retirada`, não exibir sublinha de frete; total = subtotal
   - **Aceitar pedido** (`aguardando` → `em_preparo`):
     - Se `delivery`: manter input de frete (opcional)
     - Se `retirada`: aceitar diretamente sem solicitar frete; não chamar `atualizarTaxaEntrega`
   - **Botões de transição** (`em_preparo` → próximo):
     - Se `delivery`: "Enviar para entrega"
     - Se `retirada`: "Pronto para retirada"
   - **Botões de finalização** (`saiu_para_entrega` / `pronto_para_retirada` → final):
     - Se `delivery`: "Finalizar entrega" → status `entregue`
     - Se `retirada`: "Finalizar retirada" → status `retirado`
   - **WhatsApp**:
     - Ao clicar "Pronto para retirada": abrir WhatsApp com mensagem "Seu pedido está pronto para retirada"
     - Ao clicar "Enviar para entrega": manter mensagem atual "Seu pedido saiu para entrega"
     - Status finais (`entregue`, `retirado`): não abrir WhatsApp (FR-021)
   - **Exibição de itens**: se `item.nomeVariacao` existir, exibir como `{quantidade}x {nome} - {nomeVariacao}`

3. **Atualizar `utils/adminWhatsApp.ts`**:
   - Criar `gerarMensagemRetirada(pedido, nomeCliente)` → mensagem "Seu pedido está pronto para retirada"
   - Atualizar `gerarMensagemEntrega` para não incluir frete quando `modalidade === 'retirada'` (já tratado via lógica de não-chamada)
   - `gerarMensagemRecebimento`: se `retirada`, omitir linha de frete

4. **Atualizar `pedidoService.ts`**:
   - `atualizarTaxaEntrega`: verificar se pedido é `delivery` antes de aplicar; se `retirada`, ignorar (defesa em profundidade)

### Bloco F: Ajustes Finais e Testes

1. **Verificar build**:
   - `npm run build` sem erros de TypeScript
   - Verificar se `ItemCardapio` com variações mockadas abre o modal corretamente

2. **Testes manuais conforme quickstart.md**

## Dependências entre Blocos

```
A (Tipos) ──┬─→ B (Modal) ──→ C (Carrinho) ──→ D (Pedido)
            │                                    │
            └────────────────────────────────────┘
                         E (Admin)
```

- B depende de A (tipos atualizados)
- C depende de A e B (modal chama `cartStore` com novos dados)
- D depende de C (carrinho gera itens de pedido corretos)
- E é independente de B/C/D (mudanças puramente no admin), mas compartilha tipos de A

## Ordem de Implementação Recomendada

1. **Bloco A (tipos)** — desbloqueia todo o resto
2. **Bloco E (admin)** — pode ser implementado independentemente; alto valor operacional
3. **Bloco B (modal)** — núcleo da experiência do cliente
4. **Bloco C (carrinho)** — integra modal com carrinho
5. **Bloco D (pedido)** — finaliza o fluxo de criação de pedido
6. **Bloco F (ajustes finais)**

## Riscos e Mitigações

| Risco | Impacto | Mitigação |
|-------|---------|-----------|
| `itemId` composto quebra lookup em componentes antigos | Médio | Atualizar `obterQuantidade`, `subtotal` e `obterItensComDetalhes` para suportar novo formato; testar produtos sem variações |
| Carrinho persistido no localStorage com formato antigo | Médio | Zustand `persist` continua funcionando (string em `itemId`), mas itens antigos não terão `nomeVariacao` nem `precoUnitario`; fallback para lookup no menu |
| Modal de variações adiciona fricção na compra | Baixo | Preço base selecionado por padrão; cliente pode adicionar direto via botão "+" no card se não quiser ver detalhes (produtos sem variações) |
| Admin com pedidos antigos sem `nomeVariacao` | Baixo | Exibir apenas `nome` do item; campo opcional garante backward compatibility |

## Pontos de Extensão Futura

- Modal de variações com opções adicionais (ex: "sem cebola", "adicionar bacon") — toppings/extras
- Variações com estoque controlado (indisponível esmaecida no modal)
- Fotos específicas por variação
- Promoções de combo envolvendo múltiplas variações
