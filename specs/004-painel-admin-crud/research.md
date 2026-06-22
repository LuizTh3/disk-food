# Research: Painel Administrativo (CRUD)

**Date**: 2026-06-09
**Feature**: Painel Administrativo (CRUD)
**Context**: React SPA with Firebase Firestore e Cloudinary para upload de imagens

## Decisiones e Justificativas

### 1. Firebase Firestore como banco de dados

**Decision**: Utilizar Firebase Firestore (modular SDK v9+) para persistência dos dados.

**Rationale**:
- O projeto já possui `firebase` como dependência (v12.14.0)
- O `.env` já contém todas as credenciais de Firebase
- A Constituição do projeto (Princípio V) exige que a estrutura esteja preparada para Firestore
- Firestore oferece sync em tempo real, o que facilita atualização instantânea entre painel admin e cardápio público
- Modelo de documentos encaixa perfeitamente com as entidades: estabelecimento (singleton), categorias, produtos

**Alternatives considered**:
- Supabase: Requereria nova dependência e configuração adicional
- LocalStorage/JSON Server: Não atenderia o requisito de persistência real e sync entre dispositivos
- Prisma + PostgreSQL: Adicionaria complexidade desnecessária para um projeto de cardápio digital

### 2. Cloudinary com upload unsigned

**Decision**: Utilizar Cloudinary unsigned upload preset para upload de imagens.

**Rationale**:
- O projeto já possui `@cloudinary/react` e `@cloudinary/url-gen` como dependências
- O `.env` já contém `VITE_CLOUDINARY_CLOUD_NAME` e `VITE_CLOUDINARY_UPLOAD_PRESET`
- Upload unsigned elimina a necessidade de backend para gerar signatures
- A separação em pastas (`perfil/` e `produtos/`) organiza os assets visualmente

**Alternatives considered**:
- Firebase Storage: Integração com Firebase seria natural, mas Cloudinary já está configurado e oferece transformações de imagem mais robustas
- AWS S3: Requereria configuração adicional de IAM e presigned URLs

### 3. Estrutura de dados no Firestore

**Decision**: 3 coleções principais: `estabelecimento` (doc único `config`), `categorias`, `produtos`.

**Rationale**:
- Modelo simples e direto, mapeia 1:1 com as entidades do domínio
- Documento único `estabelecimento/config` para settings globais (singleton pattern)
- Produtos referenciam categorias via `categoriaId` (string)
- Não usa subcoleções para manter queries simples e permitir listagem de produtos por categoria

**Alternatives considered**:
- Subcoleções de produtos dentro de categorias: Tornaria mais complexo listar todos os produtos e reordenar entre categorias
- Coleção única com type field: Perderia a semântica clara e validações de schema ficariam mais difíceis

### 4. Interface de CRUD de Categorias

**Decision**: Modal/painel lateral para categorias (formulário simples de 2 campos)

**Rationale**:
- Formulário de categoria é minimal (nome + ordem)
- Não justifica navegação para página dedicada
- Fluxo rápido permite ao admin criar/editar múltiplas categorias sem perder contexto da lista

### 5. Interface de CRUD de Produtos

**Decision**: Página dedicada para produtos (formulário complexo multi-step)

**Rationale**:
- Formulário de produto é extenso: nome, categoria, descrição, preço/variações, imagem, status
- Variações de tamanho exigem UI expansível (lista dinâmica de variações)
- Upload de imagem com preview requer mais espaço visual
- Mobile-first: formulário em página dedicada permite scroll natural sem limitações de modal

### 6. Fetch nativo para upload Cloudinary

**Decision**: Utilizar `fetch` nativo (via `FormData`) para upload de imagens para Cloudinary.

**Rationale**:
- Não requer dependência adicional (axios)
- O upload é simples: POST multipart/form-data para endpoint de Cloudinary
- A aplicação já usa React 18 e Vite, `fetch` é plenamente suportado
- `axios` não está instalado atualmente e não traria benefícios significativos para este caso de uso

### 7. Estado de UI (loading/empty/error)

**Decision**: Implementar estados de UI diretamente nos componentes de listagem usando React hooks (useState + useEffect), sem biblioteca de fetching externa.

**Rationale**:
- Firestore SDK já tem listeners em tempo real que simplificam loading states
- O escopo do projeto não justifica adicionar React Query / SWR / TanStack Query
- Zustand pode ser usado para estado global de cache se necessário, mas o spec prioriza simplicidade

## Conclusão

Não há incertezas técnicas pendentes. Todas as tecnologias estão alinhadas com o stack existente e a Constituição do projeto. Não são necessárias novas dependências além das já presentes no `package.json`.
