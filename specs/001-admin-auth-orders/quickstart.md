# Guia de Validação Rápida: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

## Pré-requisitos

- Projeto clonado e `npm install` executado
- Variáveis de ambiente `.env` configuradas (Firebase API keys)
- Firebase Authentication habilitado no console do Firebase
- Firebase Firestore habilitado
- Conta administrativa criada no console do Firebase (email/senha)
- Arquivo de som `public/songs/pedido.mp3` disponível
- Índice Firestore criado para `pedidos` ordenado por `createdAt` descendente

## Cenários de Validação

### Cenário 1: Login Administrativo

**Objetivo**: Verificar autenticação obrigatória e persistência de sessão.

**Passos**:
1. Acessar `/admin` estando deslogado
2. **Esperado**: Redirecionamento para `/admin/login`
3. Preencher email/senha válidos e clicar "Entrar"
4. **Esperado**: Redirecionamento para `/admin` (dashboard)
5. Recarregar a página (F5)
6. **Esperado**: Sessão restaurada automaticamente, sem pedir login novamente
7. Clicar em "Sair" (botão no sidebar)
8. **Esperado**: Sessão encerrada, redirecionamento para `/admin/login`
9. Tentar acessar `/admin/pedidos` diretamente pela URL estando deslogado
10. **Esperado**: Redirecionamento para `/admin/login`

### Cenário 2: Tema Escuro no Painel Admin

**Objetivo**: Verificar alternância de tema e persistência.

**Passos**:
1. Fazer login no painel admin
2. **Esperado**: Painel exibe no tema claro (padrão)
3. Clicar no botão de alternar tema (ícone de lua/sol)
4. **Esperado**: Interface muda para tema escuro em <500ms
5. Navegar para `/admin/categorias`
6. **Esperado**: Tema escuro permanece ativo
7. Fechar o navegador e reabrir `/admin`
8. **Esperado**: Tema escuro persistiu (após login, se necessário)
9. Verificar contraste em botões, inputs, tabela/lista e sidebar
10. **Esperado**: Todos os elementos legíveis com contraste adequado

### Cenário 3: Envio de Pedido pelo Cliente (Novo Fluxo)

**Objetivo**: Verificar que o cliente não é mais redirecionado para WhatsApp.

**Passos**:
1. Acessar tela inicial como cliente não logado
2. Adicionar itens ao carrinho
3. Abrir carrinho, preencher nome, telefone e endereço (delivery)
4. Clicar "Enviar pedido"
5. **Esperado**: Modal aparece: "Pedido enviado! Em instantes você receberá uma mensagem..."
6. **NÃO esperado**: Redirecionamento para WhatsApp
7. Clicar "Ver meus pedidos"
8. **Esperado**: Redirecionamento para `/pedidos` com novo pedido visível e status "Aguardando"
9. Verificar no console do Firebase Firestore
10. **Esperado**: Documento criado na coleção `pedidos` com status `aguardando` e `numeroPedido` preenchido

### Cenário 4: Gestão de Pedidos no Admin

**Objetivo**: Verificar recebimento, aceite e gestão de status.

**Passos**:
1. Como cliente, enviar um pedido de delivery (Cenário 3)
2. Como admin, acessar `/admin/pedidos` estando logado
3. **Esperado**: Pedido aparece na lista com status "Aguardando" e número sequencial (ex: #1)
4. **Esperado**: Som de alerta toca ao carregar a página (se houver pedidos aguardando)
5. Clicar "Expandir" no pedido
6. **Esperado**: Modal abre com todos os detalhes do pedido
7. Clicar "Receber pedido"
8. **Esperado**: Input de frete aparece (opcional)
9. Inserir frete de R$ 5,00 e confirmar
10. **Esperado**: Status muda para "Em preparo", total recalculado
11. Clicar "Cliente" no modal
12. **Esperado**: WhatsApp abre com mensagem pré-moldada confirmando recebimento (sem emojis)
13. Voltar ao admin, clicar "Enviar para entrega"
14. **Esperado**: Status muda para "Saiu para entrega", WhatsApp abre com mensagem de notificação
15. Clicar "Finalizar entrega"
16. **Esperado**: Status muda para "Entregue"

### Cenário 5: Cancelamento de Pedido

**Objetivo**: Verificar fluxo de cancelamento.

**Passos**:
1. Como cliente, enviar um pedido
2. Como admin, expandir o pedido na tela `/admin/pedidos`
3. Clicar "Cancelar pedido"
4. **Esperado**: Input de motivo aparece (opcional)
5. Digitar "Item indisponível" e confirmar
6. **Esperado**: Status muda para "Cancelado"
7. Como cliente, acessar `/pedidos`
8. **Esperado**: Pedido aparece com status "Cancelado" e motivo visível

### Cenário 6: Cross-Device e Tempo Real

**Objetivo**: Verificar sincronização de status entre admin e cliente.

**Passos**:
1. No Device A (cliente), enviar um pedido
2. No Device B (admin), visualizar `/admin/pedidos`
3. **Esperado**: Pedido aparece automaticamente em <3 segundos
4. No Device B, aceitar o pedido (definir frete)
5. No Device A, visualizar `/pedidos` (sem recarregar)
6. **Esperado**: Status muda de "Aguardando" para "Em preparo" em tempo real

### Cenário 7: Pedido com Retirada (Sem Frete)

**Objetivo**: Verificar que pedidos retirada não solicitam frete.

**Passos**:
1. Como cliente, enviar pedido com modalidade "Retirada"
2. Como admin, expandir o pedido
3. **Esperado**: Botão "Receber pedido" aceita diretamente (sem input de frete)
4. Confirmar
5. **Esperado**: Status muda diretamente para "Em preparo" (sem etapa de frete)
6. Clicar "Pronto para retirada"
7. **Esperado**: Status muda, WhatsApp abre com notificação

### Cenário 8: Contato com Cliente

**Objetivo**: Verificar mensagens pré-moldadas.

**Passos**:
1. Como admin, expandir um pedido em "Em preparo"
2. Clicar "Entrar em contato com o cliente"
3. **Esperado**: WhatsApp abre com mensagem: "Bom dia, [nome]! Estamos entrando em contato referente ao seu pedido #[numero]..."
4. **Esperado**: Texto editável antes de enviar
5. Verificar que a mensagem não contém emojis

## Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Executar testes
npm test

# Build de produção
npm run build
```

## Notas

- O documento `config/sequencialPedidos` deve ser criado manualmente no Firestore na primeira implantação
- O som de alerta pode ser bloqueado pelo navegador até a primeira interação do usuário; isso é comportamento esperado
- Para testar o reset semanal do contador, alterar manualmente o campo `semanaAtual` no documento `config/sequencialPedidos`
