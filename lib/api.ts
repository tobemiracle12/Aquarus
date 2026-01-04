import { AxiosError } from 'axios'
import apiRequest from './axios'
import { ApiResponse } from '@/src/interface/team/interface'

export const massDeleteItems = async (
  url: string,
  selectedItems: unknown[],
  setMessage: (message: string, isError: boolean) => void
) => {
  if (selectedItems.length === 0) {
    setMessage('Please select at least one item to delete', false)
    return
  }
  try {
    await apiRequest<ApiResponse>(url, {
      method: 'POST',
      body: selectedItems,
    })
    // const { message } = response?.data;
    // setMessage(message, true);
    return true
  } catch (error: unknown) {
    if (error instanceof AxiosError && error.response?.data?.message) {
      setMessage(error.response.data.message, false)
    } else {
      console.error('Failed to post item:', error)
      setMessage('An unexpected error occurred.', false)
    }
  }
}

export const deleteItem = async (
  url: string,
  setMessage: (message: string, isError: boolean) => void
) => {
  try {
    const response = await apiRequest(url, {
      method: 'DELETE',
    })
    setMessage('The item is deleted successfully', true)
    return response
  } catch (error: unknown) {
    if (error instanceof AxiosError && error.response?.data?.message) {
      setMessage(error.response.data.message, false)
    } else {
      console.error('Failed to post item:', error)
      setMessage('An unexpected error occurred.', false)
    }
  }
}

export const searchRecord = async (url: string) => {
  try {
    const response = await apiRequest<ApiResponse>(url)
    return response?.data
  } catch (error: unknown) {
    console.error('Search failed:', error)
  }
}

export const Post = async (
  newItem: FormData | Record<string, unknown>,
  url: string
) => {
  const response = await apiRequest<ApiResponse>(url, {
    method: 'POST',
    body: newItem,
  })
  return response
}

export const Get = async (url: string) => {
  const response = await apiRequest<ApiResponse>(url)
  return response
}
