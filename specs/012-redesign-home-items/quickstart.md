# Quickstart: Redesign dos Itens na Tela Principal

## Pré-requisitos

- Node.js 18+
- Projeto rodando com `npm run dev`

## Como Validar

1. Inicie o servidor de desenvolvimento:

   ```bash
   npm run dev
   ```

2. Abra o navegador na página inicial (`/`).

3. Verifique os seguintes cenários:

   | Cenário | Ação | Resultado Esperado |
   |---------|------|--------------------|
   | Card horizontal | Observar qualquer produto na página | Card no formato horizontal com imagem à direita |
   | Informações à esquerda | Observar o lado esquerdo do card | Título, descrição truncada e preço empilhados verticalmente |
   | Imagem quadrada | Observar a imagem do produto | Elemento quadrado com border-radius |
   | Placeholder sem imagem | Encontrar produto sem imagem (ou simular) | Placeholder quadrado mantendo o layout |
   | Descrição longa | Produto com descrição >2 linhas | Texto truncado com ellipsis |
   | Interação preservada | Clicar/tocar em um produto | Modal de detalhes ou ação de carrinho abre normalmente |
   | Responsivo | Redimensionar para viewport mobile | Layout adapta-se mantendo proporções |

4. Execute o build de produção para verificar se não há erros:

   ```bash
   npm run build
   ```

   O build deve completar sem erros.

## Artefatos

- **Spec**: `specs/012-redesign-home-items/spec.md`
- **Data Model**: `specs/012-redesign-home-items/data-model.md`
- **Componentes afetados**: `src/components/CategorySection.tsx` (ou componente equivalente de listagem de produtos)
