import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns'

/**
 * Format a date string to a readable format
 */
export function formatDate(dateString, formatStr = 'MMM d, yyyy') {
  if (!dateString) return 'N/A'
  
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString
  if (!isValid(date)) return 'Invalid date'
  
  return format(date, formatStr)
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export function getRelativeTime(dateString) {
  if (!dateString) return 'N/A'
  
  const date = typeof dateString === 'string' ? parseISO(dateString) : dateString
  if (!isValid(date)) return 'Invalid date'
  
  return formatDistanceToNow(date, { addSuffix: true })
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text, maxLength = 100) {
  if (!text) return ''
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + '...'
}

/**
 * Format file size to human readable format
 */
export function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

/**
 * Debounce function
 */
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Get status color class
 */
export function getStatusClass(status) {
  const statusMap = {
    pending: 'badge-pending',
    'in-progress': 'badge-in-progress',
    completed: 'badge-completed',
  }
  return statusMap[status?.toLowerCase()] || statusMap.pending
}

/**
 * Get status label
 */
export function getStatusLabel(status) {
  const statusMap = {
    pending: 'Pending',
    'in-progress': 'In Progress',
    completed: 'Completed',
  }
  return statusMap[status?.toLowerCase()] || 'Pending'
}

/**
 * Validate email format
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Generate a random color for avatars
 */
export function getAvatarColor(name) {
  const colors = [
    'from-blue-500 to-cyan-500',
    'from-purple-500 to-pink-500',
    'from-green-500 to-emerald-500',
    'from-orange-500 to-red-500',
    'from-indigo-500 to-purple-500',
    'from-teal-500 to-green-500',
  ]
  
  let hash = 0
  for (let i = 0; i < (name || '').length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  
  return colors[Math.abs(hash) % colors.length]
}

/**
 * Get initials from a name
 */
export function getInitials(name) {
  if (!name) return '?'
  
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

