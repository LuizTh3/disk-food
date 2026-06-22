# Guia de Validação Rápida: Usuário, Histórico de Pedidos e Perfil de Produtos

## Pré-requisitos

- Projeto clonado e `npm install` executado
- Variáveis de ambiente `.env` configuradas (Firebase API keys)
- Firebase Firestore habilitado

## Cenários de Validação

### Cenário 1: Cadastro via Modal Inicial

**Objetivo**: Verificar se o modal aparece para usuários não logados e o fluxo de cadastro funciona.

**Passos**:
1. Limpar localStorage (`localStorage.clear()`) e recarregar a página
2. **Esperado**: Modal de cadastro aparece automaticamente sobre a tela inicial
3. Preencher nome "Teste Usuario" e telefone válido (ex: seu número real para teste)
4. Clicar "Continuar"
5. **Esperado**: Modal fecha, usuário está logado; nome aparece no menu lateral (se aplicável)

### Cenário 2: Cadastro pelo Formulário do Carrinho

**Objetivo**: Verificar se o usuário pode ser criado ao finalizar pedido sem ter passado pelo modal.

**Passos**:
1. Limpar localStorage e recarregar
2. Fechar o modal de cadastro (se houver botão de fechar)
3. Adicionar itens ao carrinho e abrir o carrinho
4. Preencher formulário de delivery com nome e telefone
5. Finalizar pedido
6. **Esperado**: Perfil é criado automaticamente; ao recarregar a página, o modal não aparece (usuário logado)

### Cenário 3: Preenchimento Automático

**Objetivo**: Verificar se dados são preenchidos automaticamente em pedidos subsequentes.

**Passos**:
1. Realizar um pedido completo (delivery) com endereço preenchido
2. Iniciar novo pedido, selecionar "Delivery"
3. **Esperado**: Campos nome, telefone e endereço já estão preenchidos com os dados anteriores
4. Iniciar novo pedido, selecionar "Retirada"
5. **Esperado**: Apenas nome e telefone preenchidos; endereço não aparece
6. Alterar o endereço e finalizar o pedido
7. Iniciar novo pedido delivery
8. **Esperado**: Novo endereço aparece preenchido

### Cenário 4: Histórico de Pedidos

**Objetivo**: Verificar listagem, paginação e último pedido.

**Passos**:
1. Realizar 6+ pedidos com o mesmo usuário logado
2. Abrir menu lateral e clicar em "Pedidos"
3. **Esperado**: Tela mostra o último pedido em destaque com status
4. **Esperado**: Abaixo, lista com 5 pedidos anteriores (histórico paginado)
5. Clicar "Próxima" na paginação
6. **Esperado**: Mostra o 6º pedido (ou restante)
7. Clicar "Anterior"
8. **Esperado**: Volta para a primeira página

### Cenário 5: Detalhes do Pedido

**Objetivo**: Verificar tela de detalhes e repetição de pedido.

**Passos**:
1. Na tela de Pedidos, clicar em um pedido do histórico
2. **Esperado**: Tela de detalhes abre com:
   - Lista de itens (foto, título, valor)
   - Resumo (subtotal, taxa, total)
   - Forma de pagamento
   - Endereço (se delivery)
3. Adicionar um item diferente ao carrinho (volte ao cardápio)
4. Voltar aos detalhes do pedido e clicar "Adicionar ao carrinho"
5. **Esperado**: Itens do pedido anterior são somados aos existentes; quantidades duplicadas são incrementadas
6. Verificar carrinho: deve conter o item do passo 3 + itens do pedido repetido

### Cenário 6: Estado Vazio

**Objetivo**: Verificar tela amigável quando não há pedidos.

**Passos**:
1. Criar novo usuário (limpar localStorage)
2. Fazer login via modal
3. Acessar "Pedidos"
4. **Esperado**: Mensagem amigável "Você ainda não fez nenhum pedido" com botão "Ver cardápio"
5. Clicar "Ver cardápio"
6. **Esperado**: Redireciona para a tela inicial

### Cenário 7: Acesso Não Logado

**Objetivo**: Verificar proteção da rota /pedidos.

**Passos**:
1. Limpar localStorage e recarregar
2. Abrir menu lateral e clicar em "Pedidos"
3. **Esperado**: Modal de login aparece solicitando nome e celular
4. Fechar modal
5. Tentar acessar diretamente `/pedidos` via URL
6. **Esperado**: Redireciona para home ou exibe modal de login

### Cenário 8: Cross-Device

**Objetivo**: Verificar sincronização via número de celular.

**Passos**:
1. Em um navegador (Device A), fazer login com telefone X
2. Realizar um pedido
3. Em outro navegador/incognito (Device B), acessar o site
4. Fazer login com o mesmo telefone X
5. Acessar "Pedidos"
6. **Esperado**: O pedido realizado no Device A aparece no histórico do Device B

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

- O identificador do usuário é um hash SHA-256 do telefone informado. O mesmo telefone sempre recupera o mesmo perfil e histórico, em qualquer dispositivo.
- Os pedidos são enviados via WhatsApp conforme fluxo existente; a persistência no Firestore ocorre em paralelo ao envio da mensagem.
