import {
  Dialog,
  DialogHeader,
  DialogBody,
  IconButton,
  Typography,
} from '@material-tailwind/react'
import { X } from 'lucide-react'

export default function Modal({ isOpen, onClose, title, children, size = 'md' }) {
  const sizeClasses = {
    sm: 'sm',
    md: 'md',
    lg: 'lg',
    xl: 'xl',
    '2xl': 'xxl',
  }

  return (
    <Dialog
      open={isOpen}
      handler={onClose}
      size={sizeClasses[size] || 'md'}
    >
      <DialogHeader className="flex items-center justify-between">
        <Typography variant="h5" color="blue-gray">
          {title}
        </Typography>
        <IconButton
          variant="text"
          color="blue-gray"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </IconButton>
      </DialogHeader>
      <DialogBody>
        {children}
      </DialogBody>
    </Dialog>
  )
}
