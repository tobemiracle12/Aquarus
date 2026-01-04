import { create } from 'zustand'
import { Term } from '@/src/interface/team/interface'
import apiRequest from '@/lib/axios'
import { apiMainError } from '@/lib/apiError'
import { massDeleteItems } from '@/lib/api'

interface FetchTermResponse {
  count: number
  totalLength: number
  message: string
  page_size: number
  results: Term[]
}

interface TermState {
  links: { next: string | null; previous: string | null } | null
  count: number
  page_size: number
  termResults: Term[]
  loading: boolean
  error: string | null
  successs?: string | null
  selectedItems: Term[]
  searchResult: Term[]
  isAllChecked: boolean
  termForm: Term
  setForm: (key: keyof Term, value: Term[keyof Term]) => void
  resetForm: () => void
  getTerms: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  getTerm: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  setProcessedResults: (data: FetchTermResponse) => void
  setLoading?: (loading: boolean) => void
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Term[],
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
}

const TermStore = create<TermState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  termResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  termForm: {
    id: 0,
    title: '',
    category: '',
    content: '',
    message: '',
  },

  setForm: (key, value) =>
    set((state) => ({
      termForm: {
        ...state.termForm,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      termForm: {
        id: 0,
        title: '',
        category: '',
        content: '',
        message: '',
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchTermResponse) => {
    const updatedResults = results.map((item: Term) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }))

    set({
      loading: false,
      count: totalLength,
      page_size,
      termResults: updatedResults,
    })
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState })
  },

  getTerms: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchTermResponse>(url, {
        setLoading: TermStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        TermStore.getState().setProcessedResults(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  getTerm: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Term>(url, {
        setLoading: TermStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        TermStore.setState({
          termForm: data,
        })
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      termResults: state.termResults.map((item: Term) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }))
  },

  massDelete: async (
    url: string,
    refreshUrl: string,
    selectedItems: Term[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await massDeleteItems(url, selectedItems, setMessage)
    if (response) {
      const getTerms = get().getTerms
      getTerms(refreshUrl, setMessage)
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await apiRequest<FetchTermResponse>(url, {
      method: 'DELETE',
      setMessage,
      setLoading: TermStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      TermStore.getState().setProcessedResults(data)
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchTermResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: TermStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      TermStore.getState().setProcessedResults(data)
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchTermResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: TermStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      TermStore.getState().setProcessedResults(data)
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.termResults[index]?.isActive
      const updatedResults = state.termResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }))
      return {
        termResults: updatedResults,
      }
    })
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.termResults.map((tertiary, idx) =>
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
        termResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked: isAllChecked,
      }
    })
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.termResults.length === 0 ? false : !state.isAllChecked
      const updatedResults = state.termResults.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }))

      const updatedSelectedItems = isAllChecked ? updatedResults : []

      return {
        termResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      }
    })
  },
}))

export default TermStore
