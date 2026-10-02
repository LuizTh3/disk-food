import { useState, useEffect } from 'react'
import { useUserStore } from '../../store/userStore'
import { validarNome, validarContato } from '../../utils/validators'
import { criarEnderecoEntrega } from '../../utils/address'
import { aplicarMascaraTelefone, extrairDigitosTelefone, formatarCelularE164 } from '../../utils/formatters'

export function PerfilForm() {
  const { usuario, atualizarPerfil } = useUserStore()
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [bairro, setBairro] = useState('')
  const [logradouro, setLogradouro] = useState('')
  const [numero, setNumero] = useState('')
  const [referencia, setReferencia] = useState('')
  const [erros, setErros] = useState<Record<string, string>>({})
  const [salvo, setSalvo] = useState(false)

  useEffect(() => {
    if (usuario) {
      setNome(usuario.nome || '')
      const digitos = extrairDigitosTelefone((usuario.telefone || '').replace(/^\+55/, ''))
      setTelefone(aplicarMascaraTelefone(digitos))
      setBairro(usuario.endereco?.bairro ?? '')
      setLogradouro(usuario.endereco?.logradouro ?? '')
      setNumero(usuario.endereco?.numero ?? '')
      setReferencia(usuario.endereco?.referencia ?? '')
    }
  }, [usuario])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSalvo(false)

    const novosErros: Record<string, string> = {}
    const erroNome = validarNome(nome)
    const erroContato = validarContato(telefone)

    if (erroNome) novosErros.nome = erroNome
    if (erroContato) novosErros.contato = erroContato

    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) return

    const telefoneE164 = formatarCelularE164(telefone)

    atualizarPerfil({
      nome,
      telefone: telefoneE164,
      endereco: bairro || logradouro || numero
        ? criarEnderecoEntrega(logradouro, numero, bairro, referencia)
        : undefined,
    })

    setSalvo(true)
    setTimeout(() => setSalvo(false), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-4">
      <div>
        <label htmlFor="nome" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Nome
        </label>
        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          aria-required="true"
          aria-describedby={erros.nome ? 'erro-nome' : undefined}
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none transition-colors"
        />
        {erros.nome && (
          <p id="erro-nome" role="alert" className="mt-1 text-sm text-red-600">{erros.nome}</p>
        )}
      </div>

      <div>
        <label htmlFor="contato" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Número de Contato
        </label>
        <input
          id="contato"
          type="tel"
          value={telefone}
          onChange={(e) => {
            const digitos = extrairDigitosTelefone(e.target.value)
            setTelefone(aplicarMascaraTelefone(digitos))
          }}
          placeholder="68 99999-9999"
          maxLength={13}
          aria-required="true"
          aria-describedby={erros.contato ? 'erro-contato' : undefined}
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none transition-colors"
        />
        {erros.contato && (
          <p id="erro-contato" role="alert" className="mt-1 text-sm text-red-600">{erros.contato}</p>
        )}
      </div>

      <div>
        <label htmlFor="bairro" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Bairro
        </label>
        <input
          id="bairro"
          type="text"
          value={bairro}
          onChange={(e) => setBairro(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="logradouro" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Logradouro
        </label>
        <input
          id="logradouro"
          type="text"
          value={logradouro}
          onChange={(e) => setLogradouro(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="numero" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Número
        </label>
        <input
          id="numero"
          type="text"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="referencia" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
          Ponto de Referência
        </label>
        <input
          id="referencia"
          type="text"
          value={referencia}
          onChange={(e) => setReferencia(e.target.value)}
          placeholder="Próximo a..."
          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none transition-colors"
        />
      </div>

      {salvo && (
        <p role="status" className="text-sm text-green-600 font-medium">
          Dados salvos com sucesso!
        </p>
      )}

      <button
        type="submit"
        className="w-full py-3 px-6 rounded-lg bg-[var(--color-primary)] text-white font-semibold hover:opacity-90 transition-opacity"
      >
        Salvar alterações
      </button>
    </form>
  )
}
