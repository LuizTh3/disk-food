# Quickstart: Admin Toggle Recursos

> Guia de validação rápida para verificar as 3 implementações.

---

## Pré-requisitos

- Projeto rodando: `npm run dev`
- Navegador com duas abas: uma em `/admin` (logado), outra em `/` (cliente)
- Arquivo `public/songs/pedido.mp3` presente (já existe)

---

## Implementação 1: Toggle ativo/inativo em subcategorias e itens

### Cenário A — Inativar subcategoria inteira

1. Admin acessa painel de produtos dinâmicos
2. Localiza uma subcategoria com toggle ativo
3. Clica para inativar a subcategoria
4. **Esperado**: Todos os itens da subcategoria aparecem como inativos
5. **Esperado**: Na aba do cliente, os itens não aparecem mais no cardápio

### Cenário B — Reativar subcategoria

1. Admin reativa a subcategoria do cenário A
2. **Esperado**: Os itens que estavam inativos apenas por herança voltam ao ativo
3. **Esperado**: Itens que foram inativados individualmente permanecem inativos

### Cenário C — Inativar item individual

1. Admin inativa um item específico (subcategoria permanece ativa)
2. **Esperado**: Apenas aquele item fica inativo
3. **Esperado**: Os demais itens da subcategoria continuam visíveis

### Cenário D — Item inativado no carrinho do cliente

1. Cliente adiciona um item ao carrinho
2. Admin inativa esse item
3. **Esperado**: Item é removido do carrinho do cliente
4. **Esperado**: Cliente vê notificação "Item indisponível"

---

## Implementação 2: Notificação sonora

### Cenário A — Ativar som e receber pedido

1. Admin acessa `/admin/configuracoes`
2. Ativa o toggle "Notificação sonora"
3. Na aba do admin de pedidos, realizar um pedido como cliente
4. **Esperado**: Som de `pedido.mp3` toca na aba do admin em até 3 segundos

### Cenário B — Som desativado

1. Admin desativa o toggle "Notificação sonora"
2. Realizar um novo pedido como cliente
3. **Esperado**: Nenhum som é reproduzido

### Cenário C — Múltiplas abas

1. Admin abre duas abas do painel de pedidos
2. Ativar som e realizar um pedido
3. **Esperado**: Som toca em apenas uma das abas

### Cenário D — Persistência

1. Admin ativa som e recarrega a página
2. **Esperado**: Toggle permanece ativo (preferência salva no servidor)

---

## Implementação 3: Aberto/Fechado

### Cenário A — Alternar para Fechado

1. Admin acessa `/admin/configuracoes`
2. Alterna toggle para "Fechado"
3. Na aba do cliente, recarregar a página
4. **Esperado**: Header exibe "Fechado" em vermelho com ícone
5. **Esperado**: Botão de finalizar pedido está desabilitado

### Cenário B — Cliente não consegue finalizar

1. Com estabelecimento "Fechado", cliente monta um carrinho
2. Cliente tenta finalizar o pedido
3. **Esperado**: Sistema impede o envio (botão desabilitado ou validação bloqueia)

### Cenário C — Alternar para Aberto

1. Admin alterna para "Aberto"
2. Na aba do cliente
3. **Esperado**: Header exibe "Aberto" em verde
4. **Esperado**: Cliente consegue finalizar pedidos normalmente

### Cenário D — Acessibilidade

1. Verificar que o indicador Aberto/Fechado tem **texto + ícone**, não apenas cor
2. **Esperado**: Indicador é legível mesmo em escala de cinza

---

## Comandos de teste

```bash
# Rodar testes existentes
npm run test

# Rodar linter
npm run lint

# Build de produção
npm run build
```

## Artefatos de referência

- [Data Model](../data-model.md) — tipos e campos
- [Contracts - EstabelecimentoService](../contracts/estabelecimento-service.md)
- [Contracts - DynamicProductService](../contracts/dynamic-product-service.md)
- [Spec](../spec.md)
