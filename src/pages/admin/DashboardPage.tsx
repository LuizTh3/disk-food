import { useState, useMemo } from 'react'
import {
  LayoutDashboard,
  TrendingUp,
  ShoppingBag,
  DollarSign,
  Eye,
  EyeOff,
  Download,
  UtensilsCrossed,
  ClipboardList,
  Percent,
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import { PDFDownloadLink } from '@react-pdf/renderer'
import { useDashboardData } from '../../hooks/admin/useDashboardData'
import { DashboardFilters } from '../../components/admin/DashboardFilters'
import { DashboardPDF } from '../../components/admin/DashboardPDF'
import { LoadingState } from '../../components/admin/LoadingState'

const CORES_STATUS: Record<string, string> = {
  aguardando: '#f59e0b',
  em_preparo: '#3b82f6',
  saiu_para_entrega: '#8b5cf6',
  entregue_finalizado: '#10b981',
  cancelado: '#ef4444',
}

const CORES_TIPO = ['#2563eb', '#10b981']

function formatarMoeda(valor: number): string {
  return `R$ ${valor.toFixed(2).replace('.', ',')}`
}

export function DashboardPage() {
  const [dataInicio, setDataInicio] = useState<Date | undefined>(undefined)
  const [dataFim, setDataFim] = useState<Date | undefined>(undefined)
  const [mostrarRenda, setMostrarRenda] = useState(true)

  const { data, loading } = useDashboardData(dataInicio, dataFim)

  const dadosStatusGrafico = useMemo(
    () =>
      data.pedidosPorStatus
        .filter((s) => s.status !== 'todos')
        .map((s) => ({
          name: statusLabel(s.status),
          value: s.quantidade,
          color: CORES_STATUS[s.status] || '#6b7280',
        })),
    [data.pedidosPorStatus]
  )

  const dadosTipoGrafico = useMemo(
    () =>
      data.pedidosPorTipo.map((t) => ({
        name: t.tipo === 'mesa' ? 'Mesa' : 'Delivery',
        quantidade: t.quantidade,
        total: t.total,
      })),
    [data.pedidosPorTipo]
  )

  const dadosItensGrafico = useMemo(
    () =>
      data.itensMaisPedidos.slice(0, 6).map((item) => ({
        name: item.nome.length > 18 ? item.nome.slice(0, 16) + '...' : item.nome,
        quantidade: item.quantidade,
      })),
    [data.itensMaisPedidos]
  )

  if (loading) return <LoadingState />

  const totalVendas = data.pedidosPorStatus.find((s) => s.status === 'entregue_finalizado')?.quantidade ?? 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <LayoutDashboard className="w-6 h-6 text-[var(--admin-primary)]" />
          <h1 className="text-2xl font-bold text-[var(--admin-text)]">Dashboard</h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMostrarRenda(!mostrarRenda)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--admin-border)] text-sm text-[var(--admin-text-secondary)] hover:bg-[var(--admin-border)] transition-colors"
            aria-label={mostrarRenda ? 'Ocultar valores' : 'Mostrar valores'}
          >
            {mostrarRenda ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span className="hidden sm:inline">{mostrarRenda ? 'Ocultar' : 'Mostrar'}</span>
          </button>
          <PDFDownloadLink
            document={
              <DashboardPDF
                data={data}
                dataInicio={dataInicio}
                dataFim={dataFim}
                mostrarRenda={mostrarRenda}
              />
            }
            fileName={`relatorio-dashboard-${new Date().toISOString().split('T')[0]}.pdf`}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--admin-primary)] text-white text-sm hover:bg-[var(--admin-primary-hover)] transition-colors"
          >
            {({ loading: pdfLoading }) => (
              <>
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {pdfLoading ? 'Gerando...' : 'Exportar PDF'}
                </span>
              </>
            )}
          </PDFDownloadLink>
        </div>
      </div>

      <DashboardFilters
        dataInicio={dataInicio}
        dataFim={dataFim}
        onDataInicioChange={setDataInicio}
        onDataFimChange={setDataFim}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card
          icon={<ShoppingBag className="w-5 h-5" />}
          label="Pedidos no período"
          value={data.totalPedidos}
          cor="text-blue-500"
          bgCor="bg-blue-50 dark:bg-blue-900/20"
        />
        <Card
          icon={<ClipboardList className="w-5 h-5" />}
          label="Finalizados (mês)"
          value={data.pedidosFinalizadosMes}
          cor="text-emerald-500"
          bgCor="bg-emerald-50 dark:bg-emerald-900/20"
        />
        <Card
          icon={<DollarSign className="w-5 h-5" />}
          label="Renda Mensal"
          value={mostrarRenda ? formatarMoeda(data.rendaMensal) : '••••••'}
          cor="text-purple-500"
          bgCor="bg-purple-50 dark:bg-purple-900/20"
        />
        <Card
          icon={<TrendingUp className="w-5 h-5" />}
          label="Ticket Médio"
          value={mostrarRenda ? formatarMoeda(data.ticketMedio) : '••••••'}
          cor="text-orange-500"
          bgCor="bg-orange-50 dark:bg-orange-900/20"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-6">
          <div className="flex items-center gap-2 mb-4">
            <ClipboardList className="w-5 h-5 text-[var(--admin-primary)]" />
            <h2 className="text-lg font-semibold text-[var(--admin-text)]">Pedidos por Status</h2>
          </div>
          {dadosStatusGrafico.length > 0 && totalVendas > 0 ? (
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={dadosStatusGrafico}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {dadosStatusGrafico.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--admin-surface)',
                      border: '1px solid var(--admin-border)',
                      borderRadius: '8px',
                      color: 'var(--admin-text)',
                      fontSize: '13px',
                    }}
                    itemStyle={{ color: 'var(--admin-text-secondary)' }}
                    labelStyle={{ color: 'var(--admin-text)', fontWeight: 600 }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-3 justify-center">
                {dadosStatusGrafico.map((entry) => (
                  <div key={entry.name} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: entry.color }}
                    />
                    <span className="text-xs text-[var(--admin-text-secondary)]">
                      {entry.name}: {entry.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm text-[var(--admin-text-secondary)] text-center py-8">
              Nenhum pedido no período
            </p>
          )}
        </div>

        <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-6">
          <div className="flex items-center gap-2 mb-4">
            <UtensilsCrossed className="w-5 h-5 text-[var(--admin-primary)]" />
            <h2 className="text-lg font-semibold text-[var(--admin-text)]">Pedidos por Tipo</h2>
          </div>
          {dadosTipoGrafico.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={dadosTipoGrafico}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border)" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--admin-text-secondary)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'var(--admin-text-secondary)' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--admin-surface)',
                    border: '1px solid var(--admin-border)',
                    borderRadius: '8px',
                    color: 'var(--admin-text)',
                    fontSize: '13px',
                  }}
                  itemStyle={{ color: 'var(--admin-text-secondary)' }}
                  labelStyle={{ color: 'var(--admin-text)', fontWeight: 600 }}
                />
                <Bar dataKey="quantidade" radius={[6, 6, 0, 0]}>
                  {dadosTipoGrafico.map((_, i) => (
                    <Cell key={i} fill={CORES_TIPO[i % CORES_TIPO.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-[var(--admin-text-secondary)] text-center py-8">
              Nenhum pedido no período
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-6">
          <div className="flex items-center gap-2 mb-4">
            <ShoppingBag className="w-5 h-5 text-[var(--admin-primary)]" />
            <h2 className="text-lg font-semibold text-[var(--admin-text)]">Itens Mais Pedidos</h2>
          </div>
          {dadosItensGrafico.length > 0 ? (
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={dadosItensGrafico}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--admin-border)" />
                <XAxis type="number" tick={{ fontSize: 12, fill: 'var(--admin-text-secondary)' }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 11, fill: 'var(--admin-text-secondary)' }}
                  width={100}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--admin-surface)',
                    border: '1px solid var(--admin-border)',
                    borderRadius: '8px',
                    color: 'var(--admin-text)',
                    fontSize: '13px',
                  }}
                  itemStyle={{ color: 'var(--admin-text-secondary)' }}
                  labelStyle={{ color: 'var(--admin-text)', fontWeight: 600 }}
                />
                <Bar dataKey="quantidade" fill="#2563eb" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-sm text-[var(--admin-text-secondary)] text-center py-8">
              Nenhum pedido no período
            </p>
          )}
        </div>

        <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-6">
          <div className="flex items-center gap-2 mb-4">
            <Percent className="w-5 h-5 text-[var(--admin-primary)]" />
            <h2 className="text-lg font-semibold text-[var(--admin-text)]">Resumo Financeiro</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-[var(--admin-border)]">
              <span className="text-sm text-[var(--admin-text-secondary)]">Total de Vendas (período)</span>
              <span className="text-sm font-semibold text-[var(--admin-text)]">{totalVendas}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-[var(--admin-border)]">
              <span className="text-sm text-[var(--admin-text-secondary)]">Renda Mensal</span>
              <span className="text-sm font-semibold text-[var(--admin-text)]">
                {mostrarRenda ? formatarMoeda(data.rendaMensal) : '••••••'}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-[var(--admin-border)]">
              <span className="text-sm text-[var(--admin-text-secondary)]">Renda Total (período)</span>
              <span className="text-sm font-semibold text-[var(--admin-text)]">
                {mostrarRenda ? formatarMoeda(data.rendaTotal) : '••••••'}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-[var(--admin-border)]">
              <span className="text-sm text-[var(--admin-text-secondary)]">Ticket Médio</span>
              <span className="text-sm font-semibold text-[var(--admin-text)]">
                {mostrarRenda ? formatarMoeda(data.ticketMedio) : '••••••'}
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-[var(--admin-text-secondary)]">Renda por Tipo</span>
              <div className="text-right">
                {dadosTipoGrafico.map((t) => (
                  <div key={t.name} className="text-sm text-[var(--admin-text)]">
                    <span className="font-medium">{t.name}:</span>{' '}
                    {mostrarRenda ? formatarMoeda(t.total) : '••••••'}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Card({
  icon,
  label,
  value,
  cor,
  bgCor,
}: {
  icon: React.ReactNode
  label: string
  value: string | number
  cor: string
  bgCor: string
}) {
  return (
    <div className="bg-[var(--admin-surface)] rounded-xl border border-[var(--admin-border)] p-5">
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-xl ${bgCor}`}>
          <div className={cor}>{icon}</div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-[var(--admin-text-secondary)] truncate">{label}</p>
          <p className="text-xl font-bold text-[var(--admin-text)] mt-1 truncate">{value}</p>
        </div>
      </div>
    </div>
  )
}

function statusLabel(status: string): string {
  const labels: Record<string, string> = {
    aguardando: 'Aguardando',
    em_preparo: 'Em Preparo',
    saiu_para_entrega: 'Saiu p/ Entrega',
    entregue_finalizado: 'Entregue/Finalizado',
    cancelado: 'Cancelado',
  }
  return labels[status] || status
}
