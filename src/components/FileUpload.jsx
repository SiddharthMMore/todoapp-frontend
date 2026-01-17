import { useState, useRef } from 'react'
import { Typography, IconButton } from '@material-tailwind/react'
import { Upload, X, Image as ImageIcon, AlertCircle } from 'lucide-react'

const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB - matches backend limit
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif']

export default function FileUpload({
  onFileSelect,
  currentImage,
  onRemove,
  error: externalError,
}) {
  const [preview, setPreview] = useState(currentImage || null)
  const [error, setError] = useState(externalError || null)
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef(null)

  const validateFile = (file) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return 'Invalid file type. Please upload a JPEG, PNG, GIF, or WebP image.'
    }
    if (file.size > MAX_FILE_SIZE) {
      return 'File is too large. Maximum size is 2MB.'
    }
    return null
  }

  const handleFileChange = (file) => {
    setError(null)

    if (!file) return

    const validationError = validateFile(file)
    if (validationError) {
      setError(validationError)
      return
    }

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target.result)
    }
    reader.readAsDataURL(file)

    onFileSelect(file)
  }

  const handleInputChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileChange(file)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleFileChange(file)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleRemove = () => {
    setPreview(null)
    setError(null)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
    onRemove?.()
  }

  return (
    <div className="space-y-2">
      <Typography variant="small" color="blue-gray" className="font-medium">
        Task Image
      </Typography>

      {preview ? (
        <div className="relative rounded-xl overflow-hidden border border-blue-gray-100">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover"
          />
          <IconButton
            variant="filled"
            size="sm"
            color="red"
            className="!absolute top-3 right-3"
            onClick={handleRemove}
          >
            <X className="w-4 h-4" />
          </IconButton>
        </div>
      ) : (
        <div
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`
            relative flex flex-col items-center justify-center gap-3 p-8
            border-2 border-dashed rounded-xl cursor-pointer
            transition-all duration-200
            ${isDragging
              ? 'border-blue-500 bg-blue-50'
              : 'border-blue-gray-200 hover:border-blue-500 hover:bg-blue-gray-50'
            }
          `}
        >
          <div className="w-12 h-12 rounded-xl bg-blue-gray-100 flex items-center justify-center">
            {isDragging ? (
              <ImageIcon className="w-6 h-6 text-blue-500" />
            ) : (
              <Upload className="w-6 h-6 text-blue-gray-500" />
            )}
          </div>
          <div className="text-center">
            <Typography variant="small" color="blue-gray" className="font-medium">
              {isDragging ? 'Drop your image here' : 'Click to upload or drag and drop'}
            </Typography>
            <Typography variant="small" color="gray" className="mt-1">
              JPEG, PNG or GIF (max. 2MB)
            </Typography>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_TYPES.join(',')}
        onChange={handleInputChange}
        className="hidden"
      />

      {error && (
        <div className="flex items-center gap-2 text-sm text-red-500">
          <AlertCircle className="w-4 h-4" />
          <Typography variant="small" color="red">
            {error}
          </Typography>
        </div>
      )}
    </div>
  )
}
