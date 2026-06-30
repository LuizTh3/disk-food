let ctx: AudioContext | null = null
let buffer: AudioBuffer | null = null
let carregando = false

async function carregarAudio(): Promise<void> {
  if (buffer || carregando) return
  carregando = true
  try {
    const response = await fetch('/songs/pedido.mp3')
    const arrayBuffer = await response.arrayBuffer()
    if (ctx) {
      buffer = await ctx.decodeAudioData(arrayBuffer)
    }
  } catch {
    // falha ao carregar ou decodificar o áudio
  } finally {
    carregando = false
  }
}

export function primeAudio(): void {
  const AudioCtxClass = window.AudioContext ||
    (window as { webkitAudioContext?: new () => AudioContext }).webkitAudioContext
  if (!AudioCtxClass) return

  if (!ctx) {
    ctx = new AudioCtxClass()
  }
  if (ctx.state === 'suspended') {
    ctx.resume()
  }

  carregarAudio()

  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission()
  }
}

export function audioPermitido(): boolean {
  return ctx?.state === 'running'
}

export function tocarPedidoMp3(): void {
  if (!ctx || ctx.state !== 'running') return
  if (!buffer) return

  try {
    const source = ctx.createBufferSource()
    source.buffer = buffer
    source.connect(ctx.destination)
    source.start()
  } catch {
    // falha ao reproduzir áudio
  }
}

export function notificarPedido(numeroPedido: number | string): void {
  if (!('Notification' in window)) return
  if (Notification.permission !== 'granted') return

  try {
    new Notification('Novo pedido!', {
      body: `Pedido #${numeroPedido} aguardando confirmação.`,
      tag: 'diskfood-novo-pedido',
    })
  } catch {
    // falha ao criar notificação
  }
}
