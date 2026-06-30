# Contrato: DynamicProductService

> Interface para gerenciamento de subcategorias e itens em produtos dinâmicos.
> Atualmente opera sobre dados mockados; preparado para Firebase.

---

## Métodos existentes (sem alteração de assinatura)

```typescript
dynamicProductService.listar(): Subcategoria[]
dynamicProductService.buscarPorId(id: string): Subcategoria | undefined
```

## NOVO método: alternar ativo

```typescript
dynamicProductService.alternarAtivo(
  produtoId: string,
  subcategoriaId: string,
  itemId?: string       // se undefined, alterna a subcategoria inteira
): Promise<void>
```

**Comportamento**:
- Se `itemId` é `undefined`: alterna `ativo` da subcategoria.
  - Ao inativar: marca todos os `itens[].ativo = false` **apenas por herança** (não altera o estado individual persistido original).
  - Ao reativar: restaura `ativo` de cada item ao valor que tinha antes da inativação por herança.
- Se `itemId` é definido: alterna apenas `ativo` do item específico (não afeta subcategoria pai).

**Estado de herança**: O serviço deve armazenar em memória (ou no documento) o snapshot dos `ativo` individuais antes de inativar a subcategoria, para restaurá-los corretamente.

## Mock → Firebase

```typescript
// Preparação para migração
// - `dynamicProductService.listar()` → subscription via onSnapshot('produtos', ...)
// - `alternarAtivo()` → updateDoc com array de subcategorias modificado
```
