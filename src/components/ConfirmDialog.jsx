import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Typography,
  Button,
  IconButton,
} from '@material-tailwind/react'
import { AlertTriangle, Trash2, X } from 'lucide-react'

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger',
  loading = false,
}) {
  const typeStyles = {
    danger: {
      iconBg: 'bg-red-50',
      iconColor: 'text-red-500',
      buttonColor: 'red',
      Icon: Trash2,
    },
    warning: {
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-500',
      buttonColor: 'amber',
      Icon: AlertTriangle,
    },
  }

  const style = typeStyles[type] || typeStyles.danger
  const { Icon } = style

  return (
    <Dialog
      open={isOpen}
      handler={onClose}
      size="sm"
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
        <div className="text-center">
          {/* Icon */}
          <div
            className={`w-16 h-16 mx-auto mb-4 rounded-2xl ${style.iconBg} flex items-center justify-center`}
          >
            <Icon className={`w-8 h-8 ${style.iconColor}`} />
          </div>

          {/* Message */}
          <Typography color="gray">
            {message}
          </Typography>
        </div>
      </DialogBody>
      <DialogFooter className="flex gap-3">
        <Button
          variant="outlined"
          color="blue-gray"
          className="flex-1"
          onClick={onClose}
          disabled={loading}
        >
          {cancelText}
        </Button>
        <Button
          color={style.buttonColor}
          className="flex-1 flex items-center justify-center gap-2"
          onClick={onConfirm}
          disabled={loading}
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            confirmText
          )}
        </Button>
      </DialogFooter>
    </Dialog>
  )
}
