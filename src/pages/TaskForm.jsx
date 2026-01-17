import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { toast } from 'react-toastify'
import {
  Card,
  CardBody,
  Input,
  Textarea,
  Select,
  Option,
  Button,
  Typography,
} from '@material-tailwind/react'
import { ArrowLeft, Save, Loader2 } from 'lucide-react'
import { tasksApi } from '../api/tasks'
import FileUpload from '../components/FileUpload'
import { LoadingPage } from '../components/LoadingState'
import { useTaskImage } from '../hooks/useTaskImage'

const schema = yup.object({
  title: yup
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be less than 100 characters')
    .required('Title is required'),
  description: yup.string().max(500, 'Description must be less than 500 characters'),
  status: yup.string().oneOf(['Pending', 'In Progress', 'Completed']).required('Status is required'),
})

export default function TaskForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)

  const [loading, setLoading] = useState(isEditing)
  const [submitting, setSubmitting] = useState(false)
  const [selectedFile, setSelectedFile] = useState(null)
  const [hasImage, setHasImage] = useState(false)
  
  // Use the hook to fetch authenticated image
  const { imageUrl: currentImage } = useTaskImage(id, hasImage)

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      description: '',
      status: 'Pending',
    },
  })

  // Fetch task data if editing
  useEffect(() => {
    if (isEditing) {
      const fetchTask = async () => {
        try {
          const response = await tasksApi.getById(id)
          const task = response.task || response

          setValue('title', task.title)
          setValue('description', task.description || '')
          setValue('status', task.status || 'Pending')

          if (task.image) {
            setHasImage(true)
          }
        } catch (error) {
          console.error('Failed to fetch task:', error)
          toast.error('Failed to load task')
          navigate('/dashboard')
        } finally {
          setLoading(false)
        }
      }

      fetchTask()
    }
  }, [id, isEditing, setValue, navigate])

  const onSubmit = async (data) => {
    setSubmitting(true)

    try {
      let taskId = id

      if (isEditing) {
        await tasksApi.update(id, data)
        toast.success('Task updated successfully')
      } else {
        const response = await tasksApi.create(data)
        taskId = response.task?._id || response.task?.id || response._id || response.id
        toast.success('Task created successfully')
      }

      // Upload image if selected
      if (selectedFile && taskId) {
        try {
          await tasksApi.uploadImage(taskId, selectedFile)
        } catch (imageError) {
          console.error('Failed to upload image:', imageError)
          toast.warning('Task saved but image upload failed')
        }
      }

      navigate('/dashboard')
    } catch (error) {
      console.error('Failed to save task:', error)
      const message = error.response?.data?.message || 'Failed to save task'
      toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleFileSelect = (file) => {
    setSelectedFile(file)
  }

  const handleImageRemove = async () => {
    // Note: Backend doesn't have a delete image endpoint
    // To remove image, update task with image: null
    if (isEditing && hasImage) {
      try {
        await tasksApi.update(id, { image: null })
        setHasImage(false)
        toast.success('Image removed')
      } catch (error) {
        console.error('Failed to remove image:', error)
        toast.error('Failed to remove image')
      }
    }
    setSelectedFile(null)
  }

  if (loading) {
    return <LoadingPage />
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link to="/dashboard">
          <Button variant="text" color="blue-gray" className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <Typography variant="h4" color="blue-gray">
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </Typography>
          <Typography variant="small" color="gray" className="mt-1">
            {isEditing ? 'Update the task details below' : 'Fill in the details for your new task'}
          </Typography>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card shadow={true}>
          <CardBody className="space-y-6">
            {/* Title */}
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Title <span className="text-red-500">*</span>
              </Typography>
              <Controller
                name="title"
                control={control}
                render={({ field }) => (
                  <Input
                    {...field}
                    size="lg"
                    placeholder="Enter task title"
                    labelProps={{
                      className: "hidden",
                    }}
                    error={!!errors.title}
                  />
                )}
              />
              {errors.title && (
                <Typography variant="small" color="red" className="mt-1">
                  {errors.title.message}
                </Typography>
              )}
            </div>

            {/* Description */}
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Description
              </Typography>
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    rows={4}
                    placeholder="Enter task description (optional)"
                    labelProps={{
                      className: "hidden",
                    }}
                    error={!!errors.description}
                  />
                )}
              />
              {errors.description && (
                <Typography variant="small" color="red" className="mt-1">
                  {errors.description.message}
                </Typography>
              )}
            </div>

            {/* Status */}
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Status <span className="text-red-500">*</span>
              </Typography>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    size="lg"
                    label="Select status"
                    labelProps={{
                      className: "hidden",
                    }}
                    containerProps={{
                      className: "min-w-0",
                    }}
                    error={!!errors.status}
                  >
                    <Option value="Pending">Pending</Option>
                    <Option value="In Progress">In Progress</Option>
                    <Option value="Completed">Completed</Option>
                  </Select>
                )}
              />
              {errors.status && (
                <Typography variant="small" color="red" className="mt-1">
                  {errors.status.message}
                </Typography>
              )}
            </div>

            {/* Image Upload */}
            <FileUpload
              onFileSelect={handleFileSelect}
              currentImage={currentImage}
              onRemove={handleImageRemove}
            />
          </CardBody>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/dashboard" className="flex-1">
            <Button
              variant="outlined"
              color="blue-gray"
              size="lg"
              fullWidth
            >
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            size="lg"
            color="blue"
            className="flex-1 flex items-center justify-center gap-2"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isEditing ? 'Updating...' : 'Creating...'}</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>{isEditing ? 'Update Task' : 'Create Task'}</span>
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
