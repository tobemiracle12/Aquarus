import { create } from 'zustand'
import _debounce from 'lodash/debounce'
import { Plan } from '@/src/interface/team/interface'
import { AxiosError } from 'axios'
import apiRequest from '@/lib/axios'
import { apiMainError } from '@/lib/apiError'
import { massDeleteItems } from '@/lib/api'

interface FetchPlanResponse {
  count: number
  totalLength: number
  message: string
  page_size: number
  results: Plan[]
}

interface PlanState {
  links: { next: string | null; previous: string | null } | null
  count: number
  page_size: number
  planResults: Plan[]
  loading: boolean
  error: string | null
  successs?: string | null
  selectedItems: Plan[]
  searchResult: Plan[]
  isAllChecked: boolean
  plan: Plan
  setForm: (key: keyof Plan, value: Plan[keyof Plan]) => void
  resetForm: () => void
  getPlans: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  getPlan: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>
  setProcessedResults: (data: FetchPlanResponse) => void
  setLoading?: (loading: boolean) => void
  setPlan: (item: Plan) => void
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Plan[],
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

const PlanStore = create<PlanState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  planResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  plan: {
    id: 0,
    planName: '',
    planPeriod: '',
    planDuration: 0,
    planPercentage: 0,
    planMaximum: 0,
    planMinimum: 0,
    referralCommission: 0,
    planCycle: 0,
    planTags: '',
    planDescription: '',
    planBanner: '',
    time: 0,
    volume: 0,
  },

  setForm: (key, value) =>
    set((state) => ({
      plan: {
        ...state.plan,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      plan: {
        id: 0,
        planName: 'Select Plan',
        planPeriod: '',
        planDuration: 0,
        planPercentage: 0,
        planMaximum: 0,
        planMinimum: 0,
        referralCommission: 0,
        planCycle: 0,
        planTags: '',
        planDescription: '',
        planBanner: '',
        time: 0,
        volume: 0,
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchPlanResponse) => {
    const updatedResults = results.map((item: Plan) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }))

    set({
      loading: false,
      count: totalLength,
      page_size,
      planResults: updatedResults,
    })
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState })
  },

  setPlan: (item: Plan) => {
    set({
      plan: {
        ...item,
        id: Number(item.id),
        isActive: Boolean(item.isActive),
        isChecked: Boolean(item.isChecked),
        planCycle: Number(item.planCycle),
        planDuration: Number(item.planDuration),
        planMaximum: Number(item.planMaximum),
        planMinimum: Number(item.planMinimum),
        planPercentage: Number(item.planPercentage),
        referralCommission: Number(item.referralCommission),
        time: Number(item.time),
        volume: Number(item.volume),
      },
    })
  },

  getPlans: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchPlanResponse>(url, {
        setLoading: PlanStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        PlanStore.getState().setProcessedResults(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  getPlan: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Plan>(url, {
        setLoading: PlanStore.getState().setLoading,
      })
      const data = response?.data
      if (data) {
        PlanStore.getState().setPlan(data)
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage)
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      planResults: state.planResults.map((item: Plan) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }))
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchPlanResponse>(url)
      if (response) {
        const { results } = response?.data
        const updatedResults = results.map((item: Plan) => ({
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
    selectedItems: Plan[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await massDeleteItems(url, selectedItems, setMessage)
    if (response) {
      const getPlans = get().getPlans
      getPlans(refreshUrl, setMessage)
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    })
    const response = await apiRequest<FetchPlanResponse>(url, {
      method: 'DELETE',
      setMessage,
      setLoading: PlanStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      PlanStore.getState().setProcessedResults(data)
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchPlanResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: PlanStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      PlanStore.getState().setProcessedResults(data)
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null })
    const response = await apiRequest<FetchPlanResponse>(url, {
      method: 'POST',
      body: updatedItem,
      setMessage,
      setLoading: PlanStore.getState().setLoading,
    })
    const data = response?.data
    if (data) {
      PlanStore.getState().setProcessedResults(data)
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.planResults[index]?.isActive
      const updatedResults = state.planResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }))
      return {
        planResults: updatedResults,
      }
    })
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.planResults.map((tertiary, idx) =>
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
        planResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked: isAllChecked,
      }
    })
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.planResults.length === 0 ? false : !state.isAllChecked
      const updatedResults = state.planResults.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }))

      const updatedSelectedItems = isAllChecked ? updatedResults : []

      return {
        planResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      }
    })
  },
}))

export default PlanStore
