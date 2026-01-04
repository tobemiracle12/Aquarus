import { create } from 'zustand'
import _debounce from 'lodash/debounce'
import { Review } from '@/src/interface/team/interface'
import { AxiosError } from 'axios'
import apiRequest from '@/lib/axios'
import { apiMainError } from '@/lib/apiError'
import { massDeleteItems } from '@/lib/api'

interface FetchReviewResponse {
  count: number
  totalLength: number
  message: string
  page_size: number
  results: Review[]
}

interface ReviewState {
  links: { next: string | null; previous: string | null } | null
  count: number
  page_size: number
  reviews: Review[]
  loading: boolean
  error: string | null
  successs?: string | null
  selectedItems: Review[]
  searchResult: Review[]
  isAllChecked: boolean
  reviewForm: Review
  setForm: (key: keyof Review, value: Review[keyof Review]) => void
  resetForm: () => void
  getReviews: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  getOneReview: (
    url: string,
    setMessage?: (message: string, isError: boolean) => void
  ) => Promise<void>
  getReview: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  setProcessedResults: (data: FetchReviewResponse) => void
  setLoading?: (loading: boolean) => void
  setReview: (item: Review) => void
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Review[],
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

const ReviewStore = create<ReviewState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  reviews: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  reviewForm: {
    id: 0,
    name: '',
    picture: '',
    content: '',
    username: '',
    flag: '',
    country: '',
    time: 0,
    rating: 0,
    status: 0,
  },

  setForm: (key, value) =>
    set((state) => ({
      reviewForm: {
        ...state.reviewForm,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      reviewForm: {
        id: 0,
        name: '',
        picture: '',
        username: '',
        content: '',
        flag: '',
        country: '',
        rating: 0,
        time: 0,
        status: 0,
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchReviewResponse) => {
    const updatedResults = results.map((item: Review) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }))

    set({
      loading: false,
      count: totalLength,
      page_size,
      reviews: updatedResults,
    })
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState })
  },

  // setReview: (item: Review) => {
  //   set({
  //     reviewForm: {
  //       ...item,
  //     },
  //   });
  // },

  getReviews: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchReviewResponse>(url, {
        setLoading: ReviewStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        ReviewStore.getState().setProcessedResults(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  setReview: (item: Review) => {
    set({
      reviewForm: {
        ...item,
        id: Number(item.id),
        isActive: Boolean(item.isActive),
        isChecked: Boolean(item.isChecked),
        picture: item.picture,
        username: item.username,
        name: item.name,
        country: item.country,
        content: item.content,
        rating: item.rating,
        flag: item.flag,
      },
    })
  },

  getOneReview: async (url: string) => {
    try {
      const response = await apiRequest<FetchReviewResponse>(url, {
        setLoading: ReviewStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        ReviewStore.getState().setReview(data.results[0])
      }
    } catch (error: unknown) {
      console.log(error)
    }
  },

  getReview: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Review>(url, {
        setLoading: ReviewStore.getState().setLoading,
      })

      const data = response?.data
      if (data) {
        ReviewStore.getState().setReview(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      reviews: state.reviews.map((item: Review) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }))
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchReviewResponse>(url)
      if (response) {
        const { results } = response?.data
        const updatedResults = results.map((item: Review) => ({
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
    selectedItems: Review[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await massDeleteItems(url, selectedItems, setMessage)
    if (response) {
      const getReviews = get().getReviews
      getReviews(refreshUrl, setMessage)
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await apiRequest<FetchReviewResponse>(url, {
      method: 'DELETE',
      setMessage,
      setLoading: ReviewStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      ReviewStore.getState().setProcessedResults(data)
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchReviewResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: ReviewStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      ReviewStore.getState().setProcessedResults(data)
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchReviewResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: ReviewStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      ReviewStore.getState().setProcessedResults(data)
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.reviews[index]?.isActive
      const updatedResults = state.reviews.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }))
      return {
        reviews: updatedResults,
      }
    })
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.reviews.map((tertiary, idx) =>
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
        state.reviews.length === 0 ? false : !state.isAllChecked
      const updatedResults = state.reviews.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }))

      const updatedSelectedItems = isAllChecked ? updatedResults : []

      return {
        reviews: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      }
    })
  },
}))

export default ReviewStore
