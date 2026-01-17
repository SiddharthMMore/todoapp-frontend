import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import {
  Card,
  CardBody,
  Typography,
  Button,
  IconButton,
  Chip,
} from '@material-tailwind/react'
import { Calendar, Edit2, Trash2, Image, ArrowRight } from 'lucide-react'
import { useTaskImage } from '../hooks/useTaskImage'

export default function TaskCard({ task, onDelete }) {
  const statusConfig = {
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

  const status = statusConfig[task.status] || statusConfig['Pending']
  const taskId = task._id || task.id
  const { imageUrl } = useTaskImage(taskId, !!task.image)

  return (
    <Card shadow={true} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group overflow-hidden">
      {/* Image Preview */}
      {imageUrl && (
        <div className="relative h-40 overflow-hidden">
          <img
            src={imageUrl}
            alt={task.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-60"></div>
        </div>
      )}

      <CardBody className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <Link
            to={`/tasks/${task._id || task.id}`}
            className="flex-1 min-w-0"
          >
            <Typography variant="h6" color="blue-gray" className="hover:text-blue-500 transition-colors line-clamp-2">
              {task.title}
            </Typography>
          </Link>
          <Chip
            value={status.label}
            color={status.color}
            size="sm"
            className="shrink-0"
          />
        </div>

        {/* Description */}
        <Typography variant="small" color="gray" className={`line-clamp-2 ${task.description ? 'mb-4' : 'mb-4 opacity-50 italic'}`}>
          {task.description || 'No description provided'}
        </Typography>

        {/* Meta */}
        <div className="flex items-center flex-wrap gap-x-4 gap-y-2 text-xs text-blue-gray-500 mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
            {format(new Date(task.createdAt || new Date()), 'MMM d, yyyy')}
          </span>
          {task.image && (
            <span className="flex items-center gap-1.5">
              <Image className="w-3.5 h-3.5 flex-shrink-0" />
              Has image
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-4 border-t border-blue-gray-50">
          <Link to={`/tasks/${task._id || task.id}`} className="flex-1">
            <Button
              variant="text"
              color="blue"
              size="sm"
              fullWidth
              className="flex items-center justify-center gap-2"
            >
              View Details
              <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
          <Link to={`/tasks/${task._id || task.id}/edit`}>
            <IconButton
              variant="text"
              color="blue-gray"
              size="sm"
            >
              <Edit2 className="w-4 h-4" />
            </IconButton>
          </Link>
          <IconButton
            variant="text"
            color="red"
            size="sm"
            onClick={() => onDelete(task)}
          >
            <Trash2 className="w-4 h-4" />
          </IconButton>
        </div>
      </CardBody>
    </Card>
  )
}
