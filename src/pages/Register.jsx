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
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, FileText } from 'lucide-react'

const schema = yup.object({
  name: yup.string().min(2, 'Name must be at least 2 characters').required('Name is required'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
})

export default function Register() {
  const { register: registerUser } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (data) => {
    setLoading(true)
    const { ...userData } = data
    await registerUser(userData)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-blue-600">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-blue-400 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-white rounded-full filter blur-3xl"></div>
        </div>
        <div className="relative z-10 flex flex-col items-center justify-center w-full p-12">
          <div className="max-w-md text-center">
            {/* Logo */}
            <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <Typography variant="h2" color="white" className="mb-4">
              Join TaskFlow
            </Typography>
            <Typography variant="lead" className="text-white/80 mb-8">
              Start your journey to better productivity. Create an account and take control of your tasks.
            </Typography>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { number: '10K+', label: 'Users' },
                { number: '50K+', label: 'Tasks' },
                { number: '99.9%', label: 'Uptime' },
              ].map((stat, i) => (
                <Card key={i} className="bg-white/10 backdrop-blur-sm border-0 shadow-none">
                  <CardBody className="p-4">
                    <Typography variant="h4" color="white">
                      {stat.number}
                    </Typography>
                    <Typography variant="small" className="text-white/70">
                      {stat.label}
                    </Typography>
                  </CardBody>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-blue-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-500 to-blue-500 flex items-center justify-center">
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
                  Create account
                </Typography>
                <Typography color="gray">
                  Fill in your details to get started
                </Typography>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Full Name
                  </Typography>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <div className="relative input-with-icon">
                        <Input
                          {...field}
                          type="text"
                          size="lg"
                          placeholder="Enter your name"
                          labelProps={{
                            className: "hidden",
                          }}
                          containerProps={{ className: "min-w-0" }}
                          error={!!errors.name}
                        />
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-gray-400 pointer-events-none" />
                      </div>
                    )}
                  />
                  {errors.name && (
                    <Typography variant="small" color="red" className="mt-1">
                      {errors.name.message}
                    </Typography>
                  )}
                </div>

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
                          placeholder="Create a password"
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

                {/* Confirm Password */}
                <div>
                  <Typography variant="small" color="blue-gray" className="mb-2 font-medium">
                    Confirm Password
                  </Typography>
                  <Controller
                    name="confirmPassword"
                    control={control}
                    render={({ field }) => (
                      <div className="relative input-with-icons">
                        <Input
                          {...field}
                          type={showConfirmPassword ? 'text' : 'password'}
                          size="lg"
                          placeholder="Confirm your password"
                          labelProps={{
                            className: "hidden",
                          }}
                          containerProps={{ className: "min-w-0" }}
                          error={!!errors.confirmPassword}
                        />
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-gray-400 pointer-events-none z-10" />
                        <button
                          type="button"
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-gray-400 hover:text-blue-gray-600 transition-colors z-10"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                          {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    )}
                  />
                  {errors.confirmPassword && (
                    <Typography variant="small" color="red" className="mt-1">
                      {errors.confirmPassword.message}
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
                      <span>Creating account...</span>
                    </>
                  ) : (
                    <>
                      <span>Create Account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>

              {/* Login Link */}
              <Typography className="mt-6 text-center" color="gray">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-blue-500 hover:text-blue-700 transition-colors"
                >
                  Sign in instead
                </Link>
              </Typography>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
