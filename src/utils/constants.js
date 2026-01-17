export const TASK_STATUS = {
  PENDING: 'Pending',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
}

export const TASK_STATUS_OPTIONS = [
  { value: TASK_STATUS.PENDING, label: 'Pending' },
  { value: TASK_STATUS.IN_PROGRESS, label: 'In Progress' },
  { value: TASK_STATUS.COMPLETED, label: 'Completed' },
]

export const SORT_OPTIONS = [
  { value: 'createdAt', label: 'Date Created' },
  { value: 'title', label: 'Title' },
  { value: 'status', label: 'Status' },
]

export const SORT_ORDER = {
  ASC: 'asc',
  DESC: 'desc',
}

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  LIMITS: [5, 10, 20, 50],
}

export const FILE_UPLOAD = {
  MAX_SIZE: 2 * 1024 * 1024, // 2MB - matches backend limit
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif'],
}

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/user/login',
    REGISTER: '/user/register',
    LOGOUT: '/user/logout',
  },
  TASKS: {
    BASE: '/tasks',
    BY_ID: (id) => `/tasks/${id}`,
    UPLOAD: (id) => `/tasks/${id}/upload`,
    UPLOADS: (id) => `/tasks/${id}/uploads`,
  },
}

