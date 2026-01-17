import { Typography, IconButton, Button } from '@material-tailwind/react'
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}) {
  const startItem = (currentPage - 1) * itemsPerPage + 1
  const endItem = Math.min(currentPage * itemsPerPage, totalItems)

  const getPageNumbers = () => {
    const pages = []
    const maxVisible = 5

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      } else if (currentPage >= totalPages - 2) {
        pages.push(1)
        pages.push('...')
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push('...')
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push('...')
        pages.push(totalPages)
      }
    }

    return pages
  }

  if (totalPages <= 1) return null

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-blue-gray-100">
      {/* Info */}
      <Typography variant="small" color="gray">
        Showing <span className="font-medium text-blue-gray-900">{startItem}</span> to{' '}
        <span className="font-medium text-blue-gray-900">{endItem}</span> of{' '}
        <span className="font-medium text-blue-gray-900">{totalItems}</span> results
      </Typography>

      {/* Controls */}
      <div className="flex items-center gap-1">
        {/* First page */}
        <IconButton
          variant="text"
          color="blue-gray"
          size="sm"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
        >
          <ChevronsLeft className="w-4 h-4" />
        </IconButton>

        {/* Previous page */}
        <IconButton
          variant="text"
          color="blue-gray"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="w-4 h-4" />
        </IconButton>

        {/* Page numbers */}
        <div className="flex items-center gap-1 mx-2">
          {getPageNumbers().map((page, index) => (
            <Button
              key={index}
              variant={page === currentPage ? 'filled' : 'text'}
              color={page === currentPage ? 'blue' : 'blue-gray'}
              size="sm"
              onClick={() => typeof page === 'number' && onPageChange(page)}
              disabled={page === '...'}
              className="min-w-[36px] h-9"
            >
              {page}
            </Button>
          ))}
        </div>

        {/* Next page */}
        <IconButton
          variant="text"
          color="blue-gray"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="w-4 h-4" />
        </IconButton>

        {/* Last page */}
        <IconButton
          variant="text"
          color="blue-gray"
          size="sm"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
        >
          <ChevronsRight className="w-4 h-4" />
        </IconButton>
      </div>
    </div>
  )
}
