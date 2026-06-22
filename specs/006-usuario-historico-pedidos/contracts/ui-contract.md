# Contrato de UI: Fluxo de Cadastro e Login

## Componentes

### LoginModal

**Props**:
```typescript
interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: (usuario: Usuario) => void
  redirectTo?: string  // Rota para redirecionar após login (ex: '/pedidos')
}
```

**Comportamento**:
- Exibe overlay escuro com blur (`bg-black/50 backdrop-blur-sm`)
- Painel centralizado com fundo `var(--color-bg-primary)` e borda arredondada
- Campo "Nome completo": input text, obrigatório, placeholder "Seu nome completo"
- Campo "Celular": input tel, obrigatório, máscara `(00) 00000-0000`, placeholder "(00) 00000-0000"
- Botão "Continuar": primário, desabilitado até ambos os campos válidos
- Ao clicar "Continuar": chama `usuarioService.enviarOTP(telefone)` e avança para OTPVerification
- Botão "Fechar" (X) no topo: fecha o modal sem salvar
- Acessibilidade: `role="dialog"`, `aria-modal="true"`, `aria-labelledby` no título

**Estados**:
- `idle`: Formulário pronto para preenchimento
- `enviando-otp`: Loading spinner no botão, desabilitado
- `erro-envio`: Mensagem de erro `role="alert"` abaixo do formulário

---

### OTPVerification

**Props**:
```typescript
interface OTPVerificationProps {
  telefone: string
  nome: string
  confirmationResult: ConfirmationResult  // do Firebase Auth
  onSuccess: (usuario: Usuario) => void
  onBack: () => void
  onResend: () => Promise<void>
}
```

**Comportamento**:
- Exibe mensagem: "Digite o código enviado para (00) 00000-0000"
- 6 inputs individuais para dígitos do código, com auto-focus sequencial
- Botão "Confirmar": primário, desabilitado até 6 dígitos preenchidos
- Link "Reenviar código": desabilitado por 60 segundos após envio, com contador regressivo
- Botão "Voltar": retorna ao formulário de nome/telefone
- Ao confirmar: chama `confirmationResult.confirm(codigo)`, cria/atualiza documento em `usuarios/{uid}`

**Estados**:
- `idle`: Aguardando digitação
- `verificando`: Loading spinner no botão
- `codigo-invalido`: Mensagem de erro `role="alert"`, limpa inputs
- `limite-tentativas`: Mensagem de erro informando para tentar novamente mais tarde

---

### OrderHistory (Página /pedidos)

**Layout**:
- Header fixo com título "Meus Pedidos" e botão voltar
- Seção "Último Pedido": card destacado com status colorido, data, total e botão "Ver detalhes"
- Seção "Histórico": lista vertical de cards menores
- Paginação: botões "Anterior" / "Próxima" com número da página
- Estado vazio: componente `EmptyOrderState`

**Props**:
```typescript
interface OrderHistoryProps {
  usuario: Usuario
}
```

---

### OrderHistoryItem

**Props**:
```typescript
interface OrderHistoryItemProps {
  pedido: Pedido
  onRepeat: () => void
  onViewDetails: () => void
}
```

**Layout**:
- Card com borda sutil (`border-[var(--color-border)]`)
- Linha superior: data/hora à esquerda, status colorido à direita
- Descrição breve: "X itens - R$ XX,XX"
- Botões: "Repetir pedido" (outline) e "Ver detalhes" (ghost)

**Status colors**:
- `recebido`: azul (`bg-blue-100 text-blue-800`)
- `em_preparo`: amarelo (`bg-yellow-100 text-yellow-800`)
- `saiu_para_entrega` / `pronto_para_retirada`: laranja (`bg-orange-100 text-orange-800`)
- `entregue` / `retirado`: verde (`bg-green-100 text-green-800`)
- `cancelado`: vermelho (`bg-red-100 text-red-800`)

---

### OrderDetail (Página /pedidos/:id)

**Layout**:
- Header fixo com título "Detalhes do Pedido" e botão voltar
- Lista de itens: imagem à esquerda (48x48, rounded, object-cover), título e valor à direita
- Seção "Resumo": Subtotal, Taxa de entrega, Total (destacado)
- Seção "Informações": Forma de pagamento, Endereço de entrega (quando delivery)
- Botão fixo na parte inferior: "Adicionar ao carrinho" (primário, largura total)

**Props**:
```typescript
interface OrderDetailProps {
  pedidoId: string
}
```

---

### EmptyOrderState

**Layout**:
- Ilustração/icon centralizado (Package ou ShoppingBag do Lucide)
- Título: "Você ainda não fez nenhum pedido"
- Subtítulo: "Explore nosso cardápio e faça seu primeiro pedido!"
- Botão CTA: "Ver cardápio" (primário) → navega para `/`

**Reutilização**: Pode ser derivado do `EmptyState` existente em `src/components/admin/EmptyState.tsx` com ajustes de copy.
