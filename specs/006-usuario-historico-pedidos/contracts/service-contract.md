# Contrato de Serviços: Usuário e Pedidos

## `usuarioService.ts`

### `enviarOTP(telefone: string): Promise<ConfirmationResult>`

**Descrição**: Inicia o fluxo de verificação de telefone via Firebase Auth.

**Parâmetros**:
- `telefone`: string no formato E.164 (`+55689XXXXXXXX`)

**Retorno**: `ConfirmationResult` do Firebase Auth (contém `confirm` para verificar código)

**Erros**:
- `invalid-phone-number`: Telefone em formato inválido
- `too-many-requests`: Limite de requisições excedido
- `capcha-check-failed`: Falha na verificação do reCAPTCHA

**Side effects**: Renderiza widget reCAPTCHA invisível no DOM

---

### `confirmarOTP(confirmationResult: ConfirmationResult, codigo: string): Promise<FirebaseUser>`

**Descrição**: Verifica o código OTP e completa o login.

**Parâmetros**:
- `confirmationResult`: objeto retornado por `enviarOTP`
- `codigo`: string de 6 dígitos

**Retorno**: Objeto `User` do Firebase Auth

**Erros**:
- `invalid-verification-code`: Código incorreto
- `invalid-verification-id`: Sessão expirada

---

### `criarOuAtualizarPerfil(uid: string, dados: { nome: string; telefone: string; endereco?: Endereco }): Promise<void>`

**Descrição**: Cria ou atualiza o documento do usuário em `usuarios/{uid}`.

**Parâmetros**:
- `uid`: UID do Firebase Auth
- `dados`: objeto com nome, telefone e endereço opcional

**Retorno**: void

**Side effects**: Escreve no Firestore; atualiza `updatedAt`

---

### `buscarPerfil(uid: string): Promise<Usuario | null>`

**Descrição**: Busca o perfil do usuário pelo UID.

**Parâmetros**:
- `uid`: UID do Firebase Auth

**Retorno**: Objeto `Usuario` ou `null` se não existir

---

### `atualizarEndereco(uid: string, endereco: Endereco): Promise<void>`

**Descrição**: Atualiza apenas o endereço do usuário.

**Parâmetros**:
- `uid`: UID do Firebase Auth
- `endereco`: objeto Endereco

**Retorno**: void

---

## `pedidoService.ts`

### `criar(pedido: Omit<Pedido, 'id' | 'createdAt' | 'updatedAt'>): Promise<string>`

**Descrição**: Cria um novo pedido no Firestore.

**Parâmetros**:
- `pedido`: objeto Pedido sem id e timestamps

**Retorno**: ID do documento criado

**Side effects**: Escreve em `pedidos/{id}` com `serverTimestamp()`

---

### `listarPorUsuario(usuarioId: string, opcoes?: { limite?: number; cursor?: Timestamp }): Promise<Pedido[]>`

**Descrição**: Lista pedidos de um usuário com paginação.

**Parâmetros**:
- `usuarioId`: UID do usuário
- `opcoes.limite`: número máximo de itens (padrão: 5)
- `opcoes.cursor`: timestamp do último documento da página anterior

**Retorno**: Array de `Pedido` ordenados por `createdAt` descendente

---

### `buscarUltimoPedido(usuarioId: string): Promise<Pedido | null>`

**Descrição**: Busca o pedido mais recente de um usuário.

**Parâmetros**:
- `usuarioId`: UID do usuário

**Retorno**: Pedido mais recente ou `null`

---

### `buscarPorId(pedidoId: string): Promise<Pedido | null>`

**Descrição**: Busca um pedido pelo ID.

**Parâmetros**:
- `pedidoId`: ID do documento

**Retorno**: Pedido ou `null`

---

## `userStore.ts` (Zustand)

### Interface

```typescript
interface UserState {
  usuario: Usuario | null
  isLoggedIn: boolean
  isLoading: boolean

  // Ações
  setUsuario: (usuario: Usuario | null) => void
  login: (usuario: Usuario) => void
  logout: () => void
  atualizarEndereco: (endereco: Endereco) => void
}
```

### Persistência

- Nome da chave no localStorage: `diskfood-user`
- Campos persistidos: `usuario`, `isLoggedIn`
- O UID é suficiente para recuperar dados do Firestore; o documento completo pode ser cacheado

### Regras

- `login` define `isLoggedIn = true` e salva o usuário
- `logout` limpa o estado e o localStorage
- Ao inicializar, o store verifica se há usuário no localStorage e busca dados atualizados no Firestore
