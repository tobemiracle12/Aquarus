import { create } from "zustand";
import _debounce from "lodash/debounce";
import apiRequest from "@/lib/axios";

import { News } from "@/src/interface/team/interface";
import { massDeleteItems } from "@/lib/api";
import { apiMainError } from "@/lib/apiError";

interface FetchResponse {
  message: string;
  count: number;
  page_size: number;
  results: News[];
}
interface NewsState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  results: News[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: News[];
  searchedItems: News[];
  isAllChecked: boolean;
  formData: News;
  setForm: (key: keyof News, value: News[keyof News]) => void;
  resetForm: () => void;
  getItems: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: News[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  deleteItem: (
    url: string,
    setMessage: (message: string, isError: boolean) => void,
    setLoading?: (loading: boolean) => void
  ) => Promise<void>;
  updateItem: (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  postItem: (
    url: string,
    data: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  toggleChecked: (index: number) => void;
  toggleActive: (index: number) => void;
  toggleAllSelected: () => void;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const NewsStore = create<NewsState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  results: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchedItems: [],
  isAllChecked: false,
  formData: {
    _id: "",
    placeId: "",
    title: "",
    content: "",
    author: "",
    publishedAt: null,
    status: "",
    state: "",
    level: "",
    country: "",
    interests: 0,
    comments: 0,
    saves: 0,
    likes: 0,
    tags: "",
    continent: "",
    picture: null,
    video: null,
    videoUrl: "",
    category: "",
    subtitle: "",
    source: "",
    isFeatured: false,
    seoTitle: "",
    seoDescription: "",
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
        _id: "",
        placeId: "",
        title: "",
        content: "",
        author: "",
        publishedAt: null,
        status: "",
        state: "",
        level: "",
        country: "",
        interests: 0,
        comments: 0,
        saves: 0,
        likes: 0,
        tags: "",
        continent: "",
        picture: null,
        video: null,
        videoUrl: "",
        category: "",
        subtitle: "",
        source: "",
        isFeatured: false,
        seoTitle: "",
        seoDescription: "",
      },
    }),

  setProcessedResults: ({ count, page_size, results }: FetchResponse) => {
    if (results) {
      const updatedResults = results.map((item: News) => ({
        ...item,
        isChecked: false,
        isActive: false,
      }));

      set({
        count,
        page_size,
        results: updatedResults,
      });
    }
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  getItems: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchResponse>(url, {
        setLoading: NewsStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        NewsStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: News) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    const response = await apiRequest<FetchResponse>(url, {
      setLoading: NewsStore.getState().setLoading,
    });
    const { results } = response?.data;
    if (results) {
      set({ searchedItems: results });
    }
  }, 1000),

  massDelete: async (
    url: string,
    refreshUrl: string,
    selectedItems: News[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getItems = get().getItems;
      getItems(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void,
    setLoading?: (loading: boolean) => void
  ) => {
    const response = await apiRequest<FetchResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading,
    });
    const data = response?.data;
    if (data) {
      NewsStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: NewsStore.getState().setLoading,
    });
    if (response?.status !== 404 && response?.data) {
      NewsStore.getState().setProcessedResults(response.data);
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
      setLoading: NewsStore.getState().setLoading,
    });
    if (response?.status !== 404 && response?.data) {
      NewsStore.getState().setProcessedResults(response.data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.results[index]?.isActive;
      const updatedResults = state.results.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        results: updatedResults,
      };
    });
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.results.map((tertiary, idx) =>
        idx === index
          ? { ...tertiary, isChecked: !tertiary.isChecked }
          : tertiary
      );

      const isAllChecked = updatedResults.every(
        (tertiary) => tertiary.isChecked
      );
      const updatedSelectedItems = updatedResults.filter(
        (tertiary) => tertiary.isChecked
      );

      return {
        results: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.results.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.results.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedItems = isAllChecked ? updatedResults : [];

      return {
        results: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },
}));

export default NewsStore;
