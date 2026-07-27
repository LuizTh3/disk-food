import { useState } from 'react'

interface FreightEditorProps {
  valorAtual: number
  freteDefinido?: boolean
  onSalvar: (novoValor: number) => void
  onCancelar: () => void
}

export function FreightEditor({ valorAtual, freteDefinido = true, onSalvar, onCancelar }: FreightEditorProps) {
  const [valor, setValor] = useState(freteDefinido && valorAtual > 0 ? valorAtual.toFixed(2).replace('.', ',') : '')
  const [erro, setErro] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9,]/g, '')
    setValor(raw)
    setErro('')
  }

  const handleSalvar = () => {
    const numerico = parseFloat(valor.replace(',', '.'))
    if (isNaN(numerico) || numerico < 0) {
      setErro('O valor do frete deve ser maior ou igual a R$ 0,00')
      return
    }
    onSalvar(numerico)
  }

  const textoFreteAtual = !freteDefinido
    ? 'Frete: A definir'
    : valorAtual === 0
    ? 'Frete: Grátis'
    : `Frete atual: R$ ${valorAtual.toFixed(2).replace('.', ',')}`

  return (
    <div className="border-t border-[var(--admin-border)] pt-4">
      <label
        htmlFor="frete-editor-input"
        className="block text-sm font-medium text-[var(--admin-text)] mb-2"
      >
        {textoFreteAtual}
      </label>
      <div className="flex gap-2">
        <input
          id="frete-editor-input"
          type="text"
          value={valor}
          onChange={handleChange}
          placeholder="0,00"
          aria-label="Novo valor do frete"
          aria-required="true"
          aria-describedby={erro ? 'frete-editor-erro' : undefined}
          className="flex-1 px-3 py-2 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-primary)]"
        />
        <button
          onClick={handleSalvar}
          className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
        >
          Salvar
        </button>
        <button
          onClick={onCancelar}
          className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
        >
          Cancelar
        </button>
      </div>
      {erro && (
        <p id="frete-editor-erro" role="alert" className="text-sm text-red-500 mt-1">
          {erro}
        </p>
      )}
    </div>
  )
}
