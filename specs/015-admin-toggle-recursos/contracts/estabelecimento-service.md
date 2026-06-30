# Contrato: EstabelecimentoService

> Interface entre UI e Firestore para operações no estabelecimento.

---

## Leitura

```typescript
// Existente — retorna EstabelecimentoAdmin com novos campos
estabelecimentoService.obter(): Promise<EstabelecimentoAdmin | null>
```

**Documento lido**: `estabelecimento/config`
**Campos novos**: `aberto: boolean`, `somAtivo: boolean`

## Atualização

```typescript
// MODIFICADO — salva também aberto e somAtivo
estabelecimentoService.salvar(dados: Partial<EstabelecimentoAdmin>): Promise<void>
```

**Uso**: `ConfiguracoesPage.tsx` chama com `{ aberto: true }` ou `{ somAtivo: false }` conforme o toggle acionado.

## Subscrição em tempo real

```typescript
// Existente — via useEstabelecimento ou onSnapshot direto
useEstabelecimento(): { estabelecimento: EstabelecimentoAdmin | null; loading: boolean; error: string | null }
```

**Novos consumidores**:
- `usePublicData` → ler `aberto` para exibir no Header e bloquear pedidos.
- `useAdminPedidos` → ler `somAtivo` para decidir se toca o áudio.
