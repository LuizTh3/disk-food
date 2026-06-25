import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { PerfilForm } from '../components/cliente/PerfilForm'

export default function PerfilPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <div className="mx-auto max-w-3xl w-full min-w-[340px]">
        <header className="bg-[var(--color-card-bg)] shadow-sm transition-colors duration-300">
          <div className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 rounded-lg hover:bg-[var(--color-placeholder-bg)] transition-colors"
              aria-label="Voltar"
            >
              <ArrowLeft className="w-6 h-6 text-[var(--color-primary)]" />
            </button>
            <h1 className="font-sora text-xl font-bold text-[var(--color-text-primary)]">
              Meu Perfil
            </h1>
          </div>
        </header>

        <div className="py-6">
          <PerfilForm />
        </div>
      </div>
    </div>
  )
}
