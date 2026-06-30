import React, { useState, useRef, useEffect } from 'react'
import { Upload, X } from 'lucide-react'
import { uploadImagem } from '../../services/cloudinaryService'

interface ImageUploaderProps {
  pasta: 'perfil' | 'produtos'
  imagemUrl?: string
  onUpload: (url: string) => void
  onError: (mensagem: string) => void
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  pasta,
  imagemUrl,
  onUpload,
  onError,
}) => {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(imagemUrl || null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setPreview(imagemUrl || null)
  }, [imagemUrl])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    try {
      setUploading(true)
      const url = await uploadImagem(file, pasta)
      setPreview(url)
      onUpload(url)
    } catch (err) {
      onError(err instanceof Error ? err.message : 'Erro ao fazer upload.')
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = () => {
    setPreview(null)
    onUpload('')
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-3">
      {preview ? (
        <div className="relative inline-block">
          <img
            src={preview}
            alt="Preview da imagem"
            className="w-48 h-48 object-cover rounded-lg border"
          />
          <button
            onClick={handleRemove}
            className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
            aria-label="Remover imagem"
            type="button"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
          <div
            onClick={() => inputRef.current?.click()}
            className="w-48 h-48 flex flex-col items-center justify-center border-2 border-dashed border-[var(--admin-border)] rounded-lg cursor-pointer hover:border-[var(--admin-primary)] transition-colors"
          >
            <Upload className="w-8 h-8 text-[var(--admin-text-secondary)] mb-2" />
            <span className="text-sm text-[var(--admin-text-secondary)]">Clique para upload</span>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Selecionar imagem"
      />

      {uploading && (
        <div className="flex items-center gap-2 text-sm text-blue-600">
          <div className="w-4 h-4 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin" />
          Enviando...
        </div>
      )}
    </div>
  )
}

export default ImageUploader
