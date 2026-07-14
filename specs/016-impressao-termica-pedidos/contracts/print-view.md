# Contract: AdminPedidoPrintView Component

**Feature**: Impressão Térmica de Pedidos  
**Date**: 2026-07-14

## Interface

```typescript
interface AdminPedidoPrintViewProps {
  pedido: Pedido
  nomeCliente: string
  contato: string
}
```

## Responsibilities

- Receber um objeto `Pedido` completo e os dados do cliente (nome e telefone) já resolvidos pelo componente pai.
- Renderizar uma representação otimizada para impressão térmica de 80mm.
- Aplicar estilos de impressão (`@media print`) que:
  - Definem a largura da página como 80mm
  - Escondam elementos não relacionados à impressão
  - Apliquem fonte grande (mínimo 14pt) e negrita nos dados principais
- Não deve conter lógica de negócio, estado ou efeitos colaterais.

## Input Constraints

- `pedido` deve ser um objeto válido do tipo `Pedido`.
- `nomeCliente` e `contato` podem ser strings vazias quando o perfil do cliente não for encontrado.

## Output

- Renderização estática de HTML semântico pronto para `window.print()`.
- Nenhum retorno de função ou evento é exposto pelo componente.

## Error Handling

- O componente não lança erros para dados ausentes; campos opcionais devem ser renderizados condicionalmente.
- Se a lista de itens estiver vazia, deve exibir uma mensagem indicando "Nenhum item".
