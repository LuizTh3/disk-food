import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Mesa } from '../../types'
import { useMesas } from '../../hooks/useMesas'
import { MesaList } from '../../components/admin/MesaList'
import { MesaForm } from '../../components/admin/MesaForm'
import { MesaDeleteConfirm } from '../../components/admin/MesaDeleteConfirm'

export function AdminMesasPage() {
  const { mesas, loading, error, create, update, remove } = useMesas()
  const [formAberto, setFormAberto] = useState(false)
  const [mesaEditando, setMesaEditando] = useState<Mesa | null>(null)
  const [mesaExcluindo, setMesaExcluindo] = useState<Mesa | null>(null)

  const identificadoresExistentes = mesas.map((m) => m.identificador.toLowerCase())

  const handleNova = () => {
    setMesaEditando(null)
    setFormAberto(true)
  }

  const handleEditar = (mesa: Mesa) => {
    setMesaEditando(mesa)
    setFormAberto(true)
  }

  const handleSalvar = async (data: Omit<Mesa, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (mesaEditando) {
      await update(mesaEditando.id, data)
    } else {
      await create(data)
    }
  }

  const handleExcluir = async () => {
    if (mesaExcluindo) {
      await remove(mesaExcluindo.id)
      setMesaExcluindo(null)
    }
  }

  if (loading) {
    return <div className="flex justify-center py-12 text-[var(--color-text-secondary)]">Carregando...</div>
  }

  if (error) {
    return <div className="flex justify-center py-12 text-red-600">Erro ao carregar mesas.</div>
  }

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-sora text-xl font-bold text-[var(--color-text-primary)]">
          Gerenciar Mesas
        </h1>
        <button
          onClick={handleNova}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-primary)] text-white font-medium hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          Nova Mesa
        </button>
      </div>

      <MesaList
        mesas={mesas}
        onEditar={handleEditar}
        onExcluir={setMesaExcluindo}
      />

      {formAberto && (
        <MesaForm
          mesa={mesaEditando}
          existentes={identificadoresExistentes}
          onFechar={() => { setFormAberto(false); setMesaEditando(null) }}
          onSalvar={handleSalvar}
        />
      )}

      <MesaDeleteConfirm
        mesa={mesaExcluindo}
        temPedidosAtivos={false}
        onFechar={() => setMesaExcluindo(null)}
        onConfirmar={handleExcluir}
      />
    </div>
  )
}
