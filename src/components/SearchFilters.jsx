import { useState, useEffect } from 'react'
import {
  Card,
  CardBody,
  Input,
  Select,
  Option,
  Button,
  Typography,
  Collapse,
  IconButton,
} from '@material-tailwind/react'
import { Search, Filter, X, ArrowUpDown } from 'lucide-react'

export default function SearchFilters({
  onSearch,
  onFilterChange,
  onSortChange,
  initialFilters = {},
}) {
  const [search, setSearch] = useState(initialFilters.search || '')
  const [status, setStatus] = useState(initialFilters.status || '')
  const [sortBy, setSortBy] = useState(initialFilters.sortBy || 'createdAt')
  const [sortOrder, setSortOrder] = useState(initialFilters.sortOrder || 'desc')
  const [isExpanded, setIsExpanded] = useState(false)

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(search)
    }, 300)
    return () => clearTimeout(timer)
  }, [search, onSearch])

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus || '')
    onFilterChange({ status: newStatus || '' })
  }

  const handleSortChange = (field) => {
    const newOrder = sortBy === field && sortOrder === 'desc' ? 'asc' : 'desc'
    setSortBy(field)
    setSortOrder(newOrder)
    onSortChange({ sortBy: field, sortOrder: newOrder })
  }

  const clearFilters = () => {
    setSearch('')
    setStatus('')
    setSortBy('createdAt')
    setSortOrder('desc')
    onSearch('')
    onFilterChange({ status: '' })
    onSortChange({ sortBy: 'createdAt', sortOrder: 'desc' })
  }

  const hasActiveFilters = search || status || sortBy !== 'createdAt' || sortOrder !== 'desc'

  return (
    <Card className="mb-6" shadow={true}>
      <CardBody className="p-4">
        {/* Main Search Row */}
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search Input */}
          <div className={`relative flex-1 ${search ? 'input-with-icon-right' : ''}`}>
            <Input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks by title or description..."
              labelProps={{
                className: "hidden",
              }}
              containerProps={{ className: "min-w-0" }}
              icon={<Search className="w-5 h-5" />}
            />
            {search && (
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-gray-400 hover:text-blue-gray-600 transition-colors z-10 p-1 rounded-full hover:bg-blue-gray-50"
                onClick={() => setSearch('')}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Toggle Button (Mobile) */}
          <Button
            variant="outlined"
            color="blue-gray"
            className="sm:hidden flex items-center gap-2"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            <Filter className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            )}
          </Button>

          {/* Desktop Filters */}
          <div className="hidden sm:flex items-center gap-3 flex-shrink-0">
            {/* Status Filter */}
            <div className="w-40 flex-shrink-0">
              <Select
                value={status}
                onChange={(val) => handleStatusChange(val)}
                label="Status"
                labelProps={{
                  className: "hidden",
                }}
                containerProps={{
                  className: "min-w-0",
                }}
              >
                <Option value="">All Status</Option>
                <Option value="Pending">Pending</Option>
                <Option value="In Progress">In Progress</Option>
                <Option value="Completed">Completed</Option>
              </Select>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="w-40 flex-shrink-0">
                <Select
                  value={sortBy}
                  onChange={(val) => handleSortChange(val)}
                  label="Sort by"
                  labelProps={{
                    className: "hidden",
                  }}
                  containerProps={{
                    className: "min-w-0",
                  }}
                >
                  <Option value="createdAt">Date Created</Option>
                  <Option value="title">Title</Option>
                  <Option value="status">Status</Option>
                </Select>
              </div>
              <IconButton
                variant="outlined"
                color="blue-gray"
                onClick={() => {
                  const newOrder = sortOrder === 'asc' ? 'desc' : 'asc'
                  setSortOrder(newOrder)
                  onSortChange({
                    sortBy,
                    sortOrder: newOrder,
                  })
                }}
              >
                <ArrowUpDown
                  className={`w-4 h-4 transition-transform ${
                    sortOrder === 'asc' ? 'rotate-180' : ''
                  }`}
                />
              </IconButton>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <Button
                variant="text"
                color="red"
                className="flex items-center gap-2"
                onClick={clearFilters}
              >
                <X className="w-4 h-4" />
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Expanded Filters */}
        <Collapse open={isExpanded}>
          <div className="sm:hidden mt-4 pt-4 border-t border-blue-gray-100 space-y-4">
            {/* Status Filter */}
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Status
              </Typography>
              <Select
                value={status}
                onChange={(val) => handleStatusChange(val)}
                label="Status"
                labelProps={{
                  className: "hidden",
                }}
                containerProps={{
                  className: "min-w-0",
                }}
              >
                <Option value="">All Status</Option>
                <Option value="Pending">Pending</Option>
                <Option value="In Progress">In Progress</Option>
                <Option value="Completed">Completed</Option>
              </Select>
            </div>

            {/* Sort */}
            <div>
              <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                Sort By
              </Typography>
              <div className="flex gap-2">
                <div className="flex-1">
                  <Select
                    value={sortBy}
                    onChange={(val) => handleSortChange(val)}
                    label="Sort by"
                    labelProps={{
                      className: "hidden",
                    }}
                    containerProps={{
                      className: "min-w-0",
                    }}
                  >
                    <Option value="createdAt">Date Created</Option>
                    <Option value="title">Title</Option>
                    <Option value="status">Status</Option>
                  </Select>
                </div>
                <Button
                  variant="outlined"
                  color="blue-gray"
                  className="flex-shrink-0"
                  onClick={() => {
                    const newOrder = sortOrder === 'asc' ? 'desc' : 'asc'
                    setSortOrder(newOrder)
                    onSortChange({
                      sortBy,
                      sortOrder: newOrder,
                    })
                  }}
                >
                  {sortOrder === 'asc' ? 'Ascending' : 'Descending'}
                </Button>
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <Button
                variant="text"
                color="red"
                fullWidth
                className="flex items-center justify-center gap-2"
                onClick={clearFilters}
              >
                <X className="w-4 h-4" />
                Clear All Filters
              </Button>
            )}
          </div>
        </Collapse>
      </CardBody>
    </Card>
  )
}
