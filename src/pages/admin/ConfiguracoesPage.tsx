import { useState, useEffect } from 'react'
import { Save, AlertTriangle } from 'lucide-react'
import { useEstabelecimento } from '../../hooks/admin/useEstabelecimento'
import { ImageUploader } from '../../components/admin/ImageUploader'
import { EstabelecimentoAdmin } from '../../types'
import { validarNome, validarWhatsApp } from '../../utils/validators'

function EstablishmentInfoSection() {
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
    <div>
      <h2 className="text-2xl font-bold text-[var(--admin-text)] mb-6">Informações do Estabelecimento</h2>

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
          Salvar informações
        </button>
      </form>
    </div>
  )
}

function DefinicoesSection() {
  const [senhaAtual, setSenhaAtual] = useState('')
  const [novaSenha, setNovaSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erros, setErros] = useState<Record<string, string>>({})

  const validar = (): boolean => {
    const novosErros: Record<string, string> = {}

    if (!senhaAtual) {
      novosErros.senhaAtual = 'Informe a senha atual.'
    }

    if (!novaSenha) {
      novosErros.novaSenha = 'Informe a nova senha.'
    } else if (novaSenha.length < 6) {
      novosErros.novaSenha = 'A nova senha deve ter no mínimo 6 caracteres.'
    } else if (!/[a-zA-Z]/.test(novaSenha) || !/[0-9]/.test(novaSenha)) {
      novosErros.novaSenha = 'A nova senha deve conter pelo menos 1 letra e 1 número.'
    }

    if (!confirmarSenha) {
      novosErros.confirmarSenha = 'Confirme a nova senha.'
    } else if (novaSenha !== confirmarSenha) {
      novosErros.confirmarSenha = 'As senhas não coincidem.'
    }

    setErros(novosErros)
    return Object.keys(novosErros).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMensagem('')
    setErro('')

    if (!validar()) return

    setEnviando(true)
    try {
      const { adminAuthService } = await import('../../services/adminAuthService')

      const sucesso = await adminAuthService.reautenticarESenha(
        senhaAtual,
        novaSenha
      )

      if (sucesso) {
        setMensagem('Senha redefinida com sucesso!')
        setSenhaAtual('')
        setNovaSenha('')
        setConfirmarSenha('')
      } else {
        setErro('Senha atual incorreta. Verifique e tente novamente.')
      }
    } catch (err: any) {
      setErro(err?.message || 'Erro ao redefinir senha. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className="mt-12 pt-8 border-t border-[var(--admin-border)]">
      <h2 className="text-2xl font-bold text-[var(--admin-text)] mb-6">Definições</h2>

      {mensagem && (
        <div className="mb-4 p-3 bg-green-900/30 text-green-400 rounded-lg" role="alert">
          {mensagem}
        </div>
      )}

      {erro && (
        <div className="mb-4 p-3 bg-red-900/30 text-red-400 rounded-lg flex items-center gap-2" role="alert">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span>{erro}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
        <div>
          <label htmlFor="senha-atual" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Senha atual *
          </label>
          <input
            id="senha-atual"
            type="password"
            value={senhaAtual}
            onChange={(e) => setSenhaAtual(e.target.value)}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
            aria-required="true"
            aria-describedby={erros.senhaAtual ? 'erro-senha-atual' : undefined}
          />
          {erros.senhaAtual && (
            <p id="erro-senha-atual" className="mt-1 text-sm text-red-400 flex items-center gap-1" role="alert">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              {erros.senhaAtual}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="nova-senha" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Nova senha *
          </label>
          <input
            id="nova-senha"
            type="password"
            value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
            aria-required="true"
            aria-describedby={erros.novaSenha ? 'erro-nova-senha' : undefined}
          />
          {erros.novaSenha && (
            <p id="erro-nova-senha" className="mt-1 text-sm text-red-400 flex items-center gap-1" role="alert">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              {erros.novaSenha}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="confirmar-senha" className="block text-sm font-medium text-[var(--admin-text-secondary)] mb-1">
            Nova senha novamente *
          </label>
          <input
            id="confirmar-senha"
            type="password"
            value={confirmarSenha}
            onChange={(e) => setConfirmarSenha(e.target.value)}
            className="w-full px-4 py-2 border border-[var(--admin-border)] rounded-lg bg-[var(--admin-bg)] text-[var(--admin-text)] focus:ring-2 focus:ring-[var(--admin-primary)] focus:border-[var(--admin-primary)]"
            aria-required="true"
            aria-describedby={erros.confirmarSenha ? 'erro-confirmar-senha' : undefined}
          />
          {erros.confirmarSenha && (
            <p id="erro-confirmar-senha" className="mt-1 text-sm text-red-400 flex items-center gap-1" role="alert">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
              {erros.confirmarSenha}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={enviando}
          className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--admin-primary)] text-white font-medium rounded-lg hover:bg-[var(--admin-primary-hover)] transition-colors disabled:opacity-60"
        >
          <Save className="w-5 h-5" />
          {enviando ? 'Salvando...' : 'Redefinir senha'}
        </button>
      </form>
    </div>
  )
}

export function ConfiguracoesPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <EstablishmentInfoSection />
      <DefinicoesSection />
    </div>
  )
}
