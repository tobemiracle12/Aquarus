'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { validateInputs, ValidationResult } from '@/lib/validateInputs'
import { Post } from '@/lib/api'
import { apiError } from '@/lib/apiError'

export default function SignUpClient() {
  const router = useRouter()
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<ValidationResult | null>(null)
  const [generalError, setGeneralError] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [isChecked, setIsChecked] = useState(false)
  const [referral, setReferral] = useState('')

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword)
  }

  useEffect(() => {
    const ref = localStorage.getItem('referral')
    if (ref !== null && ref !== undefined) {
      setReferral(ref)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    if (!isChecked) {
      setGeneralError(`Please accept the terms and conditions to proceed.`)
      return
    } else {
      setGeneralError(null)
    }

    const { password, email, username, confirmPassword } = formData
    if (password.trim() !== confirmPassword.trim()) {
      setGeneralError(`Sorry, passwords do not match.`)
      return
    }
    const validation = validateInputs(
      password.trim(),
      confirmPassword,
      email.trim(),
      username.trim()
    )
    if (!validation.valid) {
      setError(validation)
      return
    }
    setLoading(true)

    const form = new FormData()
    form.append('email', formData.email.trim().toLocaleLowerCase())
    form.append('username', formData.username.trim())
    form.append('password', formData.password.trim())
    form.append('referredBy', referral.trim())
    form.append('dateCreated', String(new Date().getTime()))

    try {
      const response = await Post(form, '/users/signup')

      if (response?.data) {
        router.replace('/signup-successful/')
        localStorage.removeItem('referral')
        setLoading(false)
      }
    } catch (error) {
      setLoading(false)
      apiError(error, setGeneralError)
    }
  }
  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="homeInputLabel">Username</label>
          <div className="relative">
            <input
              type="text"
              className="customHomeInput pl-2"
              name="username"
              value={formData.username}
              onChange={(e) => {
                setFormData({ ...formData, username: e.target.value })
              }}
              placeholder="Enter username"
            />
          </div>
          {error?.usernameMessage && (
            <div className="text-red-500 text-sm">{error.usernameMessage}</div>
          )}
        </div>
        <div>
          <label className="homeInputLabel">Email</label>
          <input
            type="text"
            className="customHomeInput pl-2"
            name="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="Enter Email"
          />
          {error?.emailMessage && (
            <div className="text-red-500 text-sm">{error.emailMessage}</div>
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
        <div>
          <label className="homeInputLabel">Confirm Password</label>

          <div className="relative">
            <i className="bi bi-shield-lock absolute top-3 left-2 text-lg"></i>
            <input
              className="customHomeInput pl-7"
              placeholder="Confirm password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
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
          {error?.confirmPasswordMessage && (
            <div className="text-red-500 text-sm">
              {error.confirmPasswordMessage}
            </div>
          )}
        </div>
        <div className="text-sm block">
          {`Already have an account? `}
          <Link
            href={`/sign-in`}
            className="text-[var(--custom-text-color)] hover:underline"
          >
            Click Here.
          </Link>
        </div>
        <div className="mb-2">
          {isChecked ? (
            <i
              onClick={() => setIsChecked(false)}
              className="bi bi-check-square mr-2 text-[var(--custom-color)] cursor-pointer"
            ></i>
          ) : (
            <i
              onClick={() => setIsChecked(true)}
              className="bi bi-square mr-2 cursor-pointer"
            ></i>
          )}
          By signing up, in you have agreed to our
          <Link
            href="/terms-conditions"
            className="text-[var(--custom-color)]"
            style={{ display: 'inline-block', marginLeft: '3px' }}
          >
            terms and conditions
          </Link>
          <div className="f-response-msg auth"></div>
        </div>
        <button type="submit" className="homeButton">
          {loading ? 'Processing...' : 'Sign Up'}
        </button>
        {generalError && (
          <div className="text-red-500 text-center text-sm">{generalError}</div>
        )}
      </form>
    </>
  )
}
