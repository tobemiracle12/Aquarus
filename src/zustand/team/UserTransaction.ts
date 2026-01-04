import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Transaction } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchTransactionResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Transaction[];
}

interface TransactionState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  results: Transaction[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Transaction[];
  searchResult: Transaction[];
  isAllChecked: boolean;
  formData: Transaction;
  setForm: (
    key: keyof Transaction,
    value: Transaction[keyof Transaction]
  ) => void;
  resetForm: () => void;
  getItems: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchTransactionResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Transaction[],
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

const TransactionStore = create<TransactionState>((set, get) => ({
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
    planId: 0,
    email: "",
    symbol: "",
    amount: 0,
    username: "",
    transactionType: "",
    planName: "",
    walletName: "",
    walletId: 0,
    planDuration: 0,
    time: null,
    picture: "",
    referral: "",
    status: 0,
    percent: 0,
    fromBalance: false,
    planCycle: "",
    dateCreated: null,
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
        planId: 0,
        email: "",
        symbol: "",
        amount: 0,
        username: "",
        transactionType: "",
        planName: "",
        walletName: "",
        walletId: 0,
        planDuration: 0,
        time: null,
        picture: "",
        referral: "",
        status: 0,
        percent: 0,
        fromBalance: false,
        planCycle: "",
        dateCreated: null,
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchTransactionResponse) => {
    const updatedResults = results.map((item: Transaction) => ({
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
      const response = await apiRequest<FetchTransactionResponse>(url, {
        setLoading: TransactionStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        TransactionStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: Transaction) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchTransactionResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Transaction) => ({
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
    selectedItems: Transaction[],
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
    const response = await apiRequest<FetchTransactionResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: TransactionStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      TransactionStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchTransactionResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: TransactionStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      TransactionStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchTransactionResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: TransactionStore.getState().setLoading,
    });
    console.log(response);
    // const data = response?.data;
    // if (data) {
    //   TransactionStore.getState().setProcessedResults(data);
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

export default TransactionStore;
