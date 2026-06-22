import { useState, useEffect } from 'react'
import { usuarioService } from '../services/usuarioService'
import { useUserStore } from '../store/userStore'
import { Usuario } from '../types'
import { aplicarMascaraTelefone, extrairDigitosTelefone } from '../utils/formatters'
import { validarNome, validarCelular } from '../utils/validators'

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: (usuario: Usuario) => void
  redirectTo?: string
}

export function LoginModal({ isOpen, onClose, onSuccess }: LoginModalProps) {
  const [nome, setNome] = useState('')
  const [celular, setCelular] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setNome('')
      setCelular('')
      setErro('')
      setEnviando(false)
    }
  }, [isOpen])

  const handleCelularChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitos = extrairDigitosTelefone(e.target.value)
    const mascarado = aplicarMascaraTelefone(digitos)
    setCelular(mascarado)
  }

  const handleEntrar = async () => {
    setErro('')

    const erroNome = validarNome(nome)
    if (erroNome) {
      setErro(erroNome)
      return
    }

    const erroCelular = validarCelular(celular)
    if (erroCelular) {
      setErro(erroCelular)
      return
    }

    setEnviando(true)
    try {
      const digitos = extrairDigitosTelefone(celular)
      const telefoneE164 = `+55${digitos}`
      const perfil = await usuarioService.loginOuCriarPerfil(nome.trim(), telefoneE164)
      useUserStore.getState().login(perfil)
      onSuccess?.(perfil)
      onClose()
    } catch (e: any) {
      setErro(e.message || 'Erro ao salvar seus dados. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-300"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="relative w-full max-w-md mx-4 p-6 rounded-2xl bg-[var(--color-background)] shadow-2xl animate-in zoom-in-95 fade-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[var(--color-border)] transition-colors"
          aria-label="Fechar modal"
        >
          <svg className="w-5 h-5 text-[var(--color-text-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="space-y-6">
          <div>
            <h2 id="login-modal-title" className="text-xl font-bold text-[var(--color-text-primary)]">
              Identifique-se
            </h2>
            <p className="text-sm text-[var(--color-text-secondary)] mt-1">
              Informe seus dados para salvar seu histórico de pedidos
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="login-nome" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
                Nome completo <span className="text-red-500">*</span>
              </label>
              <input
                id="login-nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome completo"
                aria-required="true"
                className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
              />
            </div>

            <div>
              <label htmlFor="login-celular" className="block text-sm font-medium text-[var(--color-text-primary)] mb-1">
                Celular <span className="text-red-500">*</span>
              </label>
              <input
                id="login-celular"
                type="tel"
                value={celular}
                onChange={handleCelularChange}
                placeholder="(00) 00000-0000"
                aria-required="true"
                className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-colors"
              />
            </div>
          </div>

          {erro && (
            <div role="alert" className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {erro}
            </div>
          )}

          <button
            onClick={handleEntrar}
            disabled={enviando}
            className="w-full py-3 px-4 rounded-xl font-semibold text-white bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {enviando ? 'Salvando...' : 'Continuar'}
          </button>
        </div>
      </div>
    </div>
  )
}
