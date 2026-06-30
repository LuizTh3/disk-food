import React from 'react'
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer'
import { DashboardData } from '../../hooks/admin/useDashboardData'

Font.register({
  family: 'Helvetica',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/helvetica/9/Helvetica.ttf', fontWeight: 'normal' },
    { src: 'https://fonts.gstatic.com/s/helvetica/9/Helvetica-Bold.ttf', fontWeight: 'bold' },
  ],
})

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 10,
    color: '#111827',
  },
  header: {
    marginBottom: 24,
    borderBottom: '2 solid #2563eb',
    paddingBottom: 12,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
  },
  periodo: {
    fontSize: 10,
    color: '#6b7280',
    marginTop: 4,
  },
  secao: {
    marginBottom: 20,
  },
  secaoTitulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#2563eb',
    marginBottom: 8,
    borderBottom: '1 solid #e5e7eb',
    paddingBottom: 4,
  },
  cartoesWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  cartao: {
    padding: 10,
    border: '1 solid #e5e7eb',
    borderRadius: 4,
    width: '48%',
  },
  cartaoLabel: {
    fontSize: 8,
    color: '#6b7280',
    marginBottom: 2,
  },
  cartaoValor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  tabela: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: 4,
  },
  tabelaHeader: {
    flexDirection: 'row',
    backgroundColor: '#f9fafb',
    borderBottom: '1 solid #e5e7eb',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  tabelaLinha: {
    flexDirection: 'row',
    borderBottom: '1 solid #e5e7eb',
    paddingVertical: 5,
    paddingHorizontal: 8,
  },
  colNome: { width: '50%' },
  colQtd: { width: '25%', textAlign: 'center' },
  colTotal: { width: '25%', textAlign: 'right' },
  colLabel: { fontSize: 8, color: '#6b7280', fontWeight: 'bold' },
  colValor: { fontSize: 9, color: '#111827' },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: 'center',
    fontSize: 8,
    color: '#9ca3af',
    borderTop: '1 solid #e5e7eb',
    paddingTop: 8,
  },
})

function formatarMoeda(valor: number): string {
  return `R$ ${valor.toFixed(2).replace('.', ',')}`
}

function formatarData(d: Date): string {
  return d.toLocaleDateString('pt-BR')
}

interface DashboardPDFProps {
  data: DashboardData
  dataInicio?: Date
  dataFim?: Date
  mostrarRenda: boolean
}

export const DashboardPDF: React.FC<DashboardPDFProps> = ({
  data,
  dataInicio,
  dataFim,
  mostrarRenda,
}) => {
  const periodo =
    dataInicio || dataFim
      ? `${dataInicio ? formatarData(dataInicio) : '---'} até ${dataFim ? formatarData(dataFim) : '---'}`
      : 'Todos os períodos'

  const totalVendas = data.pedidosPorStatus.find((s) => s.status === 'entregue_finalizado')?.quantidade ?? 0

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.titulo}>Relatório do Dashboard</Text>
          <Text style={styles.periodo}>Período: {periodo}</Text>
          <Text style={styles.periodo}>Total de pedidos no período: {data.totalPedidos}</Text>
        </View>

        {mostrarRenda && (
          <View style={styles.secao}>
            <Text style={styles.secaoTitulo}>Resumo Financeiro</Text>
            <View style={styles.cartoesWrapper}>
              <View style={styles.cartao}>
                <Text style={styles.cartaoLabel}>Pedidos Finalizados (mês)</Text>
                <Text style={styles.cartaoValor}>{data.pedidosFinalizadosMes}</Text>
              </View>
              <View style={styles.cartao}>
                <Text style={styles.cartaoLabel}>Total de Vendas (período)</Text>
                <Text style={styles.cartaoValor}>{totalVendas}</Text>
              </View>
              <View style={styles.cartao}>
                <Text style={styles.cartaoLabel}>Renda Mensal</Text>
                <Text style={styles.cartaoValor}>{formatarMoeda(data.rendaMensal)}</Text>
              </View>
              <View style={styles.cartao}>
                <Text style={styles.cartaoLabel}>Renda Total (período)</Text>
                <Text style={styles.cartaoValor}>{formatarMoeda(data.rendaTotal)}</Text>
              </View>
              <View style={styles.cartao}>
                <Text style={styles.cartaoLabel}>Ticket Médio</Text>
                <Text style={styles.cartaoValor}>{formatarMoeda(data.ticketMedio)}</Text>
              </View>
            </View>
          </View>
        )}

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Pedidos por Status</Text>
          <View style={styles.tabela}>
            <View style={styles.tabelaHeader}>
              <Text style={[styles.colNome, styles.colLabel]}>Status</Text>
              <Text style={[styles.colQtd, styles.colLabel]}>Qtd</Text>
            </View>
            {data.pedidosPorStatus
              .filter((s) => s.status !== 'todos')
              .map((item) => (
                <View key={item.status} style={styles.tabelaLinha}>
                  <Text style={[styles.colNome, styles.colValor]}>
                    {statusLabel(item.status)}
                  </Text>
                  <Text style={[styles.colQtd, styles.colValor]}>{item.quantidade}</Text>
                </View>
              ))}
          </View>
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Pedidos por Tipo</Text>
          <View style={styles.tabela}>
            <View style={styles.tabelaHeader}>
              <Text style={[styles.colNome, styles.colLabel]}>Tipo</Text>
              <Text style={[styles.colQtd, styles.colLabel]}>Qtd</Text>
              {mostrarRenda && <Text style={[styles.colTotal, styles.colLabel]}>Total</Text>}
            </View>
            {data.pedidosPorTipo.map((item) => (
              <View key={item.tipo} style={styles.tabelaLinha}>
                <Text style={[styles.colNome, styles.colValor]}>
                  {item.tipo === 'mesa' ? 'Mesa' : 'Delivery'}
                </Text>
                <Text style={[styles.colQtd, styles.colValor]}>{item.quantidade}</Text>
                {mostrarRenda && (
                  <Text style={[styles.colTotal, styles.colValor]}>
                    {formatarMoeda(item.total)}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Itens Mais Pedidos</Text>
          <View style={styles.tabela}>
            <View style={styles.tabelaHeader}>
              <Text style={[styles.colNome, styles.colLabel]}>Item</Text>
              <Text style={[styles.colQtd, styles.colLabel]}>Qtd</Text>
              {mostrarRenda && <Text style={[styles.colTotal, styles.colLabel]}>Total</Text>}
            </View>
            {data.itensMaisPedidos.map((item) => (
              <View key={item.nome} style={styles.tabelaLinha}>
                <Text style={[styles.colNome, styles.colValor]}>{item.nome}</Text>
                <Text style={[styles.colQtd, styles.colValor]}>{item.quantidade}</Text>
                {mostrarRenda && (
                  <Text style={[styles.colTotal, styles.colValor]}>
                    {formatarMoeda(item.total)}
                  </Text>
                )}
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.footer}>
          Gerado em {formatarData(new Date())} • Frutos de Goiás
        </Text>
      </Page>
    </Document>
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
