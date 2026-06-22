/**
 * Serviço de upload de imagens para Cloudinary.
 * 
 * Utiliza upload unsigned com preset configurado.
 * Valida tipo e tamanho antes do envio.
 */

import { validarImagem, gerarNomeSeguro } from '../utils/validators'

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET

export const uploadImagem = async (
  file: File,
  pasta: 'perfil' | 'produtos'
): Promise<string> => {
  const erroValidacao = validarImagem(file)
  if (erroValidacao) {
    throw new Error(erroValidacao)
  }

  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', UPLOAD_PRESET)
  formData.append('folder', pasta)
  formData.append('public_id', gerarNomeSeguro(file.name))

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData,
    }
  )

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error?.message || 'Erro ao fazer upload da imagem.')
  }

  const data = await response.json()
  return data.secure_url as string
}
