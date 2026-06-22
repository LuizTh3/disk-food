# Contratos de Serviço: Painel Administrativo

## Serviço: Estabelecimento

### `estabelecimentoService.ts`

**Responsabilidade**: CRUD do documento singleton `estabelecimento/config` no Firestore.

#### Interface

```typescript
interface EstabelecimentoService {
  // Retorna o documento config. Cria um vazio se não existir.
  get(): Promise<Estabelecimento | null>

  // Atualiza o documento config inteiro (merge: false)
  update(data: EstabelecimentoData): Promise<void>

  // Listener em tempo real (para sync entre admin e público)
  subscribe(callback: (data: Estabelecimento | null) => void): () => void
}

interface EstabelecimentoData {
  nome: string
  subcategorias: string[]
  horarioFuncionamento: string
  enderecoRetirada: string
  whatsapp: string
  imagemUrl?: string
}
```

**Validações**:
- `nome`: obrigatório, mínimo 1 caractere
- `whatsapp`: obrigatório, formato `55689XXXXXXXX` (regex: `^55689\d{8}$`)
- `imagemUrl`: se presente, deve ser URL válida

**Erros**:
- `FirestoreError`: Falha de conexão ou permissões
- `ValidationError`: Dados inválidos antes de enviar ao Firestore

---

## Serviço: Categorias

### `categoriaService.ts`

**Responsabilidade**: CRUD de documentos na coleção `categorias`.

#### Interface

```typescript
interface CategoriaService {
  // Lista todas as categorias ordenadas por 'ordem' ascendente
  list(): Promise<Categoria[]>

  // Cria uma nova categoria (valida unicidade de ordem)
  create(data: CategoriaData): Promise<string> // retorna o ID gerado

  // Atualiza uma categoria existente (valida unicidade de ordem)
  update(id: string, data: CategoriaData): Promise<void>

  // Exclui uma categoria (não exclui produtos vinculados)
  delete(id: string): Promise<void>

  // Listener em tempo real para lista de categorias
  subscribe(callback: (categorias: Categoria[]) => void): () => void

  // Verifica se a ordem já está em uso (para validação de formulário)
  isOrderTaken(ordem: number, excludeId?: string): Promise<boolean>
}

interface CategoriaData {
  nome: string
  ordem: number
}

interface Categoria extends CategoriaData {
  id: string
}
```

**Validações**:
- `nome`: obrigatório, mínimo 2 caracteres
- `ordem`: obrigatório, inteiro positivo, único na coleção

**Erros**:
- `DuplicateOrderError`: Tentativa de usar ordem já existente
- `FirestoreError`: Falha de conexão

---

## Serviço: Produtos

### `produtoService.ts`

**Responsabilidade**: CRUD de documentos na coleção `produtos`.

#### Interface

```typescript
interface ProdutoService {
  // Lista todos os produtos, opcionalmente filtrados por categoriaId
  list(filters?: { categoriaId?: string; ativo?: boolean }): Promise<Produto[]>

  // Cria um novo produto
  create(data: ProdutoData): Promise<string> // retorna o ID gerado

  // Atualiza um produto existente
  update(id: string, data: ProdutoData): Promise<void>

  // Exclui um produto (não remove imagem do Cloudinary)
  delete(id: string): Promise<void>

  // Listener em tempo real para lista de produtos
  subscribe(callback: (produtos: Produto[]) => void): () => void
}

interface ProdutoData {
  nome: string
  descricao?: string
  categoriaId: string
  temVariacoes: boolean
  precoUnico?: number | null
  variacoes?: Variacao[]
  imagemUrl?: string
  ativo: boolean
}

interface Variacao {
  quantidade: number
  unidade: 'ml' | 'g' | 'mg' | 'L' | 'unidade' | 'bolas'
  preco: number
}

interface Produto extends ProdutoData {
  id: string
  createdAt: Date
  updatedAt: Date
}
```

**Validações**:
- `nome`: obrigatório, mínimo 2 caracteres
- `categoriaId`: obrigatório, string não vazia
- `temVariacoes === false` → `precoUnico` obrigatório, > 0; `variacoes` deve ser vazio
- `temVariacoes === true` → `variacoes` obrigatório, mínimo 2 itens; cada variação com `quantidade` > 0, `unidade` válida, `preco` > 0; `precoUnico` deve ser `null`

**Erros**:
- `ValidationError`: Dados inválidos (preço, variações, etc.)
- `FirestoreError`: Falha de conexão

---

## Serviço: Cloudinary Upload

### `cloudinaryService.ts`

**Responsabilidade**: Upload de imagens para Cloudinary usando unsigned preset.

#### Interface

```typescript
interface CloudinaryService {
  // Faz upload de um arquivo para uma pasta específica
  upload(file: File, folder: 'perfil' | 'produtos'): Promise<string> // retorna a URL segura
}
```

**Validações (pré-upload)**:
- Tipo: aceita apenas `image/jpeg`, `image/png`, `image/webp`
- Tamanho: máximo 10MB (10 * 1024 * 1024 bytes)
- Nome do arquivo: sanitizado (remove caracteres especiais, path traversal)

**Endpoint**:
```
POST https://api.cloudinary.com/v1_1/{cloud_name}/image/upload
Content-Type: multipart/form-data

Body:
  file: <File>
  upload_preset: <unsigned_preset>
  folder: <'perfil' | 'produtos'>
```

**Resposta de sucesso**:
```json
{
  "secure_url": "https://res.cloudinary.com/.../produtos/nome.jpg"
}
```

**Erros**:
- `InvalidFileError`: Tipo ou tamanho inválido
- `UploadError`: Falha na rede ou no servidor Cloudinary

---

## Hooks de UI

### `useEstabelecimento`

```typescript
function useEstabelecimento(): {
  data: Estabelecimento | null
  loading: boolean
  error: Error | null
  save: (data: EstabelecimentoData) => Promise<void>
}
```

### `useCategorias`

```typescript
function useCategorias(): {
  categorias: Categoria[]
  loading: boolean
  error: Error | null
  create: (data: CategoriaData) => Promise<void>
  update: (id: string, data: CategoriaData) => Promise<void>
  remove: (id: string) => Promise<void>
}
```

### `useProdutos`

```typescript
function useProdutos(filters?: { categoriaId?: string }): {
  produtos: Produto[]
  loading: boolean
  error: Error | null
  create: (data: ProdutoData) => Promise<void>
  update: (id: string, data: ProdutoData) => Promise<void>
  remove: (id: string) => Promise<void>
}
```

### `useImageUpload`

```typescript
function useImageUpload(): {
  uploading: boolean
  progress: number | null
  error: Error | null
  upload: (file: File, folder: 'perfil' | 'produtos') => Promise<string>
  preview: string | null
  setPreview: (url: string | null) => void
}
```

---

## Tipos Compartilhados

### `src/types/index.ts` (atualizações)

```typescript
// Estabelecimento (expandido)
export interface Estabelecimento {
  id: string
  nome: string
  subcategorias: string[]
  horarioFuncionamento: string
  enderecoRetirada: string
  whatsapp: string
  imagemUrl?: string
}

// Categoria (expandido)
export interface Categoria {
  id: string
  nome: string
  ordem: number
}

// Produto (novo)
export interface Produto {
  id: string
  nome: string
  descricao?: string
  categoriaId: string
  temVariacoes: boolean
  precoUnico?: number | null
  variacoes: Variacao[]
  imagemUrl?: string
  ativo: boolean
  createdAt: Date
  updatedAt: Date
}

// Variação (novo)
export interface Variacao {
  quantidade: number
  unidade: 'ml' | 'g' | 'mg' | 'L' | 'unidade' | 'bolas'
  preco: number
}

// Tipos de UI
export type UnidadeMedida = 'ml' | 'g' | 'mg' | 'L' | 'unidade' | 'bolas'

export interface ImageUploadResult {
  url: string
  success: boolean
  error?: string
}
```
