/**
 * Serviço de geração de número sequencial de pedidos.
 *
 * O contador é baseado na semana ISO atual e reseta
 * automaticamente ao virar a semana (domingo → segunda).
 */

import { db } from './firebase'
import {
  doc,
  runTransaction,
  serverTimestamp,
} from 'firebase/firestore'

const CONFIG_DOC = 'config/sequencialPedidos'

function getSemanaAtual(): string {
  const now = new Date()
  const year = now.getFullYear()
  // Cálculo aproximado da semana ISO
  const start = new Date(year, 0, 1)
  const diff = now.getTime() - start.getTime()
  const oneWeek = 1000 * 60 * 60 * 24 * 7
  const week = Math.floor(diff / oneWeek) + 1
  return `${year}-W${String(week).padStart(2, '0')}`
}

export const sequencialService = {
  async obterProximoNumero(): Promise<number> {
    const ref = doc(db, CONFIG_DOC)

    const novoNumero = await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(ref)

      const semanaAtual = getSemanaAtual()
      let ultimoNumero = 0
      let semanaSalva = ''

      if (snap.exists()) {
        const data = snap.data()
        ultimoNumero = data.ultimoNumero ?? 0
        semanaSalva = data.semanaAtual ?? ''
      }

      if (semanaSalva !== semanaAtual) {
        ultimoNumero = 0
        semanaSalva = semanaAtual
      }

      const proximo = ultimoNumero + 1

      transaction.set(ref, {
        ultimoNumero: proximo,
        semanaAtual: semanaSalva,
        updatedAt: serverTimestamp(),
      })

      return proximo
    })

    return novoNumero
  },
}
