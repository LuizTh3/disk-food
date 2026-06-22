import React, { useState, useEffect } from 'react'
import { Save } from 'lucide-react'
import { useEstabelecimento } from '../../hooks/admin/useEstabelecimento'
import { ImageUploader } from './ImageUploader'
import { EstabelecimentoAdmin } from '../../types'
import { validarNome, validarWhatsApp } from '../../utils/validators'

export const EstabelecimentoForm: React.FC = () => {
  const { data, loading, error, save } = useEstabelecimento()

  const [nome, setNome] = useState('')
  const [subcategorias, setSubcategorias] = useState('')
  const [horario, setHorario] = useState('')
  const [endereco, setEndereco] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [imagemUrl, setImagemUrl] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erroSave, setErroSave] = useState('')
  const [erros, setErros] = useState<Record<string, string>>({})

  useEffect(() => {
    if (data) {
      setNome(data.nome || '')
      setSubcategorias((data.subcategorias || []).join(', '))
      setHorario(data.horarioFuncionamento || '')
      setEndereco(data.enderecoRetirada || '')
      setWhatsapp(data.whatsapp || '')
      setImagemUrl(data.imagemUrl || '')
    }
  }, [data])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMensagem('')
    setErroSave('')
    setErros({})

    const novosErros: Record<string, string> = {}
    const erroNome = validarNome(nome)
    if (erroNome) novosErros.nome = erroNome
    const erroWhatsapp = validarWhatsApp(whatsapp)
    if (erroWhatsapp) novosErros.whatsapp = erroWhatsapp

    if (Object.keys(novosErros).length > 0) {
      setErros(novosErros)
      return
    }

    const payload: Record<string, unknown> = {
      nome,
      subcategorias: subcategorias.split(',').map((s) => s.trim()).filter(Boolean),
      horarioFuncionamento: horario,
      enderecoRetirada: endereco,
      whatsapp,
    }

    if (imagemUrl) {
      payload.imagemUrl = imagemUrl
    }

    const sucesso = await save(payload as Omit<EstabelecimentoAdmin, 'id'>)

    if (sucesso) {
      setMensagem('Dados salvos com sucesso!')
    } else {
      setErroSave('Erro ao salvar. Verifique se todos os campos estão preenchidos corretamente.')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-4 border-[var(--admin-border)] border-t-[var(--admin-primary)] rounded-full animate-spin" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400 mb-4">Erro ao carregar dados: {error.message}</p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-[var(--admin-primary)] text-white rounded-lg hover:bg-[var(--admin-primary-hover)]"
        >
          Tentar novamente
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-[var(--admin-text)] mb-6">Dados do Estabelecimento</h2>

      {mensagem && (
        <div className="mb-4 p-3 bg-green-900/30 text-green-400 rounded-lg" role="alert">
          {mensagem}
        </div>
      )}

      {erroSave && (
        <div className="mb-4 p-3 bg-red-900/30 text-red-400 rounded-lg" role="alert">
          {erroSave}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="nome" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Nome do estabelecimento *
          </label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
            aria-required="true"
            aria-describedby={erros.nome ? 'erro-nome' : undefined}
          />
          {erros.nome && (
            <p id="erro-nome" className="mt-1 text-sm text-red-400 flex items-center gap-1" role="alert">
              {erros.nome}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="subcategorias" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Subcategorias
          </label>
          <input
            id="subcategorias"
            type="text"
            value={subcategorias}
            onChange={(e) => setSubcategorias(e.target.value)}
            placeholder="Pizzaria, Sorvetes, Bebidas"
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
          />
          <p className="mt-1 text-xs text-[var(--admin-text-secondary)]">Separe por vírgulas</p>
        </div>

        <div>
          <label htmlFor="horario" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Horário de funcionamento
          </label>
          <input
            id="horario"
            type="text"
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
            placeholder="Seg–Sex 18h–23h / Sáb–Dom 12h–00h"
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
          />
        </div>

        <div>
          <label htmlFor="endereco" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Endereço de retirada
          </label>
          <input
            id="endereco"
            type="text"
            value={endereco}
            onChange={(e) => setEndereco(e.target.value)}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
          />
        </div>

        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            WhatsApp *
          </label>
          <input
            id="whatsapp"
            type="text"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="55689XXXXXXXX"
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
            aria-required="true"
            aria-describedby={erros.whatsapp ? 'erro-whatsapp' : undefined}
          />
          {erros.whatsapp && (
            <p id="erro-whatsapp" className="mt-1 text-sm text-red-400 flex items-center gap-1" role="alert">
              {erros.whatsapp}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-2">
            Imagem do estabelecimento
          </label>
          <ImageUploader
            pasta="perfil"
            imagemUrl={imagemUrl}
            onUpload={setImagemUrl}
            onError={(msg) => setErros((prev) => ({ ...prev, imagem: msg }))}
          />
          {erros.imagem && (
            <p className="mt-1 text-sm text-red-400" role="alert">{erros.imagem}</p>
          )}
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--admin-primary)] text-white font-medium rounded-lg hover:bg-[var(--admin-primary-hover)] transition-colors"
        >
          <Save className="w-5 h-5" />
          Salvar alterações
        </button>
      </form>
    </div>
  )
}

export default EstabelecimentoForm
