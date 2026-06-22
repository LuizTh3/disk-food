# Quickstart: Validação do Painel Administrativo

## Pré-requisitos

- Node.js 18+ instalado
- Variáveis de ambiente configuradas no `.env` (Firebase + Cloudinary)
- Dependências instaladas: `npm install`

## 1. Iniciar o servidor de desenvolvimento

```bash
npm run dev
```

Acesse: `http://localhost:5173/admin`

## 2. Verificar estados de UI

### Estado vazio (empty state)
1. Acesse `/admin` com uma coleção vazia no Firestore
2. Verifique se as mensagens "Nenhuma categoria cadastrada" / "Nenhum produto cadastrado" aparecem
3. Confirme que o botão de adicionar (+) está visível e clicável

### Estado de loading
1. Acesse `/admin` e recarregue a página (Ctrl+R)
2. Verifique se skeletons ou spinners aparecem durante o carregamento do Firestore
3. Confirme que o loading desaparece após os dados serem carregados

### Estado de erro
1. Desconecte a internet temporariamente
2. Acesse `/admin`
3. Verifique se a mensagem de erro aparece com botão "Tentar novamente"
4. Reconecte a internet e clique em "Tentar novamente"
5. Confirme que os dados carregam corretamente

## 3. CRUD de Estabelecimento

1. Acesse a seção "Estabelecimento" na sidebar
2. Preencha todos os campos (nome, subcategorias, horário, endereço, WhatsApp)
3. Faça upload de uma imagem (JPEG/PNG/WebP, < 10MB)
4. Clique em "Salvar alterações"
5. Verifique se a mensagem de sucesso aparece
6. Recarregue a página e confirme que os dados persistiram
7. Acesse `/` (cardápio público) e verifique se os dados aparecem corretamente

## 4. CRUD de Categorias

1. Acesse a seção "Categorias"
2. Clique em "+ Adicionar categoria"
3. Preencha nome (mín. 2 caracteres) e ordem (ex: 1)
4. Salve e confirme que a categoria aparece na lista
5. Crie uma segunda categoria com ordem 2
6. Tente criar uma categoria com ordem 1 (duplicada)
7. Verifique se a validação impede o salvamento com mensagem de erro
8. Edite uma categoria e altere o nome
9. Exclua uma categoria com produtos vinculados
10. Confirme o modal de aviso e verifique se os produtos permanecem no sistema

## 5. CRUD de Produtos

### Produto com preço único
1. Acesse a seção "Produtos"
2. Clique em "+ Adicionar produto"
3. Preencha: nome, categoria (select), descrição, preço único
4. Faça upload de imagem
5. Deixe "Ativo" marcado
6. Salve e confirme que o produto aparece na lista com o preço

### Produto com variações
1. Clique em "+ Adicionar produto"
2. Preencha nome, categoria, descrição
3. Selecione "Sim" em "Este produto tem mais de um tamanho?"
4. Adicione 2 variações: quantidade + unidade + preço
5. Tente salvar com apenas 1 variação e confirme a validação
6. Adicione a segunda variação e salve
7. Verifique se a lista exibe a faixa de preço (mínimo – máximo)

### Produto inativo
1. Edite um produto ativo
2. Desmarque "Ativo"
3. Salve
4. Acesse o cardápio público (`/`) e confirme que o produto não aparece

## 6. Validação de upload de imagem

1. Tente fazer upload de um arquivo `.pdf` (deve ser rejeitado)
2. Tente fazer upload de uma imagem > 10MB (deve ser rejeitada)
3. Faça upload de uma imagem válida (JPEG/PNG/WebP, < 10MB)
4. Confirme que o preview aparece antes do salvamento

## 7. Testes automatizados

```bash
npm test
```

Verifique se os testes de validação de formulários, cálculo de faixa de preço e estados de UI passam.

## 8. Checklist de aceitação

- [ ] Painel acessível em `/admin` sem autenticação
- [ ] Sidebar visível em desktop, drawer/hamburger em mobile
- [ ] Estabelecimento: dados salvos e refletidos no cardápio público
- [ ] Categorias: ordenadas por ordem, validação de duplicatas
- [ ] Produtos: agrupados por categoria, preço único e variações funcionando
- [ ] Upload de imagem: validação de tipo e tamanho, preview visível
- [ ] Estados de UI: loading, empty, error tratados em todas as listagens
- [ ] Produtos inativos não aparecem no cardápio público
- [ ] Exclusão de categoria não exclui produtos vinculados
- [ ] Todos os testes passam

## Links de referência

- [Especificação](spec.md)
- [Modelo de Dados](data-model.md)
- [Contratos de Serviço](contracts/)
