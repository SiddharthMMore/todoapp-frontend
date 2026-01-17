import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import {
  Navbar,
  Typography,
  Button,
  IconButton,
  Collapse,
  Menu,
  MenuHandler,
  MenuList,
  MenuItem,
} from '@material-tailwind/react'
import {
  LayoutDashboard,
  Plus,
  LogOut,
  Menu as MenuIcon,
  X,
  FileText,
  User,
  ExternalLink,
} from 'lucide-react'
import { useState } from 'react'

export default function Layout() {
  const { user, logout } = useAuth()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Add Task', href: '/tasks/new', icon: Plus },
  ]

  const isActive = (href) => location.pathname === href

  return (
    <div className="min-h-screen flex flex-col bg-blue-gray-50">
      {/* Header */}
      <Navbar className="sticky top-0 z-40 max-w-full rounded-none px-4 py-3" color="white" shadow={true}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/dashboard" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <Typography variant="h5" color="blue" className="hidden sm:block">
              TaskFlow
            </Typography>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.name} to={item.href}>
                  <Button
                    variant={isActive(item.href) ? 'filled' : 'text'}
                    color={isActive(item.href) ? 'blue' : 'blue-gray'}
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <Icon className="w-4 h-4" />
                    {item.name}
                  </Button>
                </Link>
              )
            })}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {/* API Docs link */}
            <a
              href="/api-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 text-sm text-blue-gray-600 hover:text-blue-500 transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>API Docs</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            {/* User Menu */}
            <Menu placement="bottom-end">
              <MenuHandler>
                <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-blue-gray-200 cursor-pointer hover:opacity-80 transition-opacity">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <Typography variant="small" color="blue-gray" className="font-medium">
                    {user?.name || user?.email || 'User'}
                  </Typography>
                </div>
              </MenuHandler>
              <MenuList>
                <MenuItem
                  className="flex items-center gap-2 text-red-500"
                  onClick={logout}
                >
                  <LogOut className="w-4 h-4" />
                  <Typography variant="small">Logout</Typography>
                </MenuItem>
              </MenuList>
            </Menu>

            {/* Mobile menu button */}
            <IconButton
              variant="text"
              color="blue-gray"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </IconButton>
          </div>
        </div>

        {/* Mobile Navigation */}
        <Collapse open={mobileMenuOpen}>
          <div className="md:hidden mt-4 pt-4 border-t border-blue-gray-100 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Button
                    variant={isActive(item.href) ? 'filled' : 'text'}
                    color={isActive(item.href) ? 'blue' : 'blue-gray'}
                    fullWidth
                    className="flex items-center justify-start gap-3"
                  >
                    <Icon className="w-5 h-5" />
                    {item.name}
                  </Button>
                </Link>
              )
            })}

            <a
              href="/api-docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="text"
                color="blue-gray"
                fullWidth
                className="flex items-center justify-start gap-3"
              >
                <FileText className="w-5 h-5" />
                <span>API Documentation</span>
                <ExternalLink className="w-4 h-4 ml-auto" />
              </Button>
            </a>

            <div className="pt-4 border-t border-blue-gray-100">
              <div className="flex items-center gap-3 px-4 py-2 mb-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <Typography variant="small" color="blue-gray" className="font-medium">
                  {user?.name || user?.email || 'User'}
                </Typography>
              </div>
              <Button
                variant="text"
                color="red"
                fullWidth
                className="flex items-center justify-start gap-3"
                onClick={logout}
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </Collapse>
      </Navbar>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Outlet />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-blue-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Typography variant="small" color="gray">
              © 2026 TaskFlow. Built with ❤️
            </Typography>
            <div className="flex items-center gap-6">
              <a
                href="/api-docs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-gray-600 hover:text-blue-500 transition-colors flex items-center gap-1"
              >
                API Documentation
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
