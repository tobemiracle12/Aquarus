import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Faq } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchFaqResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Faq[];
}

interface FaqState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  faqResults: Faq[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Faq[];
  searchResult: Faq[];
  isAllChecked: boolean;
  faq: Faq;
  setForm: (key: keyof Faq, value: Faq[keyof Faq]) => void;
  resetForm: () => void;
  getFaqs: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getFaq: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchFaqResponse) => void;
  setLoading?: (loading: boolean) => void;
  setFaq: (item: Faq) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Faq[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  deleteItem: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  updateItem: (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void,
    refreshUrl?: string
  ) => Promise<void>;
  postItem: (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  toggleChecked: (index: number) => void;
  toggleActive: (index: number) => void;
  toggleAllSelected: () => void;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const FaqStore = create<FaqState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  faqResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  faq: {
    id: 0,
    question: "",
    answer: "",
    category: "",
  },

  setForm: (key, value) =>
    set((state) => ({
      faq: {
        ...state.faq,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      faq: {
        id: 0,
        question: "",
        answer: "",
        category: "",
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchFaqResponse) => {
    const updatedResults = results.map((item: Faq) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count: totalLength,
      page_size,
      faqResults: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  setFaq: (item: Faq) => {
    set({
      faq: {
        ...item,
        id: Number(item.id),
        isActive: Boolean(item.isActive),
        isChecked: Boolean(item.isChecked),
        question: item.question,
        answer: item.answer,
      },
    });
  },

  getFaqs: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchFaqResponse>(url, {
        setLoading: FaqStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        FaqStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  getFaq: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Faq>(url, {
        setLoading: FaqStore.getState().setLoading,
      });

      const data = response?.data;
      if (data) {
        FaqStore.getState().setFaq(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      faqResults: state.faqResults.map((item: Faq) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchFaqResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Faq) => ({
          ...item,
          isChecked: false,
          isActive: false,
        }));
        set({ searchResult: updatedResults });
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
    selectedItems: Faq[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getFaqs = get().getFaqs;
      getFaqs(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await apiRequest<FetchFaqResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: FaqStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      FaqStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchFaqResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: FaqStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      FaqStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchFaqResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: FaqStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      FaqStore.getState().setProcessedResults(data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.faqResults[index]?.isActive;
      const updatedResults = state.faqResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        faqResults: updatedResults,
      };
    });
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.faqResults.map((tertiary, idx) =>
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
        currencies: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked: isAllChecked,
      };
    });
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.faqResults.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.faqResults.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedItems = isAllChecked ? updatedResults : [];

      return {
        faqResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },
}));

export default FaqStore;
