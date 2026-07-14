# Research: Impressão Térmica de Pedidos

**Feature**: Impressão Térmica de Pedidos  
**Date**: 2026-07-14

## Unknowns Resolved

### 1. Como renderizar um layout de impressão térmica em uma aplicação React?

**Decision**: Usar `window.print()` com uma folha de estilos dedicada (`@media print`) aplicada a um componente React inserido no DOM.

**Rationale**:
- É a abordagem nativa do navegador, não requer bibliotecas extras nem plugins de terceiros.
- Permite formatar o conteúdo para 80mm usando `@page { size: 80mm auto; margin: 0; }` e `width: 80mm` no container.
- O React pode montar o componente de impressão de forma condicional (renderizado no DOM apenas durante a impressão) ou mantê-lo oculto na tela e visível apenas no `@media print`.
- A caixa de diálogo nativa do navegador dá ao usuário a escolha da impressora térmica configurada.

**Alternatives considered**:
- **react-to-print**: biblioteca popular, mas adiciona dependência externa desnecessária para um fluxo simples.
- **@react-pdf/renderer**: já está no projeto, mas gera PDF; para impressora térmica a saída direta via CSS print é mais simples e evita etapas extras de geração/download.
- **Etiqueta/EscPOS raw**: requer acesso a hardware via drivers específicos; foge do requisito de "funcionar no navegador padrão sem instalação".

### 2. Qual largura CSS corresponde a uma bobina térmica de 80mm?

**Decision**: Definir o container de impressão com `width: 80mm` e `@page { size: 80mm auto; margin: 0; }`.

**Rationale**:
- 80mm é a largura física do papel; no CSS a unidade `mm` é suportada por `@page` e por propriedades de largura.
- Impressoras térmicas comuns (203dpi) interpretam o conteúdo CSS com base nas configurações do driver; fixar `80mm` no `@page` ajuda o navegador a enviar a página no tamanho correto.
- Padding/margens internas devem ser mínimas para maximizar o espaço útil (~72mm de conteúdo líquido).

**Alternatives considered**:
- Usar `width: 302px` (96dpi). Rejeitado porque depende de DPI do dispositivo e pode variar entre navegadores/impressoras.
- Usar `width: 100%` com `@page size: auto`. Rejeitado porque não força a largura de 80mm e pode estourar a bobina.

### 3. Como garantir legibilidade com "fonte grande e negrita"?

**Decision**: Aplicar `font-weight: bold` em todos os dados principais e `font-size: 14pt` (ou equivalente em `rem`/`px`) no corpo do comprovante, com destaque maior para total e identificação do pedido.

**Rationale**:
- 14pt é o mínimo acordado na clarificação e é suficiente para leitura rápida em cozinha/caixa.
- Fontes sans-serif (padrão do sistema ou `font-family: sans-serif`) têm melhor legibilidade em papel térmico de baixa resolução.
- Negrito garante contraste mesmo em impressoras com baixa densidade de toner/transferência.

**Alternatives considered**:
- Fonte monoespaçada (Courier). Rejeitada: menos legível para usuários finais, embora ajude em alinhamento de colunas.
- Usar `18pt` para todos os textos. Rejeitado: ocuparia muito papel e dificultaria pedidos com muitos itens.

### 4. Como evitar que conteúdo extrapole a largura da bobina?

**Decision**: Usar `word-wrap: break-word`, `overflow-wrap: break-word` e evitar tabelas com colunas fixas largas. Nomes longos de itens e observações devem quebrar linha automaticamente.

**Rationale**:
- Observações e nomes de produtos podem ser longos; a quebra automática evita truncamento.
- Valores numéricos (quantidade, preço) devem ficar em linha com o nome ou logo abaixo, sem depender de alinhamento complexo de colunas.

### 5. Como manter a experiência de cancelamento sem perder contexto?

**Decision**: A impressão é iniciada via `window.print()` síncrono; ao cancelar na caixa de diálogo do navegador, o foco retorna automaticamente à página sem recarregar, mantendo o modal aberto.

**Rationale**:
- `window.print()` bloqueia a UI até o usuário confirmar ou cancelar; ao fechar, o modal permanece no estado anterior.
- Não é necessário gerenciar estado extra de "cancelado"; basta não realizar nenhuma ação após a chamada.
