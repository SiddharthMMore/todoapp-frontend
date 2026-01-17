import { Component } from 'react'
import { Typography, Button, Card, CardBody } from '@material-tailwind/react'
import { AlertTriangle, RefreshCw, Home } from 'lucide-react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, errorInfo: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo })
    // Log error to an error reporting service
    console.error('Error caught by boundary:', error, errorInfo)
  }

  handleRefresh = () => {
    window.location.reload()
  }

  handleGoHome = () => {
    window.location.href = '/dashboard'
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-blue-gray-50">
          <div className="max-w-lg w-full text-center">
            {/* Error Icon */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-red-50 flex items-center justify-center">
              <AlertTriangle className="w-10 h-10 text-red-500" />
            </div>

            {/* Error Message */}
            <Typography variant="h3" color="blue-gray" className="mb-2">
              Oops! Something went wrong
            </Typography>
            <Typography color="gray" className="mb-8">
              We encountered an unexpected error. Don't worry, our team has been notified.
            </Typography>

            {/* Error Details (Development only) */}
            {import.meta.env.DEV && this.state.error && (
              <Card shadow={true} className="mb-8">
                <CardBody className="text-left overflow-auto">
                  <Typography variant="small" className="font-mono text-red-500 mb-2">
                    {this.state.error.toString()}
                  </Typography>
                  {this.state.errorInfo && (
                    <pre className="text-xs text-blue-gray-500 overflow-x-auto">
                      {this.state.errorInfo.componentStack}
                    </pre>
                  )}
                </CardBody>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                color="blue"
                className="w-full sm:w-auto flex items-center justify-center gap-2"
                onClick={this.handleRefresh}
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </Button>
              <Button
                variant="outlined"
                color="blue-gray"
                className="w-full sm:w-auto flex items-center justify-center gap-2"
                onClick={this.handleGoHome}
              >
                <Home className="w-4 h-4" />
                Go to Dashboard
              </Button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
