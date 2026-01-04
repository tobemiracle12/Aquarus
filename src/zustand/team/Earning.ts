import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Earning } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchEarningResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Earning[];
}

interface EarningState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  results: Earning[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Earning[];
  searchResult: Earning[];
  isAllChecked: boolean;
  formData: Earning;
  setForm: (key: keyof Earning, value: Earning[keyof Earning]) => void;
  resetForm: () => void;
  getItems: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchEarningResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Earning[],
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

const EarningStore = create<EarningState>((set, get) => ({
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
    userId: 0,
    symbol: "",
    amount: 0,
    username: "",
    earning: 0,
    walletName: "",
    walletId: 0,
    time: null,
    serverTime: null,
    picture: "",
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
        userId: 0,
        symbol: "",
        amount: 0,
        username: "",
        earning: 0,
        walletName: "",
        walletId: 0,
        time: null,
        serverTime: null,
        picture: "",
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchEarningResponse) => {
    const updatedResults = results.map((item: Earning) => ({
      ...item,
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count: totalLength,
      page_size,
      results: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  getItems: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchEarningResponse>(url, {
        setLoading: EarningStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        EarningStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: Earning) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchEarningResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Earning) => ({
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
    selectedItems: Earning[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getItems = get().getItems;
      getItems(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await apiRequest<FetchEarningResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: EarningStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      EarningStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchEarningResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: EarningStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      EarningStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchEarningResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: EarningStore.getState().setLoading,
    });
    console.log(response);
    // const data = response?.data;
    // if (data) {
    //   EarningStore.getState().setProcessedResults(data);
    // }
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
        isAllChecked: isAllChecked,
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

export default EarningStore;
