import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  Card,
  CardBody,
  Typography,
  Button,
} from '@material-tailwind/react'
import { Plus, ListTodo, Clock, CheckCircle2, Loader } from 'lucide-react'
import { tasksApi } from '../api/tasks'
import TaskCard from '../components/TaskCard'
import SearchFilters from '../components/SearchFilters'
import Pagination from '../components/Pagination'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import { TaskListSkeleton } from '../components/LoadingState'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 9,
    total: 0,
    totalPages: 0,
  })
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  })
  const [deleteDialog, setDeleteDialog] = useState({
    isOpen: false,
    task: null,
    loading: false,
  })

  // Calculate stats
  const stats = {
    total: pagination.total,
    pending: tasks.filter((t) => t.status?.toLowerCase() === 'pending').length,
    inProgress: tasks.filter((t) => t.status?.toLowerCase() === 'in-progress').length,
    completed: tasks.filter((t) => t.status?.toLowerCase() === 'completed').length,
  }

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    setLoading(true)
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
        ...(filters.search && { search: filters.search }),
        ...(filters.status && { status: filters.status }),
        sortBy: filters.sortBy,
        sortOrder: filters.sortOrder,
      }

      const response = await tasksApi.getAll(params)

      // Handle different response structures
      if (response.tasks) {
        setTasks(response.tasks)
        setPagination((prev) => ({
          ...prev,
          total: response.total || response.tasks.length,
          totalPages: response.totalPages || Math.ceil((response.total || response.tasks.length) / prev.limit),
        }))
      } else if (Array.isArray(response)) {
        setTasks(response)
        setPagination((prev) => ({
          ...prev,
          total: response.length,
          totalPages: 1,
        }))
      }
    } catch (error) {
      console.error('Failed to fetch tasks:', error)
      toast.error('Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [pagination.page, pagination.limit, filters])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  // Handle search
  const handleSearch = useCallback((search) => {
    setFilters((prev) => ({ ...prev, search }))
    setPagination((prev) => ({ ...prev, page: 1 }))
  }, [])

  // Handle filter change
  const handleFilterChange = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
    setPagination((prev) => ({ ...prev, page: 1 }))
  }, [])

  // Handle sort change
  const handleSortChange = useCallback((sortOptions) => {
    setFilters((prev) => ({ ...prev, ...sortOptions }))
    setPagination((prev) => ({ ...prev, page: 1 }))
  }, [])

  // Handle page change
  const handlePageChange = useCallback((page) => {
    setPagination((prev) => ({ ...prev, page }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  // Handle delete
  const handleDeleteClick = (task) => {
    setDeleteDialog({ isOpen: true, task, loading: false })
  }

  const handleDeleteConfirm = async () => {
    if (!deleteDialog.task) return

    setDeleteDialog((prev) => ({ ...prev, loading: true }))

    try {
      await tasksApi.delete(deleteDialog.task._id || deleteDialog.task.id)
      toast.success('Task deleted successfully')
      setDeleteDialog({ isOpen: false, task: null, loading: false })
      fetchTasks()
    } catch (error) {
      console.error('Failed to delete task:', error)
      toast.error('Failed to delete task')
      setDeleteDialog((prev) => ({ ...prev, loading: false }))
    }
  }

  const handleDeleteCancel = () => {
    setDeleteDialog({ isOpen: false, task: null, loading: false })
  }

  const statsConfig = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: ListTodo,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
    },
    {
      label: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: Loader,
      color: 'text-light-blue-500',
      bg: 'bg-light-blue-50',
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
      color: 'text-green-500',
      bg: 'bg-green-50',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Typography variant="h3" color="blue-gray">
            Dashboard
          </Typography>
          <Typography color="gray" className="mt-1">
            Manage and track your tasks efficiently
          </Typography>
        </div>
        <Link to="/tasks/new">
          <Button color="blue" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add New Task
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statsConfig.map((stat) => {
          const Icon = stat.icon
          return (
            <Card
              key={stat.label}
              shadow={true}
              className="hover:shadow-lg transition-shadow cursor-default"
            >
              <CardBody className="p-5">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg}`}
                  >
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <Typography variant="h4" color="blue-gray">
                      {stat.value}
                    </Typography>
                    <Typography variant="small" color="gray">
                      {stat.label}
                    </Typography>
                  </div>
                </div>
              </CardBody>
            </Card>
          )
        })}
      </div>

      {/* Search and Filters */}
      <SearchFilters
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
        initialFilters={filters}
      />

      {/* Task List */}
      {loading ? (
        <TaskListSkeleton count={6} />
      ) : tasks.length === 0 ? (
        <EmptyState
          type={filters.search || filters.status ? 'search' : 'default'}
        />
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tasks.map((task) => (
              <TaskCard
                key={task._id || task.id}
                task={task}
                onDelete={handleDeleteClick}
              />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            totalItems={pagination.total}
            itemsPerPage={pagination.limit}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={deleteDialog.isOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete Task"
        message={`Are you sure you want to delete "${deleteDialog.task?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        type="danger"
        loading={deleteDialog.loading}
      />
    </div>
  )
}
