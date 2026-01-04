'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { validateSignUp, ValidationResult } from '@/lib/validateInputs'
import { Post } from '@/lib/api'
import { apiError } from '@/lib/apiError'
import { useAuthStore } from '@/src/zustand/authStore'

export default function SignInClient() {
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<ValidationResult | null>(null)
  const [generalError, setGeneralError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    const { password, username } = formData
    const validation = validateSignUp(password, username)

    if (!validation.valid) {
      setError(validation)
      return
    }

    setLoading(true)
    const form = new FormData()
    form.append('username', formData.username.trim().toLocaleLowerCase())
    form.append('password', formData.password.trim())

    try {
      const response = await Post(form, '/users/login/')

      if (response && response.data) {
        const { user, token } = response.data
        useAuthStore.getState().login(user, token)
        if (user.status === 'User') {
          router.replace('/dashboard')
        } else {
          router.replace('/admin')
        }
        setLoading(false)
      } else {
        console.error('Login failed: No response data')
        setLoading(false)
      }
    } catch (error) {
      console.log(error)
      setLoading(false)
      apiError(error, setGeneralError)
    }
  }
  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="homeInputLabel">Username</label>
          <input
            type="text"
            className="customHomeInput pl-2"
            name="username"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            placeholder="Enter username"
          />
          {error?.usernameMessage && (
            <div className="text-red-500 text-sm">{error.usernameMessage}</div>
          )}
        </div>
        <div>
          <label className="homeInputLabel">Password</label>

          <div className="relative">
            <i className="bi bi-shield-lock absolute top-3 left-2 text-lg"></i>
            <input
              className="customHomeInput pl-7"
              placeholder="Enter password"
              name="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              type={`${showPassword ? 'text' : 'password'}`}
            />
            <i
              onClick={togglePasswordVisibility}
              className={`bi ${
                showPassword ? 'bi-eye' : 'bi-eye-slash'
              }  cursor-pointer text-lg absolute right-2 top-3`}
            ></i>
          </div>
          {error?.passwordMessage && (
            <div className="text-red-500 text-sm">{error.passwordMessage}</div>
          )}
        </div>
        <div className="text-sm block">
          {`Don't have an account? `}
          <Link
            href={`/sign-up`}
            className="text-[var(--custom-text-color)] hover:underline"
          >
            Click Here.
          </Link>
        </div>

        <button disabled={loading} type="submit" className="homeButton">
          {loading ? 'Processing' : 'Login'}
        </button>
        {generalError && (
          <div className="text-red-500 text-sm">{generalError}</div>
        )}
        <Link
          href={`/forgotten-password`}
          className="mt-1 text-center text-sm text-[var(--custom-text-color)] block hover:underline"
        >
          Forgot Password?
        </Link>
      </form>
    </>
  )
}
