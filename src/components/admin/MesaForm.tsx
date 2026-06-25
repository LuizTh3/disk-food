import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Mesa } from '../../types'
import { validarIdentificadorMesa } from '../../utils/validators'

interface MesaFormProps {
  mesa?: Mesa | null
  existentes: string[]
  onFechar: () => void
  onSalvar: (data: Omit<Mesa, 'id' | 'createdAt' | 'updatedAt'>) => void
}

export function MesaForm({ mesa, existentes, onFechar, onSalvar }: MesaFormProps) {
  const [identificador, setIdentificador] = useState('')
  const [ordem, setOrdem] = useState('')
  const [erros, setErros] = useState<Record<string, string>>({})
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    if (mesa) {
      setIdentificador(mesa.identificador)
      setOrdem(String(mesa.ordem))
    }
  }, [mesa])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSalvando(true)

    const novosErros: Record<string, string> = {}

    const existentesFiltrados = mesa
      ? existentes.filter((e) => e !== mesa.identificador.toLowerCase())
      : existentes

    const erroId = validarIdentificadorMesa(identificador, existentesFiltrados)
    if (erroId) novosErros.identificador = erroId

    const ordemNum = parseInt(ordem, 10)
    if (isNaN(ordemNum) || ordemNum < 0) {
      novosErros.ordem = 'Informe uma ordem válida (número positivo).'
    }

    setErros(novosErros)
    if (Object.keys(novosErros).length > 0) {
      setSalvando(false)
      return
    }

    await onSalvar({ identificador: identificador.trim(), ordem: ordemNum })
    setSalvando(false)
    onFechar()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onFechar} />
      <div className="relative bg-[var(--color-card-bg)] rounded-2xl shadow-2xl p-6 mx-4 max-w-md w-full">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-sora text-lg font-bold text-[var(--color-text-primary)]">
            {mesa ? 'Editar Mesa' : 'Nova Mesa'}
          </h3>
          <button onClick={onFechar} className="p-1 rounded-lg hover:bg-[var(--color-placeholder-bg)]" aria-label="Fechar">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="identificador" className="block text-sm font-medium mb-1">
              Nome ou Número da Mesa
            </label>
            <input
              id="identificador"
              type="text"
              value={identificador}
              onChange={(e) => setIdentificador(e.target.value)}
              aria-required="true"
              aria-describedby={erros.identificador ? 'erro-identificador' : undefined}
              className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none"
            />
            {erros.identificador && (
              <p id="erro-identificador" role="alert" className="mt-1 text-sm text-red-600">{erros.identificador}</p>
            )}
          </div>

          <div>
            <label htmlFor="ordem" className="block text-sm font-medium mb-1">
              Ordem de Exibição
            </label>
            <input
              id="ordem"
              type="number"
              min="0"
              value={ordem}
              onChange={(e) => setOrdem(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent outline-none"
            />
            {erros.ordem && (
              <p role="alert" className="mt-1 text-sm text-red-600">{erros.ordem}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={salvando}
            className="w-full py-3 px-6 rounded-lg bg-[var(--color-primary)] text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {salvando ? 'Salvando...' : 'Salvar'}
          </button>
        </form>
      </div>
    </div>
  )
}
