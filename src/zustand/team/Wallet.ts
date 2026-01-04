import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Wallet } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems, deleteItem } from "@/lib/api";

interface FetchWalletResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Wallet[];
}

interface WalletState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  walletResults: Wallet[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Wallet[];
  searchResult: Wallet[];
  isAllChecked: boolean;
  walletData: Wallet;
  setForm: (key: keyof Wallet, value: Wallet[keyof Wallet]) => void;
  resetForm: () => void;
  getWallets: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getAWallet: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchWalletResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Wallet[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  deleteItem: (
    url: string,
    setMessage: (message: string, isError: boolean) => void,
    refreshUrl?: string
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
  updateWalletAddress: (index: number, walletAddress: string) => void; // New action
  toggleChecked: (index: number) => void;
  setWallet: (item: Wallet) => void;
  toggleActive: (index: number) => void;
  toggleAllSelected: () => void;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const WalletStore = create<WalletState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  walletResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  walletData: {
    id: 0,
    currencyId: 0,
    balance: 0,
    username: "",
    symbol: "",
    walletAddress: "",
    walletName: "",
    picture: "",
    totalDeposit: 0,
    totalWithdrawal: 0,
    activeDeposit: 0,
    pendingWithdrawal: 0,
    dateCreated: null,
  },
  setForm: (key, value) =>
    set((state) => ({
      walletData: {
        ...state.walletData,
        [key]: value,
      },
    })),
  resetForm: () =>
    set({
      walletData: {
        id: 0,
        currencyId: 0,
        balance: 0,
        username: "",
        symbol: "",
        walletAddress: "",
        walletName: "",
        picture: "",
        totalDeposit: 0,
        totalWithdrawal: 0,
        activeDeposit: 0,
        pendingWithdrawal: 0,
        dateCreated: null,
      },
    }),

  updateWalletAddress: (index: number, walletAddress: string) => {
    set((state) => {
      const newWalletResults = [...state.walletResults];
      newWalletResults[index].walletAddress = walletAddress;
      return { walletResults: newWalletResults };
    });
  },

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchWalletResponse) => {
    const updatedResults = results.map((item: Wallet) => ({
      ...item,
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count: totalLength,
      page_size,
      walletResults: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  getWallets: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchWalletResponse>(url, {
        setLoading: WalletStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        WalletStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  setWallet: (item: Wallet) => {
    set({
      walletData: {
        ...item,
        id: Number(item.id),
        isActive: Boolean(item.isActive),
        isChecked: Boolean(item.isChecked),
        picture: item.picture,
        symbol: item.symbol,
        walletName: item.walletName,
        balance: Number(item.balance),
        currencyId: Number(item.currencyId),
      },
    });
  },

  getAWallet: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Wallet>(url, {
        setLoading: WalletStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        WalletStore.getState().setWallet(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      walletResults: state.walletResults.map((item: Wallet) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchWalletResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Wallet) => ({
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
    selectedItems: Wallet[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getWallets = get().getWallets;
      getWallets(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await deleteItem(url, setMessage);
    if (response) {
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchWalletResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: WalletStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      WalletStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchWalletResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: WalletStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      WalletStore.getState().setProcessedResults(data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.walletResults[index]?.isActive;
      const updatedResults = state.walletResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));

      return {
        walletResults: updatedResults,
      };
    });
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.walletResults[index]?.isChecked;
      const updatedResults = state.walletResults.map((tertiary, idx) => ({
        ...tertiary,
        isChecked: idx === index ? !isCurrentlyActive : false,
      }));

      return {
        walletResults: updatedResults,
      };
    });
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.walletResults.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.walletResults.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedItems = isAllChecked ? updatedResults : [];

      return {
        walletResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },
}));

export default WalletStore;
