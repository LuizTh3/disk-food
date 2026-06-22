import React from 'react'

interface LoadingStateProps {
  mensagem?: string
}

export const LoadingState: React.FC<LoadingStateProps> = ({ mensagem = 'Carregando...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div
        className="w-8 h-8 border-4 border-[var(--admin-border)] border-t-[var(--admin-primary)] rounded-full animate-spin mb-4"
        role="status"
        aria-label="Carregando"
      />
      <p className="text-sm text-[var(--admin-text-secondary)]">{mensagem}</p>
    </div>
  )
}

export default LoadingState
