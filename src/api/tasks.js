import api from './axios'

export const tasksApi = {
  getAll: async (params = {}) => {
    const response = await api.get('/tasks', { params })
    return response.data
  },

  getById: async (id) => {
    const response = await api.get(`/tasks/${id}`)
    return response.data
  },

  create: async (taskData) => {
    const response = await api.post('/tasks', taskData)
    return response.data
  },

  update: async (id, taskData) => {
    const response = await api.put(`/tasks/${id}`, taskData)
    return response.data
  },

  delete: async (id) => {
    const response = await api.delete(`/tasks/${id}`)
    return response.data
  },

  uploadImage: async (id, file) => {
    const formData = new FormData()
    formData.append('image', file)
    const response = await api.post(`/tasks/${id}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  // Fetch image as blob for authenticated requests
  getImage: async (id) => {
    const response = await api.get(`/tasks/${id}/uploads`, {
      responseType: 'blob',
    })
    return URL.createObjectURL(response.data)
  },
}

