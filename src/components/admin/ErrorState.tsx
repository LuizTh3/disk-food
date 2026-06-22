import React from 'react'
import { AlertCircle, RefreshCw } from 'lucide-react'

interface ErrorStateProps {
  mensagem: string
  onRetry?: () => void
}

export const ErrorState: React.FC<ErrorStateProps> = ({ mensagem, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <AlertCircle className="w-12 h-12 text-red-400 mb-4" aria-hidden="true" />
      <p className="text-sm text-red-400 mb-4" role="alert">
        {mensagem}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--admin-primary)] text-white rounded-lg hover:bg-[var(--admin-primary-hover)] transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Tentar novamente
        </button>
      )}
    </div>
  )
}

export default ErrorState
