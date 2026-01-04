import { create } from "zustand";
import apiRequest from "@/lib/axios";
import _debounce from "lodash/debounce";
import { Notification } from "@/src/interface/team/interface";
import axios, { AxiosError } from "axios";
import { massDeleteItems } from "@/lib/api";

interface FetchResponse {
  message: string;
  count: number;
  totalLength: number;
  page_size: number;
  results: Notification[];
}

interface FetchUserResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Notification[];
}

interface NotificationsState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  results: Notification[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Notification[];
  searchResult: Notification[];
  searchedResults: Notification[];
  isAllChecked: boolean;
  formData: Notification;
  setForm: (
    key: keyof Notification,
    value: Notification[keyof Notification]
  ) => void;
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
    selectedItems: Notification[],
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

const NotificationStore = create<NotificationsState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  results: [],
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
    title: "",
    name: "",
    time: null,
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
        title: "",
        name: "",
        time: null,
      },
    }),

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  // setProcessedResults: ({ count, page_size, results }: FetchResponse) => {
  //   if (results) {
  //     const updatedResults = results.map((item: Notification) => ({
  //       ...item,
  //       isChecked: false,
  //       isActive: false,
  //     }));

  //     set({
  //       loading: false,
  //       count,
  //       page_size,
  //       results: updatedResults,
  //     });
  //   }
  // },

  setProcessedResults: ({ totalLength, page_size, results }: FetchResponse) => {
    const updatedResults = results.map((item: Notification) => ({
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

  getItems: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchResponse>(url, {
        setLoading: NotificationStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        NotificationStore.getState().setProcessedResults(data);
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

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: Notification) => ({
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
        const updatedResults = results.map((item: Notification) => ({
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
    selectedItems: Notification[],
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
    const response = await apiRequest<FetchUserResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: NotificationStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      NotificationStore.getState().setProcessedResults(data);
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
      setLoading: NotificationStore.getState().setLoading,
    });
    if (response?.status !== 404 && response?.data) {
      set({ loading: false, error: null });
      NotificationStore.getState().setProcessedResults(response.data);
    } else {
      set({ loading: false, error: null });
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
      setLoading: NotificationStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      NotificationStore.getState().setProcessedResults(response.data);
      NotificationStore.getState().selectedItems = [];
      NotificationStore.getState().isAllChecked = false;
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
      const updatedResults = state.results.map((place) => ({
        ...place,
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

export default NotificationStore;
