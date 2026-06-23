# Quickstart: Produto Dinâmico

## Pré-requisitos

- Projeto rodando com `npm run dev`
- Dados mock carregados (já configurado)

## Cenários de Validação

### 1. Admin cria produto dinâmico

1. Acessar `/admin/produtos`
2. Clicar em "Adicionar"
3. No seletor de tipo, escolher "Dinâmico"
4. Preencher: Nome = "2 Bolas", Categoria = "Sorvetes Tradicionais", Valor = R$ 5,00
5. Adicionar subcategoria: "Sabores", modo Gratuito, limite 2
6. Adicionar itens em Sabores: "Maracujá" (R$ 0), "Morango" (R$ 0), "Buriti" (R$ 0), "Cupuaçu" (R$ 0)
7. Adicionar subcategoria: "Itens Adicionais", modo Dinâmico, limite 2
8. Adicionar itens: "Calda de Chocolate" (R$ 2,00), "Jujuba" (R$ 1,50), "Flocos" (R$ 1,00)
9. Salvar
10. **Esperado**: Produto salvo, exibido na lista com badge "Dinâmico" e preço "A partir de R$ 5,00"

### 2. Cliente seleciona produto dinâmico

1. Acessar a página inicial (cardápio)
2. Encontrar "2 Bolas" na categoria "Sorvetes Tradicionais"
3. Clicar no produto
4. **Esperado**: Modal abre com subcategoria "Sabores" (sem preço) e "Itens Adicionais" (com preços)
5. Em Sabores, clicar "+" em "Maracujá" e "Morango" (2 itens — limite atingido)
6. **Esperado**: Botões "+" dos demais sabores desabilitados
7. Em Itens Adicionais, clicar "+" em "Calda de Chocolate"
8. **Esperado**: Item adicionado (gratuito dentro do limite 2)
9. Clicar "+" novamente em "Calda de Chocolate"
10. **Esperado**: Aviso "Você será cobrado por este item. Deseja continuar?"
11. Clicar "Sim"
12. Fechar modal

### 3. Carrinho exibe estrutura pai-filho

1. Após confirmar seleção, abrir carrinho
2. **Esperado**: Exibir:
   ```
   2 Bolas (R$ 5,00)
     ├── Maracujá x1
     ├── Morango x1
     └── Calda de Chocolate x2 (R$ 2,00 cada)
     Total: R$ 9,00
   ```
3. Remover "2 Bolas" do carrinho
4. **Esperado**: Todos os itens filhos removidos junto

### 4. Modo Pago (sem aviso)

1. Criar subcategoria com itens pagos, modo Pago, limite 2
2. Selecionar 2 itens
3. **Esperado**: Sem aviso, itens adicionados diretamente

### 5. Limite 0 (bloqueado)

1. Criar subcategoria com limite 0
2. Abrir modal do produto
3. **Esperado**: Itens visíveis, controles de quantidade desabilitados

### 6. Reordenação

1. No formulário admin, mover subcategoria "Itens Adicionais" para cima de "Sabores"
2. Salvar
3. Abrir modal do cliente
4. **Esperado**: "Itens Adicionais" aparece antes de "Sabores"
