import api from './axios'

export const authApi = {
  login: async (credentials) => {
    const response = await api.post('/user/login', credentials)
    return response.data
  },

  register: async (userData) => {
    const response = await api.post('/user/register', userData)
    return response.data
  },

  logout: async () => {
    const response = await api.post('/user/logout')
    return response.data
  },
}

