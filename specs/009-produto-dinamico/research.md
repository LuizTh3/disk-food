# Research: Produto Dinâmico

## Unknowns Resolved

Todos os pontos de interrogação foram resolvidos durante a fase de clarificação (`/speckit.clarify`). Não há NEEDS CLARIFICATION pendentes.

## Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Tipo de produto no formulário | Seletor de 3 opções (Simples / Variações / Dinâmico) | Substitui o checkbox `temVariacoes` por um seletor unificado, conforme clarificação Q1 |
| Seleção de itens pelo cliente | Seletor de quantidade (+/–) | Permite múltiplas seleções do mesmo item; limite conta total de quantidades (Q2) |
| Preço na lista do cardápio | "A partir de R$ X" | Exibe valor base + soma dos itens gratuitos; se não houver itens pagos, exibe valor único (Q3) |
| Limite = 0 | Subcategoria bloqueada | Itens visíveis mas não selecionáveis (Q4) |
| Ordenação | Controles mover p/ cima/baixo | Sequência de criação definida pelo admin (Q5) |

## Cart Structure Patterns

O carrinho atual (`cartStore.ts`) usa uma lista plana de `ItemCarrinho` com suporte a variações via `itemId` composto. Para produtos dinâmicos, a estrutura pai-filho requer:
- Item pai: representa o produto dinâmico + seu valor base
- Itens filhos: cada seleção (subcategoria + item + quantidade), com referência ao pai via um identificador composto

**Abordagem**: Usar um `grupoId` único para cada instância de produto dinâmico no carrinho. Itens filhos referenciam o `grupoId` do pai. A store agrupa e calcula totais por grupo.

## Firestore Data Modeling

A estrutura atual armazena `Produto` como documento único na coleção `produtos`. Para produtos dinâmicos, as subcategorias e itens serão armazenadas como arrays aninhados dentro do documento do produto (subcoleção não é necessária para o volume esperado de ~50 produtos com ~10 subcategorias cada).

**Tamanho máximo estimado por documento**: ~10 subcategorias × ~20 itens × ~100 bytes ≈ 20KB — dentro do limite de 1MB do Firestore.
