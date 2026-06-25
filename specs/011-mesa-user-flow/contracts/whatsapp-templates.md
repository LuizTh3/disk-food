# Contratos: Templates WhatsApp

## Mensagem "Cliente" — Pedido Mesa

**Quando**: Admin clica em "Cliente" em pedido Mesa com status `em_preparo`.

**Template**:
```
*Pedido Recebido!* ✅

Olá [nomeCliente]!

Seu pedido na *Mesa [mesaIdentificador]* foi recebido com sucesso!

*[N]x [item]* — *R$ [valor]*
...

*Total: R$ [total]*

Em breve estaremos levando seu pedido! 🍽️
```

**Mecanismo**: Abrir `https://wa.me/[numeroContato]?text=[encoded template]`

---

## Mensagem "Entrar em Contato" — Pedido Mesa

**Quando**: Admin clica em "Entrar em Contato" para um pedido Mesa.

**Template** (mesmo do delivery):
```
Olá [nomeCliente]!

Aqui é da [nomeEstabelecimento] sobre o seu pedido na Mesa [mesaIdentificador]:

*[N]x [item]* — *R$ [valor]*
...

*Total: R$ [total]*

Qualquer dúvida estamos à disposição!
```

---

## Mensagens Delivery (mantidas)

### "Entrar em Contato" (Delivery)
Itens detalhados com valores, total, sem informações extras.

### "Cliente" (Delivery — em_preparo)
Confirmação de recebimento + itens + pagamento + endereço + referência.

### "Cliente" (Delivery — saiu_para_entrega)
"Oba, [nome]! O seu pedido já saiu para entrega!"

### "Cliente" (Delivery — pronto_para_retirada)
"Oba, [nome]! O seu pedido já está pronto para retirada!"

**Nota**: Os status `pronto_para_retirada` e `retirado` serão removidos junto com a modalidade "Retirada". As mensagens correspondentes também devem ser removidas ou adaptadas.
