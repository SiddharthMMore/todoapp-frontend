import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { useAuth } from '../contexts/AuthContext'
import {
  Card,
  CardBody,
  Input,
  Button,
  Typography,
} from '@material-tailwind/react'
import { Eye, EyeOff, Mail, Lock, ArrowRight, FileText } from 'lucide-react'

const schema = yup.object({
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
})

export default function Login() {
  const { login } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const onSubmit = async (data) => {
    setLoading(true)
    await login(data)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-blue-500 via-blue-600 to-blue-800">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-400 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-300 rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12">
          <div className="max-w-md text-center">
            {/* Logo */}
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <Typography variant="h2" color="white" className="mb-4">
              TaskFlow
            </Typography>
            <Typography variant="lead" className="text-white/80 mb-8">
              The modern task management solution that helps you stay organized and productive.
            </Typography>
            <div className="flex flex-col gap-4 text-left">
              {['Track tasks efficiently', 'Collaborate seamlessly', 'Stay organized'].map(
                (feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-white/90">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <Typography className="text-white/90">{feature}</Typography>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-blue-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-amber-500 flex items-center justify-center">
              <FileText className="w-8 h-8 text-white" />
            </div>
            <Typography variant="h4" color="blue">
              TaskFlow
            </Typography>
          </div>

          <Card shadow={true}>
            <CardBody className="p-8">
              {/* Header */}
              <div className="text-center mb-8">
                <Typography variant="h3" color="blue-gray" className="mb-2">
                  Welcome back
                </Typography>
                <Typography color="gray">
                  Enter your credentials to access your account
                </Typography>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Email */}
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Email Address
                  </Typography>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <div className="relative input-with-icon">
                        <Input
                          {...field}
                          type="email"
                          size="lg"
                          placeholder="Enter your email"
                          labelProps={{
                            className: "hidden",
                          }}
                          containerProps={{ className: "min-w-0" }}
                          error={!!errors.email}
                        />
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-gray-400 pointer-events-none" />
                      </div>
                    )}
                  />
                  {errors.email && (
                    <Typography variant="small" color="red" className="mt-1">
                      {errors.email.message}
                    </Typography>
                  )}
                </div>

                {/* Password */}
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Password
                  </Typography>
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <div className="relative input-with-icons">
                        <Input
                          {...field}
                          type={showPassword ? 'text' : 'password'}
                          size="lg"
                          placeholder="Enter your password"
                          labelProps={{
                            className: "hidden",
                          }}
                          containerProps={{ className: "min-w-0" }}
                          error={!!errors.password}
                        />
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-gray-400 pointer-events-none z-10" />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-gray-400 hover:text-blue-gray-600 transition-colors z-10"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    )}
                  />
                  {errors.password && (
                    <Typography variant="small" color="red" className="mt-1">
                      {errors.password.message}
                    </Typography>
                  )}
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  color="blue"
                  fullWidth
                  className="flex items-center justify-center gap-2"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>

              {/* Register Link */}
              <Typography className="mt-6 text-center" color="gray">
                Don't have an account?{' '}
                <Link
                  to="/register"
                  className="font-medium text-blue-500 hover:text-blue-700 transition-colors"
                >
                  Create one now
                </Link>
              </Typography>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
