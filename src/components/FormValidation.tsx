import { AlertCircle } from 'lucide-react'

interface FormValidationProps {
  error?: string
  id?: string
}

export function FormValidation({ error, id }: FormValidationProps) {
  if (!error) return null

  return (
    <div
      id={id}
      role="alert"
      className="flex items-center gap-1 mt-1 text-sm text-red-500 animate-in fade-in slide-in-from-top-1 duration-200"
    >
      <AlertCircle className="w-4 h-4 flex-shrink-0" />
      <span>{error}</span>
    </div>
  )
}
