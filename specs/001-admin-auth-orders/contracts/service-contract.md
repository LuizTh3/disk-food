# Service Contract: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

## Firebase Authentication (Admin)

### `adminAuthService`

```typescript
interface AdminAuthService {
  /**
   * Realiza login com email e senha via Firebase Auth.
   * Configura persistência como browserLocalPersistence.
   */
  login(email: string, password: string): Promise<void>

  /**
   * Encerra a sessão atual.
   */
  logout(): Promise<void>

  /**
   * Observa mudanças no estado de autenticação.
   * Chama callback com o usuário atual ou null.
   */
  onAuthStateChanged(callback: (user: FirebaseUser | null) => void): Unsubscribe
}
```

**Erros conhecidos**:
- `auth/invalid-credential` → Email ou senha incorretos
- `auth/invalid-email` → Formato de email inválido
- `auth/user-disabled` → Conta desativada no console
- `auth/too-many-requests` → Muitas tentativas, temporariamente bloqueado

**Persistência**: `browserLocalPersistence` (padrão do Firebase Auth). A sessão persiste até o usuário fazer logout ou o token expirar (~1 hora, renovado automaticamente).

---

## Pedido Service (Atualizado)

### `pedidoService`

```typescript
interface PedidoService {
  /**
   * Cria um novo pedido com status "aguardando" e número sequencial.
   * Executa transaction para garantir número único.
   */
  criar(pedido: NovoPedidoInput): Promise<string> // retorna pedidoId

  /**
   * Retorna listener em tempo real de todos os pedidos,
   * ordenados por createdAt descendente.
   */
  listarTodos(callback: (pedidos: Pedido[]) => void): Unsubscribe

  /**
   * Atualiza status do pedido e dados relacionados.
   */
  atualizarStatus(
    pedidoId: string,
    status: StatusPedido,
    dados?: {
      taxaEntrega?: number
      motivoCancelamento?: string
      total?: number
    }
  ): Promise<void>

  /**
   * Busca pedido por ID.
   */
  buscarPorId(pedidoId: string): Promise<Pedido | null>
}
```

**Novo tipo de entrada**:

```typescript
interface NovoPedidoInput {
  usuarioId: string
  itens: ItemPedidoFirestore[]
  subtotal: number
  taxaEntrega: number        // inicialmente 0
  total: number              // inicialmente = subtotal
  formaPagamento: MetodoPagamento
  modalidade: TipoPedido
  enderecoEntrega?: Endereco | null
  observacoes?: string
  troco?: string
  // numeroPedido é gerado internamente pelo serviço
}
```

---

## Sequencial Service (Novo)

### `sequencialService`

```typescript
interface SequencialService {
  /**
   * Retorna o próximo número de pedido sequencial da semana atual.
   * Usa Firestore transaction para garantir atomicidade.
   * Reseta o contador automaticamente ao mudar de semana.
   */
  obterProximoNumero(): Promise<number>
}
```

**Lógica interna**:
1. Lê documento `config/sequencialPedidos`
2. Compara `semanaAtual` com a semana ISO atual
3. Se diferente: atualiza `semanaAtual` e reseta `ultimoNumero` para 0
4. Incrementa `ultimoNumero` em 1
5. Retorna o novo número

**Fallback**: Se o documento não existir, cria com `ultimoNumero: 0` e semana atual.

---

## WhatsApp Message Service (Admin)

### `adminWhatsAppService`

```typescript
interface AdminWhatsAppService {
  /**
   * Gera URL do WhatsApp com mensagem de confirmação de recebimento.
   * Texto formal, sem emojis.
   */
  gerarUrlConfirmacao(pedido: Pedido): string

  /**
   * Gera URL do WhatsApp com mensagem de saída para entrega.
   * Texto formal, sem emojis.
   */
  gerarUrlEntrega(pedido: Pedido): string

  /**
   * Gera URL do WhatsApp com template genérico de contato.
   * Inclui saudação baseada no horário (Bom dia/Boa tarde/Boa noite).
   * Texto é pré-preenchido e editável pelo atendente.
   */
  gerarUrlContato(pedido: Pedido): string
}
```

**Formato das mensagens**:

1. **Confirmação de recebimento**:
```
Pedido recebido e em preparo.

Pedido: #3
Itens:
- 2x Pizza Calabresa
- 1x Refrigerante 2L

Subtotal: R$ 58,90
Frete: R$ 5,00
Total: R$ 63,90

Pagamento: PIX

Agradecemos a preferencia!
```

2. **Contato genérico**:
```
Bom dia, Maria!

Estamos entrando em contato referente ao seu pedido #3.

Itens: 2x Pizza Calabresa, 1x Refrigerante 2L
Total: R$ 63,90

Como podemos ajudar?
```

3. **Saida para entrega**:
```
Ola, Maria!

Seu pedido #3 saiu para entrega.

Endereco: Rua das Flores, 123
Total: R$ 63,90

Obrigado pela preferencia!
```

---

## Admin Store (Zustand)

### `useAdminStore`

```typescript
interface AdminState {
  adminUser: FirebaseUser | null
  isAuthenticated: boolean
  isLoading: boolean
  theme: 'light' | 'dark'

  setAdminUser: (user: FirebaseUser | null) => void
  setTheme: (theme: 'light' | 'dark') => void
  toggleTheme: () => void
}
```

**Persistência**:
- `theme`: `localStorage` com chave `diskfood-admin-theme`
- `adminUser`: gerenciado pelo Firebase Auth (não persistir manualmente)

---

## Eventos e Listeners

### `useAdminPedidos` Hook

```typescript
interface UseAdminPedidosReturn {
  pedidos: Pedido[]
  pedidosAguardando: Pedido[]
  loading: boolean
  error: string | null
}

function useAdminPedidos(): UseAdminPedidosReturn
```

**Comportamento**:
- Monta `onSnapshot` em `pedidos` ordenado por `createdAt desc`
- Atualiza estado em tempo real
- Toca som (`pedido.mp3`) quando `pedidosAguardando.length` aumenta
- Limpa listener no unmount
