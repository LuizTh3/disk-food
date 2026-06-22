# Pesquisa Técnica: Painel Administrativo — Autenticação, Tema Escuro e Gestão de Pedidos

## Decisões de Arquitetura

### Autenticação do Administrador

**Contexto**: O projeto já utiliza Firebase Auth para clientes (OTP removido na feature 006, agora usa hash de telefone). O painel admin precisa de autenticação separada e mais robusta.

**Decisão**: Usar Firebase Authentication com Email/Password para o administrador.

**Racional**:
- Firebase Auth já está configurado e importado no projeto
- Email/senha é o método padrão para autenticação administrativa
- A persistência `browserLocalPersistence` é segura e gerenciada pelo SDK
- A conta é criada no console do Firebase, não no app (mais seguro)

**Alternativas consideradas**:
- Custom JWT com backend próprio → Overkill para o escopo; Firebase Auth já resolve
- Google OAuth → Requer configuração adicional no console; email/senha é mais simples

### Tema Escuro do Admin

**Contexto**: A interface pública já tem tema escuro (`useTheme.ts` com `localStorage` e classe `dark`). O painel admin usa classes Tailwind hardcoded (`bg-gray-50`, `text-gray-800`) e não reage ao tema.

**Decisão**: Criar hook `useAdminTheme` completamente separado de `useTheme`.

**Racional**:
- Princípio II da Constituição (Separação de Interfaces) exige independência
- O admin pode querer tema escuro enquanto o cardápio público está em tema claro (ou vice-versa)
- Chave separada no localStorage: `diskfood-admin-theme`
- Variáveis CSS separadas (`--admin-*`) evitam conflito com variáveis do tema público

**Implementação**:
- Hook gerencia estado `theme: 'light' | 'dark'`
- Aplica classe `admin-theme` e `dark` no `<html>` quando em contexto admin
- Persiste preferência em `localStorage`
- Respeita `prefers-color-scheme` como fallback inicial

### Contador Sequencial de Pedidos

**Contexto**: Necessário gerar números amigáveis (ex: #1, #2) que resetam semanalmente.

**Decisão**: Documento singleton `config/sequencialPedidos` no Firestore com transaction.

**Racional**:
- Firestore transactions garantem atomicidade e consistência
- Semanal (ISO week) é previsível e fácil de comunicar
- Reset automático sem intervenção manual
- Um único documento é suficiente (baixa concorrência esperada: <100 pedidos/semana)

**Algoritmo**:
```
1. Iniciar transaction
2. Ler config/sequencialPedidos
3. Calcular semanaAtual = getISOWeek(new Date())
4. Se doc.semanaAtual !== semanaAtual:
     doc.semanaAtual = semanaAtual
     doc.ultimoNumero = 0
5. doc.ultimoNumero += 1
6. Commit transaction
7. Retornar doc.ultimoNumero
```

### Listener de Pedidos em Tempo Real

**Contexto**: O admin precisa ver pedidos novos instantaneamente; o cliente precisa ver atualizações de status.

**Decisão**: `onSnapshot` do Firestore em ambos os lados.

**Racional**:
- Firestore real-time listeners são otimizados para este caso de uso
- Evita polling (menos custo e mais rápido)
- O admin usa query sem filtro (`orderBy('createdAt', 'desc')`) para ver todos os pedidos
- O cliente usa query filtrada por `usuarioId` (já existente)

**Otimização**: Para evitar leituras excessivas no admin, considerar limitar a query aos últimos 100 pedidos ou usar paginação em fase futura.

### Comunicação WhatsApp (Admin → Cliente)

**Contexto**: O admin precisa enviar mensagens pré-moldadas ao cliente via WhatsApp.

**Decisão**: Continuar usando links `https://wa.me/{telefone}?text={mensagem}`.

**Racional**:
- É o padrão atual do projeto (interface pública)
- Não requer API oficial do WhatsApp Business (que tem custo)
- O atendente usa o próprio dispositivo/dispositivo do estabelecimento
- Mensagens são pré-moldadas mas editáveis antes do envio

**Formato das mensagens**:
- Texto plano, sem emojis (requisito explícito do usuário)
- Saudação adaptativa (Bom dia/Boa tarde/Boa noite) baseada no horário
- Informações organizadas em blocos (itens, valores, pagamento)
