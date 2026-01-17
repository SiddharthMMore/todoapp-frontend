import { Spinner, Typography, Card, CardBody } from '@material-tailwind/react'

export function LoadingSpinner({ size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16',
  }

  return (
    <Spinner
      color="blue"
      className={`${sizeClasses[size]} ${className}`}
    />
  )
}

export function LoadingPage() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <LoadingSpinner size="lg" />
        <Typography color="gray">Loading...</Typography>
      </div>
    </div>
  )
}

export function LoadingCard() {
  return (
    <Card shadow={true} className="animate-pulse">
      <CardBody>
        <div className="h-4 bg-blue-gray-100 rounded w-3/4 mb-4"></div>
        <div className="h-3 bg-blue-gray-100 rounded w-full mb-2"></div>
        <div className="h-3 bg-blue-gray-100 rounded w-2/3 mb-4"></div>
        <div className="flex gap-2">
          <div className="h-8 bg-blue-gray-100 rounded w-20"></div>
          <div className="h-8 bg-blue-gray-100 rounded w-16"></div>
        </div>
      </CardBody>
    </Card>
  )
}

export function TaskListSkeleton({ count = 6 }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <LoadingCard key={i} />
      ))}
    </div>
  )
}
