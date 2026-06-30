# Research: Admin Toggle Recursos

> Consolidado dos achados da exploração do código para o plano de implementação.

---

## 1. Onde persistir Aberto/Fechado e SomAtivo

**Decisão**: Adicionar campos `aberto: boolean` e `somAtivo: boolean` ao documento `estabelecimento/config` no Firestore.

**Alternativas consideradas**:
- Criar um documento `config/toggles` separado → rejeitado: o documento `estabelecimento/config` é o singleton natural para configurações do estabelecimento. Não há ganho em separar.
- Zustand store local sem Firestore → rejeitado: a preferência de som precisa persistir entre sessões (clarificação), e o Aberto/Fechado deve ser visto por todos os clientes.

**Racional**: O serviço `estabelecimentoService` já lida com o documento singleton. Adicionar dois campos booleanos é a menor mudança possível e mantém consistência com o padrão existente. O hook `usePublicData` já expõe o estabelecimento — basta incluir `aberto` na resposta.

---

## 2. Como armazenar `ativo` em Subcategoria e SubcategoriaItem

**Decisão**: Adicionar campo `ativo: boolean` opcional (default `true`) diretamente nas interfaces `Subcategoria` e `SubcategoriaItem` no Firestore (inline no documento `Produto`).

**Alternativas consideradas**:
- Coleção separada de subcategorias → rejeitado: quebraria o padrão inline existente e exigiria migração de dados.
- Tabela de visibilidade separada → rejeitado: complexidade desnecessária.

**Racional**: Subcategorias já são armazenadas inline no documento `Produto` como array. Adicionar `ativo` a cada subcategoria e item segue o mesmo padrão sem reestruturação. Para dados mockados, adicionar o campo no `mock.ts`.

---

## 3. Mecanismo de notificação sonora

**Decisão**: Reutilizar o mecanismo existente em `useAdminPedidos.ts` (detecção via contagem de pedidos `aguardando` no `onSnapshot`), adicionando verificação do toggle `somAtivo` antes de reproduzir.

**Alternativas consideradas**:
- WebSocket dedicado → rejeitado: o `onSnapshot` do Firestore já provê atualizações em tempo real.
- Service Worker → rejeitado: o som só deve tocar com a tela do admin aberta (requisito).

**Racional**: O hook `useAdminPedidos.ts` já implementa exatamente a lógica de detectar novos pedidos e tocar o som. A única mudança é adicionar uma verificação `if (somAtivo)` antes de `new Audio().play()`. O estado `somAtivo` deve ser lido do Firestore (ou cache local) no hook.

---

## 4. Tratamento de múltiplas abas do admin

**Decisão**: Usar `BroadcastChannel API` para coordenar qual aba toca o som.

**Alternativas consideradas**:
- Cada aba tocar independentemente → rejeitado: clarificação determinou que apenas uma aba deve tocar.
- Armazenar timestamp no sessionStorage → rejeitado: menos confiável que BroadcastChannel.

**Racional**: `BroadcastChannel` permite que as abas do mesmo origem se comuniquem. Quando uma aba detecta o novo pedido e toca o som, ela envia uma mensagem "played:<pedidoId>" para as outras abas, que ignoram o evento. Se a aba que tocou fechar antes de enviar, outra aba assume.

---

## 5. Remoção de item inativado do carrinho

**Decisão**: No hook de escuta de produtos (`usePublicData`), ao detectar que um produto dinâmico teve subcategorias/itens inativados, disparar limpeza dos itens correspondentes no `cartStore`.

**Alternativas consideradas**:
- Verificar apenas no momento da finalização → rejeitado: clarificação determinou remoção imediata com notificação.
- Polling periódico → rejeitado: o `onSnapshot` já dá atualizações em tempo real.

**Racional**: O carrinho é persistido em Zustand (`cartStore`). A mesma subscription do Firestore que atualiza o cardápio pode disparar a verificação de itens inativados no carrinho. A notificação "Item indisponível" pode ser um toast simples.

---

## 6. Local do áudio pedido.mp3

**Decisão**: Manter em `public/songs/pedido.mp3` (já existente no repositório).

**Racional**: O arquivo já está no local correto. O código existente usa `new Audio('/songs/pedido.mp3')` — caminho mantido.

---

## 7. Visual do indicador Aberto/Fechado na página principal

**Decisão**: Badge inline no `Header.tsx`, entre o nome do estabelecimento e o botão de horário. "Aberto" em verde (`text-green-500`), "Fechado" em vermelho (`text-red-500`), acompanhado de ícone (check-circle / x-circle do lucide-react).

**Racional**: O Header é visível em toda a navegação do cliente. O badge não atrapalha o fluxo linear (apenas informa). O ícone + texto garantem acessibilidade (constitution III).

---

## 8. Bloqueio de pedido quando Fechado

**Decisão**: Validar `estabelecimento.aberto` no momento de "Enviar Pedido" (`handleEnviarPedido` em `HomePage.tsx`) e também desabilitar o botão do `FloatingCart` se fechado.

**Racional**: Dupla verificação: UX (botão desabilitado) + segurança (validação no envio). O cliente visualiza o cardápio mas o botão de finalizar não funciona.
