import { create } from 'zustand'
import _debounce from 'lodash/debounce'
import { About } from '@/src/interface/team/interface'
import { AxiosError } from 'axios'
import apiRequest from '@/lib/axios'
import { apiMainError } from '@/lib/apiError'
import { massDeleteItems } from '@/lib/api'

interface FetchAboutResponse {
  count: number
  totalLength: number
  message: string
  page_size: number
  results: About[]
}

interface AboutState {
  links: { next: string | null; previous: string | null } | null
  count: number
  page_size: number
  aboutResults: About[]
  loading: boolean
  error: string | null
  successs?: string | null
  selectedItems: About[]
  searchResult: About[]
  isAllChecked: boolean
  about: About
  setForm: (key: keyof About, value: About[keyof About]) => void
  resetForm: () => void
  getAbouts: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  getAbout: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  setProcessedResults: (data: FetchAboutResponse) => void
  setLoading?: (loading: boolean) => void
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: About[],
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

const AboutStore = create<AboutState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  aboutResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  about: {
    id: 0,
    banner: '',
    document: '',
    title: '',
    certificate: '',
    content: '',
    video: '',
    aboutType: '',
    time: 0,
  },

  setForm: (key, value) =>
    set((state) => ({
      about: {
        ...state.about,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      about: {
        id: 0,
        banner: '',
        document: '',
        title: '',
        certificate: '',
        content: '',
        video: '',
        aboutType: '',
        time: 0,
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchAboutResponse) => {
    const updatedResults = results.map((item: About) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }))

    set({
      loading: false,
      count: totalLength,
      page_size,
      aboutResults: updatedResults,
    })
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState })
  },

  getAbouts: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchAboutResponse>(url, {
        setLoading: AboutStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        AboutStore.getState().setProcessedResults(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  getAbout: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<About>(url, {
        setLoading: AboutStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        set({
          about: { ...AboutStore.getState().about, ...data },
          loading: false,
        })
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      aboutResults: state.aboutResults.map((item: About) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }))
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchAboutResponse>(url)
      if (response) {
        const { results } = response?.data
        const updatedResults = results.map((item: About) => ({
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
    selectedItems: About[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await massDeleteItems(url, selectedItems, setMessage)
    if (response) {
      const getAbouts = get().getAbouts
      getAbouts(refreshUrl, setMessage)
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await apiRequest<FetchAboutResponse>(url, {
      method: 'DELETE',
      setMessage,
      setLoading: AboutStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      AboutStore.getState().setProcessedResults(data)
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchAboutResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: AboutStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      AboutStore.getState().setProcessedResults(data)
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchAboutResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: AboutStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      AboutStore.getState().setProcessedResults(data)
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.aboutResults[index]?.isActive
      const updatedResults = state.aboutResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }))
      return {
        aboutResults: updatedResults,
      }
    })
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.aboutResults.map((tertiary, idx) =>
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
        state.aboutResults.length === 0 ? false : !state.isAllChecked
      const updatedResults = state.aboutResults.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }))

      const updatedSelectedItems = isAllChecked ? updatedResults : []

      return {
        aboutResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      }
    })
  },
}))

export default AboutStore
