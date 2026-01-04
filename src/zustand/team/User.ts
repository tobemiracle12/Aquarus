import { create } from 'zustand'
import _debounce from 'lodash/debounce'
import { User } from '@/src/interface/team/interface'
import { AxiosError } from 'axios'
import apiRequest from '@/lib/axios'
import { apiMainError } from '@/lib/apiError'
import { massDeleteItems } from '@/lib/api'
import { useAuthStore } from '../authStore'

interface FetchUserResponse {
  count: number
  totalLength: number
  message: string
  page_size: number
  results: User[]
  user: User
}

interface UsersState {
  links: { next: string | null; previous: string | null } | null
  count: number
  page_size: number
  results: User[]
  loading: boolean
  error: string | null
  successs?: string | null
  selectedItems: User[]
  searchResult: User[]
  isAllChecked: boolean
  formData: User
  setForm: (key: keyof User, value: User[keyof User]) => void
  resetForm: () => void
  getUsers: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  getAUser: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  setProcessedResults: (data: FetchUserResponse) => void
  setLoading?: (loading: boolean) => void
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: User[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  deleteItem: (
    url: string,
    setMessage: (message: string, isError: boolean) => void,
    refreshUrl?: string
  ) => Promise<void>
  updateItem: (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void,
    refreshUrl?: string
  ) => Promise<void>
  updateMe: (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void,
    refreshUrl?: string
  ) => Promise<void>
  postItem: (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  toggleChecked: (index: number) => void
  toggleActive: (index: number) => void
  toggleAllSelected: () => void
  reshuffleResults: () => void
  searchItem: (url: string) => void
}

const UserStore = create<UsersState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  results: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  formData: {
    id: 0,
    username: '',
    email: '',
    fullName: '',
    phone: '',
    password: '',
    picture: '',
    totalBalance: 0,
    commission: '',
    referredBy: '',
    address: '',
    signupIp: '',
    signupCountry: '',
    countryFlag: '',
    trackPIn: '',
    suspended: '',
    isFirstTime: false,
    status: '',
    dob: null,
    dateCreated: null,
  },
  setForm: (key, value) =>
    set((state) => ({
      formData: {
        ...state.formData,
        [key]: value,
      },
    })),
  resetForm: () =>
    set({
      formData: {
        id: 0,
        username: '',
        email: '',
        fullName: '',
        phone: '',
        password: '',
        picture: '',
        totalBalance: 0,
        commission: '',
        referredBy: '',
        address: '',
        signupIp: '',
        signupCountry: '',
        countryFlag: '',
        trackPIn: '',
        suspended: '',
        isFirstTime: false,
        status: '',
        dob: null,
        dateCreated: null,
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchUserResponse) => {
    const updatedResults = results.map((item: User) => ({
      ...item,
      isChecked: false,
      isActive: false,
    }))

    set({
      loading: false,
      count: totalLength,
      page_size,
      results: updatedResults,
    })
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState })
  },

  getUsers: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchUserResponse>(url, {
        setLoading: UserStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        UserStore.getState().setProcessedResults(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  getAUser: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchUserResponse>(url, {
        setLoading: UserStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        set({
          formData: { ...UserStore.getState().formData, ...data },
          loading: false,
        })
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: User) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }))
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchUserResponse>(url)
      if (response) {
        const { results } = response?.data
        const updatedResults = results.map((item: User) => ({
          ...item,
          isChecked: false,
          isActive: false,
        }))
        set({ searchResult: updatedResults })
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError && error.response?.data?.message) {
        set({
          error: error.message || 'Failed to search items',
          loading: false,
        })
      } else {
        set({
          error: 'Failed to search items',
          loading: false,
        })
      }
    }
  }, 1000),

  massDelete: async (
    url: string,
    refreshUrl: string,
    selectedItems: User[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await massDeleteItems(url, selectedItems, setMessage)
    if (response) {
      const getUsers = get().getUsers
      getUsers(refreshUrl, setMessage)
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await apiRequest<FetchUserResponse>(url, {
      method: 'DELETE',
      setMessage,
      setLoading: UserStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      UserStore.getState().setProcessedResults(data)
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchUserResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: UserStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      UserStore.getState().setProcessedResults(data)
    }
  },
  updateMe: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchUserResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: UserStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      useAuthStore.getState().setUser(data.user)
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchUserResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: UserStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      UserStore.getState().setProcessedResults(data)
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.results[index]?.isActive
      const updatedResults = state.results.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }))
      return {
        results: updatedResults,
      }
    })
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.results.map((tertiary, idx) =>
        idx === index
          ? { ...tertiary, isChecked: !tertiary.isChecked }
          : tertiary
      )

      const isAllChecked = updatedResults.every(
        (tertiary) => tertiary.isChecked
      )
      const updatedSelectedItems = updatedResults.filter(
        (tertiary) => tertiary.isChecked
      )

      return {
        results: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked: isAllChecked,
      }
    })
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.results.length === 0 ? false : !state.isAllChecked
      const updatedResults = state.results.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }))

      const updatedSelectedItems = isAllChecked ? updatedResults : []

      return {
        results: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      }
    })
  },
}))

export default UserStore
