# Feature Specification: Produto Dinâmico

**Feature Branch**: `009-produto-dinamico`

**Created**: 2026-06-22

**Status**: Draft

**Input**: User description: "Adiciona produto dinâmico com suporte a subcategorias nos modos gratuito, pago e dinâmico, com limites de seleção e precificação por item."

## User Scenarios & Testing

### User Story 1 — Administrador cria produto dinâmico (Priority: P1)

O administrador acessa o painel, clica em "Adicionar Produto" e seleciona a opção "Produto Dinâmico". Informa nome, categoria, valor opcional e descrição. Adiciona subcategorias (ex.: "Sabores", "Itens Adicionais") e, dentro delas, insere itens com nome e valor. Em cada subcategoria, define o modo de precificação (Gratuito, Pago ou Dinâmico) e o limite de seleção.

**Por que esta prioridade**: Sem a configuração pelo admin, o produto não existe para o cliente.

**Teste independente**: Criar um produto dinâmico completo com 2 subcategorias (uma gratuita com 3 itens, uma paga com 2 itens) e verificar se todos os dados persistem corretamente.

**Cenários de aceitação**:

1. **Dado** que o admin está no painel de produtos, **Quando** clica em "Produto Dinâmico" e preenche nome, categoria e ao menos uma subcategoria com itens, **Então** o produto é salvo e exibido na lista de produtos
2. **Dado** que o admin está configurando uma subcategoria, **Quando** define o modo como "Gratuito" e o limite de seleção como 4, **Então** o sistema armazena o modo e o limite corretamente
3. **Dado** que o admin está adicionando itens a uma subcategoria, **Quando** informa valor 0 ou deixa o campo vazio, **Então** o item é marcado como gratuito
4. **Dado** que o admin não informa valor base para o produto, **Então** o valor base é considerado R$ 0,00

---

### User Story 2 — Cliente seleciona produto dinâmico com subcategorias gratuitas (Priority: P1)

O cliente acessa o cardápio, encontra o produto dinâmico e clica para visualizar. Um modal é exibido com as subcategorias e seus itens. O cliente seleciona itens dentro do limite definido. Ao atingir o limite, os itens restantes são desabilitados.

**Por que esta prioridade**: O fluxo principal do cliente (seleção e pedido) depende deste comportamento.

**Teste independente**: Abrir um produto dinâmico com subcategoria gratuita com limite 2 em 5 itens; selecionar 2 itens e confirmar que os demais ficam indisponíveis.

**Cenários de aceitação**:

1. **Dado** um produto dinâmico com subcategoria gratuita e limite de 2 itens, **Quando** o cliente seleciona 2 itens, **Então** os demais itens da subcategoria ficam desabilitados e o cliente não pode selecionar mais
2. **Dado** que o cliente ainda não atingiu o limite, **Quando** desseleciona um item, **Então** pode selecionar outro no lugar
3. **Dado** que o cliente abre o modal do produto dinâmico, **Quando** os itens são exibidos, **Então** itens gratuitos não exibem valor ao lado

---

### User Story 3 — Cliente seleciona produto dinâmico com subcategorias pagas (Priority: P2)

O cliente acessa o modal do produto dinâmico com subcategorias no modo "Pago". Cada item exibe seu valor em R$. O cliente pode selecionar quantos itens quiser (até o limite). Não há aviso de cobrança — os valores são exibidos claramente.

**Por que esta prioridade**: Complementa o leque de opções de configuração, mas não é o caso mais comum.

**Teste independente**: Criar subcategoria paga com limite 3 e 4 itens; selecionar 3 itens e verificar que o valor total no carrinho inclui a soma dos itens.

**Cenários de aceitação**:

1. **Dado** um produto dinâmico com subcategoria paga, **Quando** o cliente visualiza os itens, **Então** cada item exibe seu valor em R$ ao lado do nome
2. **Dado** um produto dinâmico com subcategoria paga e limite 3, **Quando** o cliente seleciona 3 itens, **Então** ao atingir o limite os demais itens são desabilitados sem nenhum aviso extra
3. **Dado** que o cliente seleciona itens pagos, **Quando** finaliza a seleção, **Então** o valor total do produto no carrinho é a soma do valor base com o valor de todos os itens selecionados

---

### User Story 4 — Cliente seleciona produto dinâmico com subcategorias dinâmicas (Priority: P2)

O cliente acessa o modal com subcategoria no modo "Dinâmico". Todos os itens exibem seu valor. O cliente pode selecionar itens gratuitamente até o limite definido. Ao tentar selecionar um item além do limite, o sistema exibe um aviso informando que será cobrado pelo item. Se o cliente confirmar, o item é adicionado com cobrança.

**Por que esta prioridade**: É o modo mais complexo e que mais agrega valor de diferenciação ao produto.

**Teste independente**: Criar subcategoria dinâmica com limite 2 e 4 itens com valores; selecionar 2 gratuitamente, tentar o terceiro e ver aviso; confirmar e ver item cobrado no carrinho.

**Cenários de aceitação**:

1. **Dado** um produto dinâmico com subcategoria dinâmica e limite 2, **Quando** o cliente tenta selecionar um 3º item, **Então** o sistema exibe um aviso claro: "Você será cobrado por este item. Deseja continuar?"
2. **Dado** que o cliente vê o aviso de cobrança, **Quando** confirma a seleção, **Então** o item é adicionado e seu valor é somado ao total do produto no carrinho
3. **Dado** que o cliente vê o aviso de cobrança, **Quando** recusa, **Então** o item não é selecionado e o estado anterior é mantido
4. **Dado** um produto dinâmico com subcategoria dinâmica, **Quando** o cliente visualiza os itens, **Então** todos os itens exibem seu valor em R$ ao lado do nome, independentemente de estarem dentro ou fora do limite gratuito

---

### User Story 5 — Carrinho exibe produto dinâmico como grupo pai-filho (Priority: P1)

Após selecionar um produto dinâmico, o cliente visualiza o carrinho. O produto base aparece como item pai, e os itens selecionados de cada subcategoria aparecem como filhos, indentados abaixo do pai. O valor total do produto dinâmico reflete a soma do valor base com todos os itens selecionados (gratuitos e pagos).

**Por que esta prioridade**: A visualização correta no carrinho é essencial para que o cliente entenda o que está pedindo.

**Teste independente**: Adicionar um produto dinâmico com valor base R$ 5,00 + 2 itens pagos (R$ 2,00 cada) + 1 item gratuito e verificar carrinho exibe total R$ 9,00 com estrutura pai-filho.

**Cenários de aceitação**:

1. **Dado** que o cliente adicionou um produto dinâmico com itens selecionados, **Quando** visualiza o carrinho, **Então** o produto é exibido como item pai com os itens selecionados listados como filhos indentados
2. **Dado** um produto dinâmico com valor base R$ 10,00 + 2 itens pagos (R$ 3,00 cada) + 1 item gratuito, **Quando** o total é calculado, **Então** o valor exibido é R$ 16,00
3. **Dado** que o cliente remove o produto dinâmico do carrinho, **Quando** confirma a remoção, **Então** todos os itens filhos são removidos junto com o pai

---

### Edge Cases

- O que acontece quando um produto dinâmico não possui nenhuma subcategoria? O modal deve exibir uma mensagem informando que não há itens disponíveis.
- O que acontece quando o valor de um item em modo dinâmico é R$ 0,00? O item deve ser tratado como gratuito mesmo no modo dinâmico.
- O que acontece quando o limite de seleção de uma subcategoria é maior que o número de itens disponíveis? O limite efetivo deve ser o número de itens disponíveis.
- O que acontece quando o cliente tenta finalizar sem selecionar nenhum item em uma subcategoria obrigatória? O sistema deve permitir, a menos que a subcategoria seja configurada como obrigatória (a definir).
- O que acontece se o admin altera o modo de precificação ou limite após o produto já estar em uso? A alteração afeta novas seleções; carrinhos já em andamento mantêm as regras vigentes no momento da adição.

## Requirements

### Functional Requirements

- **FR-001**: O administrador deve poder criar um produto do tipo "dinâmico" com nome, categoria, valor base (opcional) e descrição (opcional)
- **FR-002**: O administrador deve poder adicionar subcategorias a um produto dinâmico, cada uma com: título, modo de precificação (Gratuito, Pago ou Dinâmico) e limite máximo de seleção
- **FR-003**: O administrador deve poder adicionar itens dentro de cada subcategoria, com nome e valor em R$ (0 ou vazio = gratuito)
- **FR-004**: O administrador deve poder editar e remover subcategorias e itens existentes
- **FR-005**: No modo Gratuito, o sistema deve impedir que o cliente ultrapasse o limite definido; ao atingi-lo, os controles de quantidade devem desabilitar incremento
- **FR-006**: No modo Dinâmico, o sistema deve permitir seleção gratuita até o limite; ao tentar incrementar além, deve exibir aviso de cobrança e só adicionar mediante confirmação
- **FR-007**: No modo Pago, todos os itens selecionados são cobrados individualmente sem aviso adicional, respeitando o limite
- **FR-008**: O sistema deve exibir o valor em R$ ao lado de cada item nas subcategorias Pago e Dinâmico; no modo Gratuito, não exibir valor
- **FR-009**: O carrinho deve exibir o produto dinâmico como item pai e os itens selecionados como filhos indentados, agrupados por subcategoria
- **FR-010**: O valor total do produto dinâmico no carrinho deve ser a soma do valor base com o valor de todos os itens selecionados (gratuitos = R$ 0,00)
- **FR-011**: Ao remover o produto dinâmico do carrinho, todos os itens filhos devem ser removidos junto
- **FR-012**: O modal de seleção do produto dinâmico deve ser consistente com o padrão visual dos demais produtos existentes
- **FR-013**: Caso o limite de seleção de uma subcategoria seja maior que a quantidade de itens, o limite efetivo deve ser o número de itens disponíveis
- **FR-014**: O formulário de criação/edição de produto deve unificar os tipos em um seletor de 3 opções: "Simples" (preço único), "Com Variações" (múltiplos tamanhos) e "Dinâmico" (subcategorias e itens selecionáveis)
- **FR-015**: Cada item em uma subcategoria deve ter um seletor de quantidade (+/–) permitindo múltiplas seleções do mesmo item; o limite da subcategoria conta a soma total das quantidades
- **FR-016**: Na lista do cardápio, produtos dinâmicos devem exibir "A partir de R$ X" calculado como valor base + soma dos itens gratuitos; se não houver itens pagos, exibir apenas o valor base como preço único
- **FR-017**: Limite de seleção 0 em uma subcategoria significa subcategoria bloqueada — o cliente visualiza os itens mas não pode selecionar nenhum
- **FR-018**: O admin deve poder reordenar subcategorias e itens com controles de mover para cima/abaixo; a ordem de exibição no modal do cliente segue a sequência definida pelo admin

### Key Entities

- **Produto Dinâmico**: Produto que permite configuração de subcategorias e itens selecionáveis pelo cliente. Possui nome, categoria, valor base (opcional) e descrição (opcional). Diferencia-se do produto simples por sua estrutura aninhada.
- **Subcategoria**: Agrupamento de itens dentro de um produto dinâmico. Possui título, modo de precificação (Gratuito / Pago / Dinâmico) e limite máximo de seleção.
- **Item de Subcategoria**: Opção selecionável dentro de uma subcategoria. Possui nome e valor em R$ (0 ou vazio indica gratuito). Pertence a uma única subcategoria.
- **Seleção do Cliente**: Registro dos itens escolhidos pelo cliente para um produto dinâmico no carrinho. Mantém referência ao produto pai, à subcategoria e ao item selecionado, além da quantidade, do valor praticado no momento da seleção e do modo de precificação vigente.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Administrador consegue criar um produto dinâmico completo (com subcategorias e itens) em menos de 3 minutos na primeira tentativa
- **SC-002**: Cliente consegue selecionar itens em um produto dinâmico e visualizar o resultado no carrinho com estrutura pai-filho em até 4 interações (abrir modal, selecionar itens, confirmar, ver carrinho)
- **SC-003**: O cálculo do valor total (base + itens) está correto em 100% dos casos testados, incluindo combinações dos três modos de precificação
- **SC-004**: O aviso de cobrança no modo Dinâmico é exibido em 100% das tentativas de seleção além do limite gratuito
- **SC-005**: A interface de seleção (modal) segue o mesmo padrão visual dos produtos existentes, sem quebras de layout em viewport móvel (360px–428px)

## Clarifications

### Session 2026-06-22

- Q1: Como o admin cria um produto dinâmico? → Opção A: Terceiro tipo no formulário existente. O checkbox "tem variações" se torna um seletor de 3 opções (Simples / Com Variações / Dinâmico). Ao selecionar "Dinâmico", o formulário exibe os campos de subcategoria e itens.
- Q2: O cliente pode selecionar o mesmo item mais de uma vez? → Opção B: Seletor de quantidade (+/–) em cada item, permitindo múltiplas seleções. O limite da subcategoria conta o total de itens selecionados (incluindo múltiplas do mesmo item).
- Q3: O que exibir como preço na lista do cardápio? → Opção A modificada: exibir "A partir de R$ X" calculado como valor base + soma dos itens gratuitos obrigatórios. Se o produto dinâmico não tiver nenhum item pago, exibir apenas o valor base como preço único.
- Q4: Comportamento com limite = 0? → Opção A: limite 0 significa subcategoria bloqueada — o cliente visualiza os itens mas não pode selecionar nenhum.
- Q5: Ordenação de subcategorias e itens? → Opção B: ordem segue a sequência de criação; admin pode reordenar com controles de mover para cima/baixo.

## Assumptions

- Os produtos dinâmicos compartilham as mesmas categorias dos produtos simples existentes
- Um produto dinâmico sem valor base definido tem valor base R$ 0,00
- Itens com valor R$ 0,00 ou vazio são considerados gratuitos em qualquer modo de precificação
- A alteração de configuração de um produto dinâmico (subcategorias, itens, limites) não afeta carrinhos já em andamento — apenas novas seleções
- O modal de seleção do produto dinâmico segue o mesmo padrão visual dos modais de produto existentes (mesmo estilo, mesma experiência de abertura/fechamento)
- O limite de seleção é o mesmo para todos os clientes, definido pelo admin por subcategoria
- Não há subcategorias obrigatórias na v1 — o cliente pode finalizar sem selecionar nenhum item
