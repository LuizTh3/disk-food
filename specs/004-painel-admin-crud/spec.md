# Feature Specification: Painel Administrativo (CRUD)

**Feature Branch**: `004-painel-admin-crud`

**Created**: 2026-06-09

**Status**: Draft

**Input**: User description: "Feature: Painel Administrativo (CRUD)"

## Layout e Navegação

O painel administrativo é acessível via rota `/admin` e utiliza uma **sidebar** como navegação principal em desktop e tablet. Em dispositivos móveis, a sidebar colapsa em um menu do tipo drawer/hamburger, garantindo compatibilidade com o princípio mobile-first do projeto. A navegação contém três seções principais: Estabelecimento, Categorias e Produtos.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Administrador edita dados do estabelecimento (Priority: P1)

O administrador acessa a seção "Estabelecimento" no painel administrativo e visualiza um formulário com os dados atuais do estabelecimento. Ele pode alterar o nome, subcategorias, horário de funcionamento, endereço de retirada, número de contato e imagem do estabelecimento. Após preencher os dados, ele salva as alterações e recebe confirmação visual de que os dados foram atualizados.

**Why this priority**: Os dados do estabelecimento são a base do cardápio público. Sem eles corretos, o cliente final não tem informações essenciais para realizar o pedido.

**Independent Test**: Pode ser testado de forma isolada criando um novo estabelecimento, preenchendo todos os campos, salvando e verificando se as informações aparecem corretamente na tela pública do cardápio.

**Acceptance Scenarios**:

1. **Given** o administrador acessa a seção Estabelecimento, **When** ele preenche todos os campos obrigatórios e clica em salvar, **Then** os dados são persistidos e uma mensagem de sucesso é exibida
2. **Given** o administrador seleciona uma nova imagem, **When** o upload é concluído, **Then** a preview da imagem é exibida e a URL é salva junto com os demais dados
3. **Given** o administrador altera o horário de funcionamento, **When** ele salva, **Then** o novo horário é refletido na tela pública do cardápio

---

### User Story 2 - Administrador gerencia categorias do cardápio (Priority: P1)

O administrador acessa a seção "Categorias" e visualiza uma lista de todas as categorias existentes, ordenadas conforme a ordem de exibição definida. Ele pode criar uma nova categoria informando nome e ordem, editar uma categoria existente ou excluir uma categoria. Ao excluir, o sistema solicita confirmação e informa que os produtos vinculados não serão excluídos.

**Why this priority**: As categorias organizam o cardápio público. Sem gestão de categorias, o administrador não consegue estruturar o menu de forma lógica para o cliente.

**Independent Test**: Pode ser testado isoladamente criando categorias, verificando a ordenação, editando nomes e ordens, e excluindo uma categoria para confirmar que produtos vinculados permanecem no sistema.

**Acceptance Scenarios**:

1. **Given** o administrador acessa a seção Categorias, **When** não há categorias cadastradas, **Then** uma mensagem orientativa é exibida com opção de adicionar uma nova categoria
2. **Given** o administrador clica em adicionar categoria, **When** ele preenche nome (mínimo 2 caracteres) e ordem de exibição (inteiro positivo) em um modal/painel lateral, **Then** a nova categoria aparece na lista ordenada
3. **Given** o administrador tenta salvar uma categoria com uma ordem de exibição já existente, **When** ele confirma o salvamento, **Then** o sistema exibe uma mensagem de erro informando que a ordem já está em uso
4. **Given** o administrador tenta excluir uma categoria com produtos vinculados, **When** ele confirma a exclusão, **Then** a categoria é removida e os produtos permanecem no sistema, sem categoria associada

---

### User Story 3 - Administrador gerencia produtos do cardápio (Priority: P1)

O administrador acessa a seção "Produtos" e visualiza os produtos agrupados por categoria. Ele pode criar um novo produto preenchendo nome, categoria, descrição, preço (único ou com variações de tamanho), imagem e status ativo/inativo. Ele também pode editar ou excluir produtos existentes.

**Why this priority**: Os produtos são o conteúdo principal do cardápio. Sem a gestão de produtos, o painel administrativo não cumpre seu propósito central.

**Independent Test**: Pode ser testado isoladamente criando produtos com e sem variações, verificando a exibição agrupada por categoria, e confirmando que produtos inativos não aparecem no cardápio público.

**Acceptance Scenarios**:

1. **Given** o administrador acessa a seção Produtos, **When** não há produtos cadastrados, **Then** uma mensagem orientativa é exibida com opção de adicionar um novo produto
2. **Given** o administrador cria um produto sem variações em uma página dedicada, **When** ele preenche nome, categoria e preço único, **Then** o produto aparece na lista com o preço exibido
3. **Given** o administrador cria um produto com variações, **When** ele adiciona pelo menos 2 variações (quantidade, unidade, preço), **Then** o produto aparece na lista com a faixa de preço (mínimo – máximo)
4. **Given** o administrador marca um produto como inativo, **When** ele salva, **Then** o produto não é mais exibido no cardápio público

---

### User Story 4 - Administrador gerencia variações de tamanho (Priority: P2)

O administrador, ao criar ou editar um produto, pode optar por habilitar variações de tamanho. Quando habilitado, ele deve adicionar pelo menos 2 variações, cada uma com quantidade, unidade de medida (ex: ml, g, bolas) e preço. O sistema exibe a variação formatada (ex: "500ml", "2 bolas") para o administrador.

**Why this priority**: Embora não seja obrigatório para todos os produtos, a capacidade de oferecer tamanhos diferentes (como em pizzas, sorvetes ou bebidas) é essencial para um cardápio digital completo.

**Independent Test**: Pode ser testado isoladamente criando um produto com múltiplas variações e verificando se a faixa de preço e os tamanhos são exibidos corretamente no cardápio público.

**Acceptance Scenarios**:

1. **Given** o administrador habilita variações de tamanho, **When** ele tenta salvar com apenas 1 variação, **Then** o sistema exibe uma mensagem de erro solicitando no mínimo 2 variações
2. **Given** o administrador adiciona variações com diferentes quantidades e unidades, **When** ele salva, **Then** o produto exibe corretamente os tamanhos formatados (ex: "300g", "1 unidade")

---

### Edge Cases

- **What happens when a category is deleted but products still reference it?** The products remain in the system but lose their category association, appearing in an uncategorized section or not appearing until reassigned.
- **What happens when the admin uploads an invalid image file?** The system rejects uploads with unsupported formats (non-JPEG/PNG/WebP) or files exceeding 10MB, displaying a clear error message. The previous image (if any) remains unchanged.
- **What happens when two categories have the same display order?** The system prevents saving and displays a validation error indicating that the order value is already in use by another category.
- **What happens when a product is created without a price?** The system prevents saving with a validation error indicating that price is required when no variations are enabled.
- **What happens when all products in a category are marked as inactive?** The category may still appear in the admin listing, but no products from that category appear in the public menu.
- **What happens when the admin loses connectivity during a save operation?** The system displays an error state with an option to retry the operation, and no partial data is persisted.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The admin panel must be accessible via a dedicated route without requiring authentication in this version.
- **FR-002**: The panel must provide a navigation interface with distinct sections for Establishment, Categories, and Products.
- **FR-003**: The Establishment section must allow editing of the establishment name, subcategories, operating hours, pickup address, contact number, and logo image.
- **FR-004**: The Establishment section must display a preview of the current logo image before uploading a new one.
- **FR-005**: The Categories section must allow listing all categories ordered by their display order.
- **FR-006**: The Categories section must allow creating, editing, and deleting individual categories.
- **FR-007**: Category names must be required and contain a minimum of 2 characters.
- **FR-008**: Category display order must be a required positive integer and unique across all categories. The system must prevent saving a category with a duplicate order value.
- **FR-009**: Deleting a category must display a confirmation dialog and must not delete associated products.
- **FR-010**: The Products section must allow listing all products grouped by their assigned category.
- **FR-011**: The Products section must allow creating, editing, and deleting individual products.
- **FR-012**: Products must have a required name (minimum 2 characters), a required category reference, and an active/inactive status.
- **FR-013**: Products must support either a single fixed price or multiple size variations.
- **FR-014**: When size variations are enabled, a minimum of 2 variations must be provided, each containing quantity, unit, and price.
- **FR-015**: Product images must be uploadable with a preview displayed before saving.
- **FR-016**: All listing views must display loading states while data is being fetched.
- **FR-017**: All listing views must display empty states with clear instructions when no records exist.
- **FR-018**: All listing views must display error states with an option to retry when data fetching fails.
- **FR-019**: Image uploads must be validated for accepted file types (JPEG, PNG, WebP) and a maximum file size of 10MB per file. Files exceeding the size limit or with unsupported formats must be rejected with a clear error message.
- **FR-020**: Category creation and editing must use a modal or side panel interface due to the simplicity of the form (name and order only).
- **FR-021**: Product creation and editing must use a dedicated page to accommodate the larger, multi-step form (name, category, description, pricing variations, image upload, and active status).

### Key Entities *(include if feature involves data)*

- **Estabelecimento**: Represents the global establishment settings. Contains name, subcategories (list), operating hours, pickup address, contact number, and logo image URL. This is a singleton entity with a single configuration document.
- **Categoria**: Represents a menu category. Contains name and display order (positive integer). Used to organize products in the public menu.
- **Produto**: Represents a menu item. Contains name, description, category reference, price model (single or variations), optional image URL, and active status.
- **Variação**: Represents a product size variant. Contains quantity (number), unit of measurement (e.g., ml, g, bolas), and price. Only present when the product has size variations enabled.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Administrator can edit establishment data and see changes reflected in the public menu in under 30 seconds after saving.
- **SC-002**: Administrator can create a new category from scratch in under 1 minute.
- **SC-003**: Administrator can create a new product with size variations in under 2 minutes.
- **SC-004**: All CRUD operations provide immediate visual feedback (loading, success, error states) within 2 seconds of user action.
- **SC-005**: 100% of listing views handle empty states with clear, actionable instructions for the administrator.
- **SC-006**: Product listings in the admin panel are grouped by category and display price ranges (min – max) when size variations are enabled.
- **SC-007**: No data is lost when a category is deleted — all associated products remain accessible for reassignment.
- **SC-008**: Image uploads show a preview immediately after selection and complete within 10 seconds under normal network conditions.

## Assumptions

- The administrator accesses the panel primarily from a desktop or tablet device, though the interface remains responsive.
- Image uploads are handled by an external storage service; no local file storage is used.
- The public menu interface already exists and will consume the data managed by this panel without requiring structural changes.
- No user authentication or role-based access control is required in this version.
- Deleting a product does not remove its associated image from external storage in this version.
- Category display order uniqueness is enforced at the form validation level before saving.
- The product variation units are predefined: ml, g, mg, L, unidade, and bolas.
- All monetary values are stored and displayed in Brazilian Real (R$) format.

## Clarifications

### Session 2026-06-09

- Q: Qual modelo de navegação deve ser adotado para o painel administrativo? → A: Sidebar para desktop/tablet, colapsando em um menu drawer/hamburger em mobile (Opção B).
- Q: What image formats and maximum file size should be accepted for establishment and product images? → A: Max 10MB por arquivo de imagem. Accepted formats: JPEG, PNG, WebP.
- Q: O sistema deve validar e impedir a criação/edição de categorias com ordem de exibição duplicada, ou aceitar duplicatas e ordenar por critério secundário? → A: Impedir duplicatas com validação no formulário (Opção A).
- Q: Para a criação/edição de categorias e produtos, o sistema deve usar modais/paineis laterais ou páginas dedicadas? → A: Modais/paineis laterais para categorias, páginas dedicadas para produtos (Opção A).
