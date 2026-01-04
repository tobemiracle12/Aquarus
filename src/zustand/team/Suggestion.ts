import { create } from "zustand";
import apiRequest from "@/lib/axios";
import _debounce from "lodash/debounce";
import { TradeView } from "@/src/interface/team/interface";
import axios, { AxiosError } from "axios";
import { massDeleteItems, deleteItem } from "@/lib/api";

interface FetchResponse {
  message: string;
  count: number;
  page_size: number;
  results: TradeView[];
  data: TradeView;
}

interface SuggestionState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  suggestions: TradeView[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: TradeView[];
  searchResult: TradeView[];
  searchedResults: TradeView[];
  isAllChecked: boolean;
  formData: TradeView;
  setForm: (key: keyof TradeView, value: TradeView[keyof TradeView]) => void;
  resetForm: () => void;
  getSuggestions: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getItem: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: TradeView[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  deleteItem: (
    url: string,
    refreshUrl: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  updateItem: (
    url: string,
    updatedItem: FormData,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  postItem: (
    url: string,
    updatedItem: FormData,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const SuggestionStore = create<SuggestionState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  suggestions: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  searchedResults: [],
  isAllChecked: false,
  formData: {
    id: 0,
    title: "",
    content: "",
    day: 0,
    percent: 0,
    timeFrom: 0,
    timeTo: 0,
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
        title: "",
        content: "",
        day: 0,
        percent: 0,
        timeFrom: 0,
        timeTo: 0,
      },
    }),

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  setProcessedResults: ({ count, page_size, results }: FetchResponse) => {
    if (results) {
      const updatedResults = results.map((item: TradeView) => ({
        ...item,
        isChecked: false,
        isActive: false,
      }));

      set({
        loading: false,
        count,
        page_size,
        suggestions: updatedResults,
      });
    }
  },

  getSuggestions: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchResponse>(url, {
        setLoading: SuggestionStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        SuggestionStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        setMessage(error.response.data.message, false);
      } else {
        setMessage("An unexpected error occurred.", false);
      }
    }
  },

  getItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchResponse>(url, {
        setLoading: SuggestionStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        set({
          formData: { ...SuggestionStore.getState().formData, ...data },
          loading: false,
        });
      }
    } catch (error: unknown) {
      console.error("Failed to fetch staff:", error);
      setMessage("An unexpected error occurred.", false);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      suggestions: state.suggestions.map((item: TradeView) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: TradeView) => ({
          ...item,
          isChecked: false,
          isActive: false,
        }));
        set({ searchedResults: updatedResults });
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError && error.response?.data?.message) {
        set({
          error: error.message || "Failed to search items",
          loading: false,
        });
      } else {
        set({
          error: "Failed to search items",
          loading: false,
        });
      }
    }
  }, 1000),

  massDelete: async (
    url: string,
    refreshUrl: string,
    selectedItems: TradeView[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getSuggestions = get().getSuggestions;
      getSuggestions(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    refreshUrl: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await deleteItem(url, setMessage);
    if (response) {
      const getSuggestions = get().getSuggestions;
      getSuggestions(refreshUrl, setMessage);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: SuggestionStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      SuggestionStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: SuggestionStore.getState().setLoading,
    });
    if (response?.status !== 404 && response?.data) {
      set({ loading: false, error: null });
      SuggestionStore.getState().setProcessedResults(response.data);
    } else {
      set({ loading: false, error: null });
    }
  },
}));

export default SuggestionStore;
