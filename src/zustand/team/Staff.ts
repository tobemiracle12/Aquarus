import { create } from 'zustand'
import _debounce from 'lodash/debounce'
import { Staff } from '@/src/interface/team/interface'
import { AxiosError } from 'axios'
import apiRequest from '@/lib/axios'
import { apiMainError } from '@/lib/apiError'
import { massDeleteItems } from '@/lib/api'

interface FetchStaffResponse {
  count: number
  totalLength: number
  message: string
  page_size: number
  results: Staff[]
}

interface StaffState {
  links: { next: string | null; previous: string | null } | null
  count: number
  page_size: number
  staffResults: Staff[]
  loading: boolean
  error: string | null
  successs?: string | null
  selectedItems: Staff[]
  searchResult: Staff[]
  isAllChecked: boolean
  formData: Staff
  setForm: (key: keyof Staff, value: Staff[keyof Staff]) => void
  resetForm: () => void
  getStaffs: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  getStaff: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  setProcessedResults: (data: FetchStaffResponse) => void
  setLoading?: (loading: boolean) => void
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Staff[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  deleteItem: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  updateItem: (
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

const StaffStore = create<StaffState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  staffResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  formData: {
    id: 0,
    picture: '',
    name: '',
    position: '',
    quote: '',
    email: '',
    staffType: '',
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
        picture: '',
        name: '',
        position: '',
        quote: '',
        email: '',
        staffType: '',
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchStaffResponse) => {
    const updatedResults = results.map((item: Staff) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }))

    set({
      loading: false,
      count: totalLength,
      page_size,
      staffResults: updatedResults,
    })
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState })
  },

  getStaffs: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchStaffResponse>(url, {
        setLoading: StaffStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        StaffStore.getState().setProcessedResults(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  getStaff: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Staff>(url, {
        setLoading: StaffStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        set({
          formData: { ...StaffStore.getState().formData, ...data },
          loading: false,
        })
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      staffResults: state.staffResults.map((item: Staff) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }))
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchStaffResponse>(url)
      if (response) {
        const { results } = response?.data
        const updatedResults = results.map((item: Staff) => ({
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
    selectedItems: Staff[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await massDeleteItems(url, selectedItems, setMessage)
    if (response) {
      const getStaffs = get().getStaffs
      getStaffs(refreshUrl, setMessage)
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await apiRequest<FetchStaffResponse>(url, {
      method: 'DELETE',
      setMessage,
      setLoading: StaffStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      StaffStore.getState().setProcessedResults(data)
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchStaffResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: StaffStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      StaffStore.getState().setProcessedResults(data)
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchStaffResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: StaffStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      StaffStore.getState().setProcessedResults(data)
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.staffResults[index]?.isActive
      const updatedResults = state.staffResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }))
      return {
        staffResults: updatedResults,
      }
    })
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.staffResults.map((tertiary, idx) =>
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
        currencies: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked: isAllChecked,
      }
    })
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.staffResults.length === 0 ? false : !state.isAllChecked
      const updatedResults = state.staffResults.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }))

      const updatedSelectedItems = isAllChecked ? updatedResults : []

      return {
        staffResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      }
    })
  },
}))

export default StaffStore
