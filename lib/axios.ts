import axios, { AxiosRequestConfig, AxiosResponse, Method } from 'axios'
import { apiMainError } from '@/lib/apiError'
import { useAuthStore } from '@/src/zustand/authStore'
const apiClient = axios.create({
  baseURL: 'https://aquariusdutch.online/aquarius/api',
  timeout: 60000,
})

apiClient.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState()
  if (token) {
    config.headers['Authorization'] = `Bearer ${token.trim()}`
  } else {
    console.warn('No token.')
  }
  return config
})

interface ApiResponse {
  message?: string
  id?: number
}

export const apiRequest = async <T extends ApiResponse>(
  url: string,
  options: {
    method?: Method
    body?: unknown
    params?: Record<string, unknown>
    headers?: Record<string, string>
    isMultipart?: boolean
    setMessage?: (message: string, isError: boolean) => void
    setLoading?: (loading: boolean) => void
  } = {}
): Promise<AxiosResponse<T>> => {
  const {
    method = 'GET',
    body,
    params,
    headers = {},
    isMultipart = false,
    setMessage,
    setLoading,
  } = options

  const config: AxiosRequestConfig = {
    url,
    method,
    params,
    headers: {
      ...headers,
      ...(isMultipart ? { 'content-type': 'multipart/form-data' } : {}),
    },
    data: body
      ? isMultipart
        ? toFormData(body as Record<string, unknown>)
        : (body as Record<string, unknown>)
      : undefined,
  }

  try {
    if (setLoading) setLoading(true)
    const response = await apiClient.request<T>(config)

    if (response.data && response.data.message && setMessage) {
      setMessage(response.data.message, true)
    }

    return response
  } catch (error: unknown) {
    console.log(error)
    if (setMessage) {
      apiMainError(error, setMessage)
    }
    if (axios.isAxiosError(error)) {
      if (setMessage && error.response?.data?.message) {
        setMessage(error.response.data.message, false)
      }
      throw error.response ?? error
    } else {
      if (setMessage) {
        setMessage((error as Error).message, false)
      }
      throw error
    }
  } finally {
    if (setLoading) setLoading(false)
  }
}

const toFormData = (data: Record<string, unknown>): FormData => {
  const formData = new FormData()
  Object.keys(data).forEach((key) => {
    const value = data[key]
    if (Array.isArray(value)) {
      value.forEach((item) => {
        if (typeof item === 'string' || item instanceof Blob) {
          formData.append(`${key}[]`, item)
        } else {
          formData.append(`${key}[]`, JSON.stringify(item)) // Convert non-string/Blob to JSON string
        }
      })
    } else if (typeof value === 'string' || value instanceof Blob) {
      formData.append(key, value)
    } else {
      formData.append(key, JSON.stringify(value)) // Convert non-string/Blob to JSON string
    }
  })
  return formData
}

export default apiRequest
