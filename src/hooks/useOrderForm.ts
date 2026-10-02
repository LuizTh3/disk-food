import { useState, useCallback, useMemo } from 'react'
import { OrderFormData, ValidationResult } from '../types'
import { validarNome, validarContato, validarEndereco, validarTroco } from '../utils/validators'

const estadoInicial: OrderFormData = {
  tipoPedido: null,
  nome: '',
  contato: '',
  bairro: '',
  logradouro: '',
  numero: '',
  pontoReferencia: '',
  metodoPagamento: null,
  troco: '',
  observacoes: '',
  mesaId: null,
  mesaIdentificador: null,
}

interface UseOrderFormReturn {
  formData: OrderFormData
  errors: Record<string, string>
  isValid: boolean
  setField: <K extends keyof OrderFormData>(field: K, value: OrderFormData[K]) => void
  validateField: (field: keyof OrderFormData | 'endereco', subtotal?: number) => string | null
  validateAll: (subtotal: number) => ValidationResult
  reset: () => void
}

export function useOrderForm(): UseOrderFormReturn {
  const [formData, setFormData] = useState<OrderFormData>({ ...estadoInicial })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const setField = useCallback(<K extends keyof OrderFormData>(field: K, value: OrderFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => {
      const novo = { ...prev }
      delete novo[field]
      return novo
    })
  }, [])

  const validateField = useCallback((field: keyof OrderFormData | 'endereco', subtotal?: number): string | null => {
    let erro: string | null = null

    switch (field) {
      case 'nome':
        erro = validarNome(formData.nome)
        break
      case 'contato':
        erro = validarContato(formData.contato)
        break
      case 'endereco':
        if (formData.tipoPedido === 'delivery') {
          erro = validarEndereco({
            bairro: formData.bairro,
            logradouro: formData.logradouro,
            numero: formData.numero,
          })
        }
        break
      case 'bairro':
      case 'logradouro':
      case 'numero':
        if (formData.tipoPedido === 'delivery') {
          erro = validarEndereco({
            bairro: formData.bairro,
            logradouro: formData.logradouro,
            numero: formData.numero,
          })
        }
        break
      case 'troco':
        if (formData.metodoPagamento === 'dinheiro' && subtotal !== undefined) {
          erro = validarTroco(formData.troco, subtotal)
        }
        break
      default:
        break
    }

    if (erro) {
      setErrors((prev) => ({ ...prev, [field]: erro }))
    }

    return erro
  }, [formData])

  const validateAll = useCallback((subtotal: number): ValidationResult => {
    const novosErros: Record<string, string> = {}

    if (!formData.tipoPedido) {
      novosErros.tipoPedido = 'Selecione o tipo de pedido'
    }

    const erroNome = validarNome(formData.nome)
    if (erroNome) novosErros.nome = erroNome

    const erroContato = validarContato(formData.contato)
    if (erroContato) novosErros.contato = erroContato

    if (formData.tipoPedido === 'mesa') {
      if (!formData.mesaId) {
        novosErros.mesaId = 'Selecione uma mesa'
      }
    }

    if (formData.tipoPedido === 'delivery') {
      const erroEndereco = validarEndereco({
        bairro: formData.bairro,
        logradouro: formData.logradouro,
        numero: formData.numero,
      })
      if (erroEndereco) novosErros.endereco = erroEndereco

      if (!formData.metodoPagamento) {
        novosErros.metodoPagamento = 'Selecione a forma de pagamento'
      }

      if (formData.metodoPagamento === 'dinheiro') {
        const erroTroco = validarTroco(formData.troco, subtotal)
        if (erroTroco) novosErros.troco = erroTroco
      }
    }

    setErrors(novosErros)

    return {
      isValid: Object.keys(novosErros).length === 0,
      errors: novosErros,
    }
  }, [formData])

  const isValid = useMemo(() => {
    return Object.keys(errors).length === 0
  }, [errors])

  const reset = useCallback(() => {
    setFormData({ ...estadoInicial })
    setErrors({})
  }, [])

  return {
    formData,
    errors,
    isValid,
    setField,
    validateField,
    validateAll,
    reset,
  }
}
