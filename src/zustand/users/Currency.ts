import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Currency } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchCurrencyResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Currency[];
}

interface CurrencyState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  currencies: Currency[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Currency[];
  searchResult: Currency[];
  isAllChecked: boolean;
  currencyData: Currency;
  setForm: (key: keyof Currency, value: Currency[keyof Currency]) => void;
  resetForm: () => void;
  getCurrencies: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getCurrency: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchCurrencyResponse) => void;
  setCurrency: (data: Currency) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Currency[],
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

const CurrencyStore = create<CurrencyState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  currencies: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  currencyData: {
    id: 0,
    balance: 0,
    name: "",
    symbol: "",
    address: "",
    picture: "",
    totalDeposit: 0,
    totalWithdrawal: 0,
    activeDeposit: 0,
    pendingWithdrawal: 0,
    dateCreated: null,
  },

  setForm: (key, value) =>
    set((state) => ({
      currencyData: {
        ...state.currencyData,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      currencyData: {
        id: 0,
        balance: 0,
        name: "",
        symbol: "",
        address: "",
        picture: "",
        totalDeposit: 0,
        totalWithdrawal: 0,
        activeDeposit: 0,
        pendingWithdrawal: 0,
        dateCreated: null,
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchCurrencyResponse) => {
    const updatedResults = results.map((item: Currency) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count: totalLength,
      page_size,
      currencies: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  getCurrencies: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchCurrencyResponse>(url, {
        setLoading: CurrencyStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        CurrencyStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  setCurrency: (item: Currency) => {
    set({
      currencyData: {
        ...item,
        id: Number(item.id),
        isActive: Boolean(item.isActive),
        isChecked: Boolean(item.isChecked),
        address: item.address,
        name: item.name,
        symbol: item.symbol,
        picture: item.picture,
      },
    });
  },

  getCurrency: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Currency>(url, {
        setLoading: CurrencyStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        CurrencyStore.getState().setCurrency(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      currencies: state.currencies.map((item: Currency) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchCurrencyResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Currency) => ({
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
    selectedItems: Currency[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getCurrencies = get().getCurrencies;
      getCurrencies(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await apiRequest<FetchCurrencyResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: CurrencyStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      CurrencyStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchCurrencyResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: CurrencyStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      CurrencyStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchCurrencyResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: CurrencyStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      CurrencyStore.getState().setProcessedResults(data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.currencies[index]?.isActive;
      const updatedResults = state.currencies.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        currencies: updatedResults,
      };
    });
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.currencies.map((tertiary, idx) =>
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
        state.currencies.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.currencies.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedItems = isAllChecked ? updatedResults : [];

      return {
        currencies: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },
}));

export default CurrencyStore;
