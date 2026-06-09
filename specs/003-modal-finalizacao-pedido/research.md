# Research: Modal de Finalização de Pedido

**Feature**: 003-modal-finalizacao-pedido
**Date**: 2026-06-08

## Decisions

### Estratégia de Modal
- **Overlay com scroll interno**: `position: fixed` com `overflow-y: auto` no conteúdo. Overlay escurecido com `backdrop-blur` para foco no modal.
- **Full-screen mobile**: `inset-0` com `max-w-none` em mobile; `max-w-lg` e `mx-auto` em desktop com `rounded-2xl`.
- **Transição**: `transition-all duration-300 ease-out` para abertura/fechamento suave.

### Formulário e Validação
- **Validação em tempo real**: `onBlur` para validação de campos; `onChange` para limpar erros.
- **Biblioteca de validação**: Não usar biblioteca externa (Formik/Yup) para manter leveza. Validação manual com funções puras.
- **Estado do formulário**: Controlado via React `useState` no hook `useOrderForm`.
- **Botão desabilitado**: `disabled` até todos os campos obrigatórios estarem válidos (computado via `useMemo`).

### WhatsApp Integration
- **Link wa.me**: `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`
- **Sanitização**: `encodeURIComponent` para garantir que quebras de linha (`\n`) e caracteres especiais sejam codificados corretamente.
- **Número de destino**: Configurável em `src/constants/config.ts` como `WHATSAPP_NUMBER` (padrão: `5568999739841`).

### Formatação de Telefone
- **Máscara**: Input de contato com máscara `68 9XXXX-XXXX` (padrão Acre: DDD 68).
- **Validação**: Mínimo 10 dígitos numéricos (ignorando espaços e traço).

## Rationale

- **Validação manual**: Evita adicionar dependências pesadas para um formulário relativamente simples (5-8 campos). Funções puras de validação são mais fáceis de testar e manter.
- **Scroll interno no modal**: Evita que o modal ultrapasse a viewport em mobile quando todos os campos são exibidos. O header do modal permanece fixo.
- **encodeURIComponent**: Padrão web para codificação de URLs; garante compatibilidade com todos os caracteres da mensagem.

## Alternatives Considered

- **Biblioteca de formulário (Formik/Yup)**: Rejeitado para manter bundle pequeno e evitar complexidade desnecessária.
- **Modal como rota separada**: Rejeitado para manter o fluxo linear sem interrupção de navegação (voltar no browser não fecha o modal de forma intuitiva).
- **API de WhatsApp Business**: Rejeitado por ser overkill; `wa.me` é suficiente para o escopo atual.
