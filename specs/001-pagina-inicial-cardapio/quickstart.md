# Quickstart: Página Inicial do Cardápio

**Feature**: 001-pagina-inicial-cardapio
**Date**: 2026-06-08

## Prerequisites

- Node.js ≥ 18
- npm ou pnpm
- Git

## Setup

```bash
# 1. Clone e entre na branch
# (já na branch 001-pagina-inicial-cardapio)

# 2. Instale dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

## Validation Scenarios

### Scenario 1: Header e Informações

1. Abrir `http://localhost:5173/` (ou porta exibida pelo Vite)
2. **Esperado**: Header exibe imagem de perfil, título e subtítulo do estabelecimento
3. Toque/clique nas informações de funcionamento
4. **Esperado**: Modal expande com detalhes de horário e informações

### Scenario 2: Navegação por Categorias

1. Visualizar a barra de tags abaixo do header
2. **Esperado**: Tags de categorias disponíveis exibidas horizontalmente
3. Toque/clique em uma tag
4. **Esperado**: Página rola suavemente até a seção da categoria; tag fica destacada
5. Role a página manualmente
6. **Esperado**: Tag da categoria visível no viewport fica ativa automaticamente

### Scenario 3: Adicionar ao Carrinho

1. Localize um item na lista
2. Toque/clique em "+"
3. **Esperado**: Quantidade aumenta; ícone flutuante aparece no canto inferior direito com contador "1"
4. Toque/clique em "+" novamente
5. **Esperado**: Contador atualizado para "2"
6. Toque/clique em "-"
7. **Esperado**: Contador volta para "1"
8. Toque/clique em "-" até zerar
9. **Esperado**: Botão "-" desaparece; ícone flutuante desaparece

### Scenario 4: Responsividade

1. Abrir DevTools (F12)
2. Alternar para viewport mobile (375px)
3. **Esperado**: Layout adaptado, sem quebras, scroll funcional
4. Alternar para tablet (768px)
5. **Esperado**: Conteúdo centralizado, tags e itens bem distribuídos
6. Alternar para desktop (1440px)
7. **Esperado**: Conteúdo centralizado com max-width, sem elementos estourados

### Scenario 5: Persistência

1. Adicione itens ao carrinho
2. Recarregue a página (F5)
3. **Esperado**: Carrinho mantém itens e quantidades

## Test Commands

```bash
# Testes unitários
npm run test

# Build de produção
npm run build

# Preview da build
npm run preview
```

## Expected Outcomes

- `npm run test`: Todos os testes passam
- `npm run build`: Build concluído sem erros
- `npm run preview`: Aplicação funcional idêntica ao dev

## Links

- [Data Model](data-model.md)
- [Feature Spec](spec.md)
- [UI Contracts](contracts/)
