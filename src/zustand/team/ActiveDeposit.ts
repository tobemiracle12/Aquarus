import { create } from "zustand";
import _debounce from "lodash/debounce";
import { ActiveDeposit } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchActiveDepositResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: ActiveDeposit[];
}

interface ActiveDepositState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  results: ActiveDeposit[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: ActiveDeposit[];
  searchResult: ActiveDeposit[];
  isAllChecked: boolean;
  formData: ActiveDeposit;
  setForm: (
    key: keyof ActiveDeposit,
    value: ActiveDeposit[keyof ActiveDeposit]
  ) => void;
  resetForm: () => void;
  getItems: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchActiveDepositResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: ActiveDeposit[],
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

const ActiveDepositStore = create<ActiveDepositState>((set, get) => ({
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
    earnings: 0,
    daysRemaining: 0,
    symbol: "",
    amount: 0,
    username: "",
    planName: "",
    walletName: "",
    walletId: 0,
    planDuration: 0,
    time: null,
    picture: "",
    referral: "",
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
        earnings: 0,
        daysRemaining: 0,
        symbol: "",
        amount: 0,
        username: "",
        planName: "",
        walletName: "",
        walletId: 0,
        planDuration: 0,
        time: null,
        picture: "",
        referral: "",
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
  }: FetchActiveDepositResponse) => {
    const updatedResults = results.map((item: ActiveDeposit) => ({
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
      const response = await apiRequest<FetchActiveDepositResponse>(url, {
        setLoading: ActiveDepositStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        ActiveDepositStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: ActiveDeposit) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchActiveDepositResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: ActiveDeposit) => ({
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
    selectedItems: ActiveDeposit[],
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
    const response = await apiRequest<FetchActiveDepositResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: ActiveDepositStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      ActiveDepositStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchActiveDepositResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: ActiveDepositStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      ActiveDepositStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchActiveDepositResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: ActiveDepositStore.getState().setLoading,
    });
    console.log(response);
    // const data = response?.data;
    // if (data) {
    //   ActiveDepositStore.getState().setProcessedResults(data);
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

export default ActiveDepositStore;
