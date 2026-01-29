import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { signIn } from '@/services/authService'
import { Button } from './Button'
import { Input } from './Input'

export const LoginForm: React.FC = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.email.includes('@')) newErrors.email = 'Valid email is required'
    if (formData.password.length < 6) newErrors.password = 'Password is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setLoading(true)
    try {
      await signIn(formData.email, formData.password)
      navigate('/dashboard')
    } catch (error) {
      setErrors({ submit: error instanceof Error ? error.message : 'Login failed' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Login credentials hint */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
        <p className="text-sm text-blue-800 font-medium">Demo Credentials:</p>
        <p className="text-sm text-blue-700">Email: <code className="bg-blue-100 px-1 rounded">janvi@example.com</code></p>
        <p className="text-sm text-blue-700">Password: <code className="bg-blue-100 px-1 rounded">janvi123</code></p>
      </div>

      <Input
        label="Email"
        type="email"
        placeholder="janvi@example.com"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        error={errors.email}
      />
      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        value={formData.password}
        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
        error={errors.password}
      />
      {errors.submit && <p className="text-red-600 text-sm">{errors.submit}</p>}
      <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
        Sign In
      </Button>
      <p className="text-center text-gray-600">
        Don't have an account?{' '}
        <Link to="/signup" className="text-blue-600 hover:underline font-medium">
          Sign up
        </Link>
      </p>
    </form>
  )
}
