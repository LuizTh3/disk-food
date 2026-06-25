# Research: Redesign dos Itens na Tela Principal

**Date**: 2026-06-25

## Design Direction

**Decisão**: Adotar estilo moderno e elegante com personalidade visual — cartões horizontais com tipografia marcante, cantos suavemente arredondados e imagem quadrada com leve sombra.

**Racional**:
- O usuário pediu "modelo moderno e elegante" com "personalidade"
- iFood e outros líderes de mercado usam cartão horizontal com imagem à direita — formato já validado pelo usuário como referência
- O projeto já usa Tailwind CSS e Sora (fonte), que oferecem base elegante
- Personalidade será expressa via: fonte Sora em destaque, cores do tema (primary vibrante), bordas arredondadas consistentes, espaçamento generoso

**Alternativas consideradas**:
- **Layout vertical (cardápio tradicional)**: Rejeitado — o usuário pediu horizontal
- **Apenas texto sem imagem**: Rejeitado — o usuário pediu imagem à direita
- **Grid de cards**: Rejeitado — ocuparia muito espaço vertical em mobile

## Stack & Ferramentas

Nenhuma alteração na stack atual:
- React + Vite + TypeScript
- Tailwind CSS (configuração de tema existente)
- Lucide icons (já presente no projeto)
- Nenhuma nova dependência necessária

## Riscos

- **Risco baixo**: Feature puramente visual, sem alteração de estado, lógica ou dados
- **Mitigação**: Manter todos os event handlers e props existentes intactos; alterar apenas o JSX/Tailwind do card de produto
