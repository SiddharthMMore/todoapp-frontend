import { useState, useCallback } from 'react'
import { toast } from 'react-toastify'
import { tasksApi } from '../api/tasks'

export function useTasks(initialParams = {}) {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pagination, setPagination] = useState({
    page: initialParams.page || 1,
    limit: initialParams.limit || 10,
    total: 0,
    totalPages: 0,
  })

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true)
    setError(null)

    try {
      const response = await tasksApi.getAll({
        page: pagination.page,
        limit: pagination.limit,
        ...params,
      })

      if (response.tasks) {
        setTasks(response.tasks)
        setPagination((prev) => ({
          ...prev,
          total: response.totalDocuments || response.tasks.length,
          totalPages: response.totalPages || 1,
        }))
      } else if (Array.isArray(response)) {
        setTasks(response)
        setPagination((prev) => ({
          ...prev,
          total: response.length,
          totalPages: 1,
        }))
      }
    } catch (err) {
      console.error('Failed to fetch tasks:', err)
      setError(err)
      toast.error('Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [pagination.page, pagination.limit])

  const createTask = useCallback(async (taskData) => {
    try {
      const response = await tasksApi.create(taskData)
      toast.success('Task created successfully')
      return { success: true, data: response }
    } catch (err) {
      console.error('Failed to create task:', err)
      toast.error(err.response?.data?.message || 'Failed to create task')
      return { success: false, error: err }
    }
  }, [])

  const updateTask = useCallback(async (id, taskData) => {
    try {
      const response = await tasksApi.update(id, taskData)
      toast.success('Task updated successfully')
      return { success: true, data: response }
    } catch (err) {
      console.error('Failed to update task:', err)
      toast.error(err.response?.data?.message || 'Failed to update task')
      return { success: false, error: err }
    }
  }, [])

  const deleteTask = useCallback(async (id) => {
    try {
      await tasksApi.delete(id)
      setTasks((prev) => prev.filter((task) => (task._id || task.id) !== id))
      toast.success('Task deleted successfully')
      return { success: true }
    } catch (err) {
      console.error('Failed to delete task:', err)
      toast.error(err.response?.data?.message || 'Failed to delete task')
      return { success: false, error: err }
    }
  }, [])

  const setPage = useCallback((page) => {
    setPagination((prev) => ({ ...prev, page }))
  }, [])

  return {
    tasks,
    loading,
    error,
    pagination,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    setPage,
  }
}

