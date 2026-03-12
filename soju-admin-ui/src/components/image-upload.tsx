import { useState } from 'react'
import { cn } from '@/lib/utils'
import { FormControl } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface ImageUploadProps {
  onFilesChange: (file: File) => void
  disabled?: boolean
  className?: string
  maxWidth?: number
  maxHeight?: number
}

export function ImageUpload({
  onFilesChange,
  disabled,
  className = '',
  maxWidth = 1000,
  maxHeight = 1000,
}: ImageUploadProps) {
  const [internalFile, setInternalFile] = useState<File>()

  const resizeImage = (file: File): Promise<File> => {
    return new Promise((resolve) => {
      const img = new Image()
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')!

      const reader = new FileReader()
      reader.onload = (e) => {
        img.src = e.target?.result as string
      }
      reader.readAsDataURL(file)

      img.onload = () => {
        let width = img.width
        let height = img.height

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height)
          width *= ratio
          height *= ratio
        }

        canvas.width = width
        canvas.height = height
        ctx.drawImage(img, 0, 0, width, height)

        canvas.toBlob((blob) => {
          if (!blob) return
          const resizedFile = new File([blob], file.name, { type: file.type })
          resolve(resizedFile)
        }, file.type)
      }
    })
  }

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files ?? [])
    const firstFile = selectedFiles[0]

    if (!firstFile) return

    try {
      const resizedFile = await resizeImage(firstFile)
      setInternalFile(resizedFile)
      onFilesChange?.(resizedFile)
    } catch (error) {
      console.error('Error handling selected image:', error)
    }
  }

  const getPreviewUrl = (file?: File) => {
    if (!file) return ''
    return URL.createObjectURL(file)
  }

  return (
    <div className={`${cn(className)} space-y-4`}>
      <FormControl>
        <Input
          type='file'
          accept='image/*'
          disabled={disabled}
          onChange={handleChange}
        />
      </FormControl>

      {internalFile ? (
        <div className='relative h-32 w-32 rounded-md border'>
          <img
            src={getPreviewUrl(internalFile)}
            alt={`Uploaded preview ${internalFile}`}
            className='h-full w-full rounded-md object-cover'
          />
        </div>
      ) : null}
    </div>
  )
}
