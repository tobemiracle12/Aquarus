import { create } from "zustand";
import apiRequest from "@/lib/axios";
import _debounce from "lodash/debounce";
import { Email } from "@/src/interface/team/interface";
import axios, { AxiosError } from "axios";
import { massDeleteItems, deleteItem } from "@/lib/api";
import { apiMainError } from "@/lib/apiError";

interface FetchEmailResponse {
  message: string;
  count: number;
  page_size: number;
  results: Email[];
}

interface EmailsState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  emailResults: Email[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Email[];
  searchResult: Email[];
  searchedResults: Email[];
  isAllChecked: boolean;
  formData: Email;
  setForm: (key: keyof Email, value: Email[keyof Email]) => void;
  resetForm: () => void;
  getEmailItems: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getEmail: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchEmailResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Email[],
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  deleteItem: (
    url: string,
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
  toggleChecked: (index: number) => void;
  toggleActive: (index: number) => void;
  toggleAllSelected: () => void;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const EmailStore = create<EmailsState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  emailResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  searchedResults: [],
  isAllChecked: false,
  formData: {
    id: 0,
    content: "",
    greetings: "",
    note: "",
    title: "",
    name: "",
    picture: null,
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
        content: "",
        greetings: "",
        note: "",
        title: "",
        name: "",
        picture: null,
      },
    }),

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  setProcessedResults: ({ count, page_size, results }: FetchEmailResponse) => {
    if (results) {
      const updatedResults = results.map((item: Email) => ({
        ...item,
        isChecked: false,
        isActive: false,
      }));

      set({
        loading: false,
        count,
        page_size,
        emailResults: updatedResults,
      });
    }
  },

  getEmailItems: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchEmailResponse>(url, {
        setLoading: EmailStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        EmailStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        setMessage(error.response.data.message, false);
      } else {
        console.error("Failed to fetch staff:", error);
        setMessage("An unexpected error occurred.", false);
      }
    }
  },

  getEmail: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchEmailResponse>(url, {
        setLoading: EmailStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        set({
          formData: { ...EmailStore.getState().formData, ...data },
          loading: false,
        });
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      emailResults: state.emailResults.map((item: Email) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchEmailResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Email) => ({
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
    selectedItems: Email[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getEmailItems = get().getEmailItems;
      getEmailItems(refreshUrl, setMessage);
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
    const response = await apiRequest<FetchEmailResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: EmailStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      EmailStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchEmailResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: EmailStore.getState().setLoading,
    });
    if (response?.status !== 404 && response?.data) {
      set({ loading: false, error: null });
      EmailStore.getState().setProcessedResults(response.data);
    } else {
      set({ loading: false, error: null });
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.emailResults[index]?.isActive;
      const updatedResults = state.emailResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        emailResults: updatedResults,
      };
    });
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.emailResults.map((tertiary, idx) =>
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
        emailResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.emailResults.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.emailResults.map((place) => ({
        ...place,
        isChecked: isAllChecked,
      }));

      const updatedSelectedItems = isAllChecked ? updatedResults : [];

      return {
        emailResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },
}));

export default EmailStore;
