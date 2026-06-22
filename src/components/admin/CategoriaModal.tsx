import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Categoria } from '../../types'
import { validarNome, validarOrdem } from '../../utils/validators'
import { categoriaService } from '../../services/categoriaService'

interface CategoriaModalProps {
  categoria?: Categoria | null
  onClose: () => void
  onSave: (data: Omit<Categoria, 'id'>) => void
}

export const CategoriaModal: React.FC<CategoriaModalProps> = ({ categoria, onClose, onSave }) => {
  const [nome, setNome] = useState('')
  const [ordem, setOrdem] = useState('')
  const [erros, setErros] = useState<Record<string, string>>({})
  const [salvando, setSalvando] = useState(false)

  useEffect(() => {
    if (categoria) {
      setNome(categoria.nome)
      setOrdem(String(categoria.ordem))
    } else {
      setNome('')
      setOrdem('')
    }
    setErros({})
  }, [categoria])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErros({})

    const novosErros: Record<string, string> = {}
    const erroNome = validarNome(nome)
    if (erroNome) novosErros.nome = erroNome
    const erroOrdem = validarOrdem(Number(ordem))
    if (erroOrdem) novosErros.ordem = erroOrdem

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros)
      return
    }

    const ordemNum = Number(ordem)
    const isDuplicate = await categoriaService.isOrderTaken(ordemNum, categoria?.id)
    if (isDuplicate) {
      setErros({ ordem: 'Esta ordem já está em uso.' })
      return
    }

    setSalvando(true)
    onSave({ nome, ordem: ordemNum })
    setSalvando(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">
            {categoria ? 'Editar Categoria' : 'Nova Categoria'}
          </h3>
          <button onClick={onClose} aria-label="Fechar" className="p-1 hover:bg-gray-100 rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label htmlFor="cat-nome" className="block text-sm font-medium text-gray-700 mb-1">
              Nome *
            </label>
            <input
              id="cat-nome"
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              aria-required="true"
              aria-describedby={erros.nome ? 'erro-cat-nome' : undefined}
            />
            {erros.nome && (
              <p id="erro-cat-nome" className="mt-1 text-sm text-red-600" role="alert">{erros.nome}</p>
            )}
          </div>

          <div>
            <label htmlFor="cat-ordem" className="block text-sm font-medium text-gray-700 mb-1">
              Ordem de exibição *
            </label>
            <input
              id="cat-ordem"
              type="number"
              value={ordem}
              onChange={(e) => setOrdem(e.target.value)}
              min={1}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              aria-required="true"
              aria-describedby={erros.ordem ? 'erro-cat-ordem' : undefined}
            />
            {erros.ordem && (
              <p id="erro-cat-ordem" className="mt-1 text-sm text-red-600" role="alert">{erros.ordem}</p>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={salvando}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {salvando ? 'Salvando...' : 'Salvar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CategoriaModal
