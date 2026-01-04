import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Account } from "@/src/interface/user/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems, deleteItem } from "@/lib/api";

interface FetchAccountResponse {
  count: number;
  message: string;
  page_size: number;
  results: Account[];
}

interface AccountState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  accounts: Account[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedAccounts: Account[];
  searchResult: Account[];
  isAllChecked: boolean;
  formData: Account;
  setForm: (key: keyof Account, value: Account[keyof Account]) => void;
  resetForm: () => void;
  getAccounts: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchAccountResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedAccounts: Account[],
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
  toggleAccount: (index: number) => void;
  toggleActive: (index: number) => void;
  toggleAllSelected: () => void;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const AccountStore = create<AccountState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  accounts: [],
  loading: false,
  error: null,
  selectedAccounts: [],
  searchResult: [],
  isAllChecked: false,
  formData: {
    _id: "",
    username: "",
    displayName: "",
    description: "",
    media: "",
    picture: "",
    followers: 0,
    posts: 0,
    following: 0,
    verification: 0,
    replies: 0,
    isVerified: false,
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
        username: "",
        displayName: "",
        description: "",
        media: "",
        picture: "",
        followers: 0,
        posts: 0,
        following: 0,
        verification: 0,
        replies: 0,
        isVerified: false,
      },
    }),

  setProcessedResults: ({
    count,
    page_size,
    results,
  }: FetchAccountResponse) => {
    const updatedResults = results.map((item: Account) => ({
      ...item,
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count,
      page_size,
      accounts: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  getAccounts: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchAccountResponse>(url, {
        setLoading: AccountStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        AccountStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      accounts: state.accounts.map((item: Account) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchAccountResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Account) => ({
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
    selectedAccounts: Account[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedAccounts, setMessage);
    if (response) {
      const getAccounts = get().getAccounts;
      getAccounts(refreshUrl, setMessage);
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
    const response = await apiRequest<FetchAccountResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: AccountStore.getState().setLoading,
    });
    if (response?.status !== 404 && response?.data) {
      AccountStore.getState().setProcessedResults(response.data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.accounts[index]?.isActive;
      const updatedResults = state.accounts.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        accounts: updatedResults,
      };
    });
  },

  toggleAccount: (index: number) => {
    set((state) => {
      const updatedResults = state.accounts.map((tertiary, idx) =>
        idx === index
          ? { ...tertiary, isChecked: !tertiary.isChecked }
          : tertiary
      );

      const isAllChecked = updatedResults.every(
        (tertiary) => tertiary.isChecked
      );
      const updatedSelectedAccounts = updatedResults.filter(
        (tertiary) => tertiary.isChecked
      );

      return {
        accounts: updatedResults,
        selectedAccounts: updatedSelectedAccounts,
        isAllChecked: isAllChecked,
      };
    });
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.accounts.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.accounts.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedAccounts = isAllChecked ? updatedResults : [];

      return {
        results: updatedResults,
        selectedAccounts: updatedSelectedAccounts,
        isAllChecked,
      };
    });
  },
}));

export default AccountStore;
