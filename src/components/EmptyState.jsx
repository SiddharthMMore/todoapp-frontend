import { Link } from 'react-router-dom'
import { Typography, Button } from '@material-tailwind/react'
import { Inbox, Plus, Search } from 'lucide-react'

export default function EmptyState({
  type = 'default',
  title,
  description,
  action,
}) {
  const configs = {
    default: {
      icon: Inbox,
      title: 'No tasks yet',
      description: 'Get started by creating your first task.',
      action: {
        label: 'Create Task',
        href: '/tasks/new',
        icon: Plus,
      },
    },
    search: {
      icon: Search,
      title: 'No results found',
      description: 'Try adjusting your search or filter criteria.',
      action: null,
    },
  }

  const config = configs[type] || configs.default
  const Icon = config.icon
  const ActionIcon = config.action?.icon || action?.icon

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {/* Icon */}
      <div className="w-20 h-20 rounded-2xl bg-blue-gray-100 flex items-center justify-center mb-6">
        <Icon className="w-10 h-10 text-blue-gray-500" />
      </div>

      {/* Text */}
      <Typography variant="h5" color="blue-gray" className="mb-2">
        {title || config.title}
      </Typography>
      <Typography color="gray" className="max-w-sm mb-6">
        {description || config.description}
      </Typography>

      {/* Action */}
      {(action || config.action) && (
        <Link to={action?.href || config.action?.href}>
          <Button color="blue" className="flex items-center gap-2">
            {ActionIcon && <ActionIcon className="w-4 h-4" />}
            {action?.label || config.action?.label}
          </Button>
        </Link>
      )}
    </div>
  )
}
