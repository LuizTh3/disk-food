<!--
SYNC IMPACT REPORT
- Version change: 0.0.0 → 1.0.0
- Modified principles: Nenhum (primeira adoção real)
- Added principles:
  1. I. Mobile-First e Fluxo Linear
  2. II. Separação de Interfaces
  3. III. Acessibilidade e Segurança (NON-NEGOTIABLE)
  4. IV. Idioma e Padrões de Código
  5. V. Arquitetura de Dados Preparatória
- Added sections:
  - Restrições e Escopo
  - Processo de Desenvolvimento e Revisão
  - Governança
- Removed sections: Nenhuma
- Templates requiring updates:
  - .specify/templates/plan-template.md — ✅ já é genérico, não necessita alteração
  - .specify/templates/spec-template.md — ✅ já é genérico, não necessita alteração
  - .specify/templates/tasks-template.md — ✅ já é genérico, não necessita alteração
- Follow-up TODOs: Nenhum placeholder foi adiado intencionalmente.
-->

# DiskFood Constitution

## Core Principles

### I. Mobile-First e Fluxo Linear
A interface do sistema é projetada primariamente para dispositivos móveis. A adaptação para desktop deve ser feita via centralização de conteúdo. O fluxo do cliente deve ser linear e sem fricção: navegar → selecionar → carrinho → modalidade → WhatsApp. Não são permitidas interrupções obrigatórias ou redirecionamentos fora desse fluxo principal sem justificativa documentada.

**Racional**: O público-alvo principal do cardápio digital acessa via smartphones. A fricção no fluxo de pedido reduz conversão.

### II. Separação de Interfaces
O painel administrativo e a interface pública do cardápio devem ser totalmente separados em rotas, layouts e, preferencialmente, módulos de código distintos. O administrador não deve acessar funcionalidades de cliente e vice-versa.

**Racional**: Segurança por isolamento de contextos; evita poluição visual e lógica entre os dois perfis de usuário.

### III. Acessibilidade e Segurança (NON-NEGOTIABLE)
Todos os elementos `<img>` devem possuir atributo `alt` (descritivo ou vazio para decorativas). Campos obrigatórios devem ter `aria-required="true"`. Mensagens de erro devem usar `role="alert"` e estar associadas ao campo via `aria-describedby`. O contraste mínimo entre texto e fundo deve obedecer WCAG 2.1 AA (4.5:1). Mensagens de erro não podem ser exclusivamente por cor; devem usar ícone e/ou texto.

Em segurança: nunca marcar conteúdo como seguro sem sanitização (escape ou biblioteca equivalente). Uploads de imagens devem ter tipo e tamanho validados, e nomes de arquivo gerados com UUID ou slug seguro para evitar path traversal.

**Racional**: Acessibilidade é obrigação legal e ética. XSS e path traversal são vetores comuns e críticos em aplicações web.

### IV. Idioma e Padrões de Código
Todo código, comentários, docstrings e documentação que necessitem de análise devem ser escritos em Português Brasileiro. Imports devem ser explícitos — o uso de imports com asterisco (`*`) é proibido. O projeto mantém identidade em português.

**Racional**: Uniformidade linguística facilita manutenção por equipes brasileiras e mantém a identidade do produto.

### V. Arquitetura de Dados Preparatória
De início, os dados serão mockados para testes. Todavia, a estrutura de código deve estar preparada para integração com Firebase Firestore (banco de dados), Firebase Authentication (autenticação de administrador e verificação de número de cliente) e Cloudinary (armazenamento de imagens), sem necessidade de reescrita arquitetural no momento da migração.

**Racional**: Evita retrabalho massivo quando a fase de mock for substituída por serviços reais.

## Restrições e Escopo

### O que o sistema faz
- Exibe o cardápio do estabelecimento organizado por categorias.
- Permite ao cliente montar um pedido através de um carrinho.
- Coleta a escolha de modalidade (entrega ou retirada).
- Gera e envia uma mensagem formatada via WhatsApp ao finalizar o pedido.
- Oferece um painel administrativo com CRUD completo para gestão do cardápio.
- Possui sistema de cadastro opcional através da confirmação do número de telefone.

### O que o sistema não faz
- NÃO processa pagamentos.
- NÃO integra com sistemas de delivery de terceiros (iFood, Rappi etc.).

### Público-alvo
1. **Cliente final**: acessa o cardápio, monta e envia o pedido via WhatsApp.
2. **Administrador**: gerencia o cardápio através do painel admin.

## Processo de Desenvolvimento e Revisão

### Revisão de Pull Request
Todo Pull Request deve ser revisado por pelo menos 1 desenvolvedor antes do merge.

### Checklist obrigatório de PR (em pt-BR)
Antes de concluir um PR, o autor deve garantir:
- [ ] Não há dados sensíveis hardcoded (senhas, tokens, IPs internos).
- [ ] Não há imports com asterisco (`*`).
- [ ] Não há `print()` ou `pdb` (ou equivalentes) deixados no código.
- [ ] Docstrings adicionadas/atualizadas.
- [ ] Testes passam.

### Padrões arquiteturais
- Mobile-first como diretriz de layout.
- Fluxo linear sem fricção para o cliente.
- Separação clara entre painel admin e interface pública.

## Governança

- Esta Constituição supera todas as outras práticas do projeto. Em caso de conflito, a Constituição prevalece.
- Alterações neste documento exigem documentação da mudança, aprovação implícita pelo mantenedor do projeto e, se aplicável, plano de migração para código existente.
- O versionamento desta Constituição segue SemVer: MAJOR para alterações incompatíveis de governança ou remoção/redefinição de princípios; MINOR para adição ou expansão material de princípios/seções; PATCH para correções, esclarecimentas e refinamentos não semânticos.
- Todos os PRs e revisões devem verificar conformidade com os princípios ativos. Complexidade deve ser justificada.
- A data de ratificação original desta Constituição é `2026-06-08`. A próxima revisão de conformidade deve ser feita sempre que um princípio for alterado ou quando uma nova versão MINOR/MAJOR for publicada.

**Version**: 1.0.0 | **Ratified**: 2026-06-08 | **Last Amended**: 2026-06-08
