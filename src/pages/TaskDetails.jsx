import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { format } from 'date-fns'
import { toast } from 'react-toastify'
import {
  Card,
  CardBody,
  Typography,
  Button,
  Chip,
} from '@material-tailwind/react'
import {
  ArrowLeft,
  Edit2,
  Trash2,
  Calendar,
  Clock,
  Image as ImageIcon,
  User,
} from 'lucide-react'
import { tasksApi } from '../api/tasks'
import ConfirmDialog from '../components/ConfirmDialog'
import { LoadingPage } from '../components/LoadingState'
import { useTaskImage } from '../hooks/useTaskImage'

export default function TaskDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [task, setTask] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleteDialog, setDeleteDialog] = useState({
    isOpen: false,
    loading: false,
  })

  // Hook must be called unconditionally, before any early returns
  const { imageUrl } = useTaskImage(task?._id || task?.id, !!task?.image)

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const response = await tasksApi.getById(id)
        setTask(response.task || response)
      } catch (error) {
        console.error('Failed to fetch task:', error)
        toast.error('Failed to load task')
        navigate('/dashboard')
      } finally {
        setLoading(false)
      }
    }

    fetchTask()
  }, [id, navigate])

  const handleDelete = async () => {
    setDeleteDialog((prev) => ({ ...prev, loading: true }))

    try {
      await tasksApi.delete(id)
      toast.success('Task deleted successfully')
      navigate('/dashboard')
    } catch (error) {
      console.error('Failed to delete task:', error)
      toast.error('Failed to delete task')
      setDeleteDialog((prev) => ({ ...prev, loading: false }))
    }
  }

  const getStatusConfig = (status) => {
    const configs = {
      'Pending': {
        label: 'Pending',
        color: 'amber',
      },
      'In Progress': {
        label: 'In Progress',
        color: 'blue',
      },
      'Completed': {
        label: 'Completed',
        color: 'green',
      },
    }
    return configs[status] || configs['Pending']
  }

  if (loading) {
    return <LoadingPage />
  }

  if (!task) {
    return null
  }

  const statusConfig = getStatusConfig(task.status)

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <Link to="/dashboard">
          <Button variant="text" color="blue-gray" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </Button>
        </Link>

        <div className="flex items-center gap-2">
          <Link to={`/tasks/${id}/edit`}>
            <Button variant="outlined" color="blue" className="flex items-center gap-2">
              <Edit2 className="w-4 h-4" />
              <span className="hidden sm:inline">Edit</span>
            </Button>
          </Link>
          <Button
            color="red"
            className="flex items-center gap-2"
            onClick={() => setDeleteDialog({ isOpen: true, loading: false })}
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Delete</span>
          </Button>
        </div>
      </div>

      {/* Task Card */}
      <Card shadow={true} className="overflow-hidden">
        {/* Image */}
        {imageUrl && (
          <div className="relative aspect-video">
            <img
              src={imageUrl}
              alt={task.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        <CardBody className="p-8">
          {/* Title and Status */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
            <Typography variant="h3" color="blue-gray">
              {task.title}
            </Typography>
            <Chip
              value={statusConfig.label}
              color={statusConfig.color}
              className="w-fit"
            />
          </div>

          {/* Description */}
          {task.description && (
            <div className="mb-8">
              <Typography variant="small" color="blue-gray" className="uppercase tracking-wide mb-3 font-medium">
                Description
              </Typography>
              <Typography color="gray" className="leading-relaxed whitespace-pre-wrap">
                {task.description}
              </Typography>
            </div>
          )}

          {/* Meta Information */}
          <Card className="bg-blue-gray-50 shadow-none">
            <CardBody>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <Typography variant="small" color="blue-gray" className="uppercase tracking-wide font-medium">
                      Created
                    </Typography>
                    <Typography variant="small" color="gray">
                      {format(new Date(task.createdAt || new Date()), 'PPP')}
                    </Typography>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <Typography variant="small" color="blue-gray" className="uppercase tracking-wide font-medium">
                      Last Updated
                    </Typography>
                    <Typography variant="small" color="gray">
                      {format(new Date(task.updatedAt || task.createdAt || new Date()), 'PPP')}
                    </Typography>
                  </div>
                </div>

                {task.image && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                      <ImageIcon className="w-5 h-5 text-green-500" />
                    </div>
                    <div>
                      <Typography variant="small" color="blue-gray" className="uppercase tracking-wide font-medium">
                        Attachment
                      </Typography>
                      <Typography variant="small" color="gray">
                        1 image attached
                      </Typography>
                    </div>
                  </div>
                )}

                {task.user && (
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                      <User className="w-5 h-5 text-purple-500" />
                    </div>
                    <div>
                      <Typography variant="small" color="blue-gray" className="uppercase tracking-wide font-medium">
                        Created By
                      </Typography>
                      <Typography variant="small" color="gray">
                        {task.user.name || task.user.email || 'Unknown'}
                      </Typography>
                    </div>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </CardBody>
      </Card>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        onClose={() => setDeleteDialog({ isOpen: false, loading: false })}
        onConfirm={handleDelete}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        loading={deleteDialog.loading}
      />
    </div>
  )
}
