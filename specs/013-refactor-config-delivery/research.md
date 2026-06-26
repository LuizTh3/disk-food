# Research: Refatoração de Configurações e Fluxo de Pedidos Delivery

**Date**: 2026-06-25

## Unknowns Resolvido

Não há NEEDS CLARIFICATION significativos no Technical Context. O projeto utiliza uma stack madura e bem definida.

## Decisões Técnicas

### Gerenciamento de Estado do Fluxo de Pedidos

- **Decision**: O estado do fluxo de pedidos delivery será gerenciado no Zustand store existente (`src/store/`).
- **Rationale**: O projeto já utiliza Zustand para gerenciamento de estado global. Adicionar um novo slice para o fluxo de pedidos delivery mantém consistência arquitetural.
- **Alternatives considered**: React Context API (rejeitado porque o projeto já usa Zustand e Context adicionaria complexidade desnecessária).

### Migração de Pedidos Existentes

- **Decision**: Mapeamento de estados antigos para novos será feito via função utilitária no momento da leitura dos dados (adapter pattern).
- **Rationale**: Não requer migração de dados no Firestore; os estados antigos são mapeados na camada de dados.
- **Alternatives considered**: Script de migração one-time no Firestore (rejeitado por adicionar risco operacional desnecessário para um estabelecimento único).

### Redefinição de Senha

- **Decision**: Usar Firebase Auth `updatePassword` após reautenticação com `EmailAuthProvider.credential`.
- **Rationale**: É o método nativo e seguro do Firebase para redefinição de senha quando o usuário já está logado.
- **Alternatives considered**: `sendPasswordResetEmail` (rejeitado porque o requisito é redefinir diretamente na tela de configurações, não via e-mail).

### Coleta de Imagens no Histórico

- **Decision**: As imagens serão coletadas no momento da renderização do histórico, buscando a URL da imagem do produto no catálogo pelo ID do item.
- **Rationale**: O pedido atualmente armazena apenas o ID do produto; a imagem é uma propriedade do produto no catálogo. Evita duplicação de dados no pedido.
- **Alternatives considered**: Snapshot da imagem no momento do pedido (rejeitado porque aumentaria o tamanho do documento de pedido desnecessariamente).

### Modal de Produto - Tamanho da Imagem

- **Decision**: Aumentar a proporção da imagem no modal via classes Tailwind (ex: `w-full h-64 object-cover` ou maior, dependendo do breakpoint).
- **Rationale**: Tailwind é o sistema de estilos atual do projeto. Ajustar classes utilitárias é a abordagem mais simples e consistente.
- **Alternatives considered**: Componente de zoom/lightbox (rejeitado por adicionar complexidade além do escopo definido).

### Roteamento

- **Decision**: `/admin` será mantida como rota separada exibindo mensagem de manutenção. `/configuracoes` será uma nova rota. O redirecionamento de `/admin` antigo para `/configuracoes` não será implementado (evita confusão com o futuro dashboard).
- **Rationale**: Separa claramente a página de manutenção da funcionalidade de configurações.
- **Alternatives considered**: Redirecionar `/admin` → `/configuracoes` (rejeitado porque `/admin` será um dashboard futuro).
