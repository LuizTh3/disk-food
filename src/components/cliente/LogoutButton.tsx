import { LogOut } from 'lucide-react'
import { useState } from 'react'
import { useUserStore } from '../../store/userStore'
import { LogoutConfirmModal } from './LogoutConfirmModal'

export function LogoutButton() {
  const [modalAberto, setModalAberto] = useState(false)
  const logout = useUserStore((state) => state.logout)

  const handleConfirmar = () => {
    logout()
    setModalAberto(false)
  }

  return (
    <>
      <button
        onClick={() => setModalAberto(true)}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 text-red-600 font-medium transition-colors text-left"
      >
        <LogOut className="w-5 h-5" />
        <span>Sair</span>
      </button>

      <LogoutConfirmModal
        aberto={modalAberto}
        onFechar={() => setModalAberto(false)}
        onConfirmar={handleConfirmar}
      />
    </>
  )
}
