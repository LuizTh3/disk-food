import React from 'react'
import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  titulo: string
  descricao: string
  acao?: React.ReactNode
}

export const EmptyState: React.FC<EmptyStateProps> = ({ titulo, descricao, acao }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <Inbox className="w-12 h-12 text-gray-400 mb-4" aria-hidden="true" />
      <h3 className="text-lg font-semibold text-gray-700 mb-2">{titulo}</h3>
      <p className="text-sm text-gray-500 mb-4">{descricao}</p>
      {acao && <div>{acao}</div>}
    </div>
  )
}

export default EmptyState
