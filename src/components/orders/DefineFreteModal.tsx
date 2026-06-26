import { useState } from 'react'
import { X } from 'lucide-react'

interface DefineFreteModalProps {
  aberto: boolean
  onFechar: () => void
  onConfirmar: (valor: number) => void
}

export function DefineFreteModal({ aberto, onFechar, onConfirmar }: DefineFreteModalProps) {
  const [valor, setValor] = useState('')
  const [erro, setErro] = useState('')

  const handleSalvar = () => {
    const numerico = parseFloat(valor.replace(',', '.'))
    if (isNaN(numerico) || numerico < 0) {
      setErro('O valor do frete deve ser maior ou igual a R$ 0,00')
      return
    }
    onConfirmar(numerico)
  }

  if (!aberto) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onFechar} />
      <div className="relative w-full max-w-sm bg-[var(--admin-surface)] border border-[var(--admin-border)] rounded-2xl shadow-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[var(--admin-text)]">Definir Frete</h2>
          <button onClick={onFechar} aria-label="Fechar" className="p-1 rounded-lg hover:bg-[var(--admin-border)]">
            <X className="w-5 h-5 text-[var(--admin-text-secondary)]" />
          </button>
        </div>
        <p className="text-sm text-[var(--admin-text-secondary)] mb-4">
          Informe o valor do frete para entrega. Deixe em branco ou 0,00 para frete grátis.
        </p>
        <div className="mb-4">
          <label htmlFor="frete-valor" className="block text-sm font-medium text-[var(--admin-text)] mb-1">
            Valor do frete
          </label>
          <input
            id="frete-valor"
            type="text"
            value={valor}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^0-9,]/g, '')
              setValor(raw)
              setErro('')
            }}
            placeholder="0,00"
            aria-describedby={erro ? 'frete-valor-erro' : undefined}
            className="w-full px-3 py-2.5 rounded-lg border border-[var(--admin-border)] bg-[var(--admin-bg)] text-[var(--admin-text)] placeholder:text-[var(--admin-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-primary)] transition-colors"
          />
          {erro && (
            <p id="frete-valor-erro" role="alert" className="text-sm text-red-500 mt-1">{erro}</p>
          )}
        </div>
        <div className="flex gap-2 justify-end">
          <button
            onClick={onFechar}
            className="px-4 py-2 rounded-lg text-sm font-medium text-[var(--admin-text-secondary)] bg-[var(--admin-border)] hover:bg-[var(--admin-text-secondary)] hover:text-white transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSalvar}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
          >
            Confirmar frete
          </button>
        </div>
      </div>
    </div>
  )
}
