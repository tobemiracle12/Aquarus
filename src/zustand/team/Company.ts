import { create } from 'zustand'
import apiRequest from '@/lib/axios'
import _debounce from 'lodash/debounce'
import { Company } from '@/src/interface/team/interface'
import axios, { AxiosError } from 'axios'
import { massDeleteItems, deleteItem } from '@/lib/api'

interface FetchResponse {
  message: string
  count: number
  page_size: number
  results: Company[]
  data: Company
}

interface CompanyState {
  links: { next: string | null; previous: string | null } | null
  count: number
  page_size: number
  results: Company[]
  loading: boolean
  error: string | null
  successs?: string | null
  selectedItems: Company[]
  searchResult: Company[]
  searchedResults: Company[]
  isAllChecked: boolean
  formData: Company
  setForm: (key: keyof Company, value: Company[keyof Company]) => void
  resetForm: () => void
  getCompanies: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  getItem: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  setProcessedResults: (data: FetchResponse) => void
  setLoading?: (loading: boolean) => void
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Company[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  deleteItem: (
    url: string,
    refreshUrl: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  updateItem: (
    url: string,
    updatedItem: FormData,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  postItem: (
    url: string,
    updatedItem: FormData,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  reshuffleResults: () => void
  searchItem: (url: string) => void
}

const CompanyStore = create<CompanyState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  results: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  searchedResults: [],
  isAllChecked: false,
  formData: {
    id: 0,
    companyAddress: '',
    companyDomain: '',
    companyName: '',
    tradeCommission: 0,
    systemEmail: '',
    phoneNumber: '',
    ai: '',
    normal: '',
    activeMembers: 0,
    totalMembers: 0,
    onlineMembers: 0,
    purchase: 0,
    dailyIncrease: 0,
    referralPercent: 0,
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
        companyAddress: '',
        companyDomain: '',
        companyName: '',
        systemEmail: '',
        phoneNumber: '',
        ai: '',
        normal: '',
        tradeCommission: 0,
        activeMembers: 0,
        totalMembers: 0,
        onlineMembers: 0,
        purchase: 0,
        dailyIncrease: 0,
        referralPercent: 0,
      },
    }),

  setLoading: (loadState: boolean) => {
    set({ loading: loadState })
  },

  setProcessedResults: ({ count, page_size, results }: FetchResponse) => {
    if (results) {
      const updatedResults = results.map((item: Company) => ({
        ...item,
        isChecked: false,
        isActive: false,
      }))

      set({
        loading: false,
        count,
        page_size,
        results: updatedResults,
      })
    }
  },

  getCompanies: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchResponse>(url, {
        setLoading: CompanyStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        set({ formData: data.results[0] })
        CompanyStore.getState().setProcessedResults(data)
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        setMessage(error.response.data.message, false)
      } else {
        console.error('Failed to fetch staff:', error)
        setMessage('An unexpected error occurred.', false)
      }
    }
  },

  getItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchResponse>(url, {
        setLoading: CompanyStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        set({
          formData: { ...CompanyStore.getState().formData, ...data },
          loading: false,
        })
      }
    } catch (error: unknown) {
      console.error('Failed to fetch staff:', error)
      setMessage('An unexpected error occurred.', false)
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: Company) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }))
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchResponse>(url)
      if (response) {
        const { results } = response?.data
        const updatedResults = results.map((item: Company) => ({
          ...item,
          isChecked: false,
          isActive: false,
        }))
        set({ searchedResults: updatedResults })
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
    selectedItems: Company[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await massDeleteItems(url, selectedItems, setMessage)
    if (response) {
      const getCompanies = get().getCompanies
      getCompanies(refreshUrl, setMessage)
    }
  },

  deleteItem: async (
    url: string,
    refreshUrl: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await deleteItem(url, setMessage)
    if (response) {
      const getCompanies = get().getCompanies
      getCompanies(refreshUrl, setMessage)
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: CompanyStore.getState().setLoading,
    })
    const { data } = response?.data
    if (data) {
      set({
        formData: { ...CompanyStore.getState().formData, ...data },
        loading: false,
      })
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: CompanyStore.getState().setLoading,
    })
    if (response?.status !== 404 && response?.data) {
      set({ loading: false, error: null })
      CompanyStore.getState().setProcessedResults(response.data)
    } else {
      set({ loading: false, error: null })
    }
  },
}))

export default CompanyStore
