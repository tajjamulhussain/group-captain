import { ChangeEvent, DragEvent, useCallback, useEffect, useState } from 'react'
import { createRecordApi } from '@src/api/endpoints'
import { MonitorUp } from 'lucide-react'
import { Env } from '@src/constants/environments'

const { uploadUrl } = Env

interface FileInputProps {
  name: string
  label?: string
  onChange?: any
  defaultvalue?: string | null
  imageUrl?: string | null
  setImageUrl?: any
}

export const FileUpload: React.FC<FileInputProps> = ({ name, label, onChange, defaultvalue, imageUrl, setImageUrl }) => {
  const [isDragOver, setIsDragOver] = useState(false)
  // const [imageUrl, setImageUrl] = useState<string | null>('')

  const handleChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement>) => {
      const { files } = e.currentTarget
      if (files?.[0]) {
        try {
          const url: any = await createRecordApi(
            'https://upload-service.abendltd.com/api/v1/uploads',
            { file: files[0], directory: 'profile' },
            {
              headers: { 'Content-Type': 'multipart/form-data' },
            },
          )

          const fullUrl = uploadUrl + url.data
          setImageUrl(fullUrl)
        } catch (err) {
          console.error('Upload error:', err)
        }
      }
    },
    [setImageUrl],
  )

  useEffect(() => {
    if (imageUrl !== null) {
      onChange({ target: { name: name, value: imageUrl } })
    } else {
      onChange({ target: { name: name, value: defaultvalue } })
    }

    const handleDragOver = (e: DragEvent<HTMLElement>) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragOver(true)
    }

    const handleDragLeave = (e: DragEvent<HTMLElement>) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragOver(false)
    }

    const handleDrop = (e: DragEvent<HTMLElement>) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragOver(false)

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const fileInput = document.getElementById(name) as HTMLInputElement
        if (fileInput) {
          const dataTransfer = new DataTransfer()
          for (let i = 0; i < e.dataTransfer.files.length; i++) {
            dataTransfer.items.add(e.dataTransfer.files[i])
          }
          fileInput.files = dataTransfer.files
          handleChange({
            target: fileInput,
            currentTarget: fileInput,
          } as ChangeEvent<HTMLInputElement>)
        }
      }
    }

    const dropArea = document.getElementById(name)?.parentElement

    if (dropArea) {
      dropArea.addEventListener('dragover', handleDragOver as unknown as EventListener)
      dropArea.addEventListener('dragleave', handleDragLeave as unknown as EventListener)
      dropArea.addEventListener('drop', handleDrop as unknown as EventListener)

      return () => {
        dropArea.removeEventListener('dragover', handleDragOver as unknown as EventListener)
        dropArea.removeEventListener('dragleave', handleDragLeave as unknown as EventListener)
        dropArea.removeEventListener('drop', handleDrop as unknown as EventListener)
      }
    }
  }, [name, imageUrl])
  return (
    <div className='grid grid-cols-1 items-center gap-4 sm:grid-cols-4'>
      {defaultvalue && !imageUrl && <h3 className='text-center font-primary font-semibold'> Image Uploaded </h3>}
      {imageUrl && <h3 className='text-center font-primary font-semibold'> Image Uploaded </h3>}

      <div className={`flex h-full w-full flex-col gap-1.5 ${!defaultvalue && !imageUrl ? 'sm:col-span-4' : 'sm:col-span-3'}`}>
        <p className='ml-1 flex items-center justify-between font-sans text-sm tracking-wide text-foreground'>{label}</p>
        <label
          htmlFor={name}
          className={`flex h-full w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-background transition-all duration-150 ease-out ${
            isDragOver ? 'p-4' : 'p-2'
          }`}
        >
          <div
            className={`relative flex h-full w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-primary/70 transition-colors duration-150 ease-out hover:bg-primary/10 ${isDragOver ? 'bg-primary/20' : 'bg-background'}`}
          >
            <div className='pointer-events-none flex w-full flex-col items-center justify-center gap-2 pb-6 pt-5 text-sm text-gray-500'>
              <MonitorUp size={32} />

              <p style={{ textAlign: 'center' }}>
                <span className='font-semibold'>Click to upload</span> or drag and drop
              </p>
            </div>
            <input id={name} type='file' name={name} className='hidden' onChange={handleChange} accept='image/*,video/mp4' />
          </div>
        </label>
      </div>
    </div>
  )
}
