import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Affiliate } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchAffiliateResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Affiliate[];
}

interface AffiliateState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  affiliates: Affiliate[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Affiliate[];
  searchResult: Affiliate[];
  isAllChecked: boolean;
  affiliateForm: Affiliate;
  setForm: (key: keyof Affiliate, value: Affiliate[keyof Affiliate]) => void;
  resetForm: () => void;
  getAffiliates: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getAffiliate: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchAffiliateResponse) => void;
  setLoading?: (loading: boolean) => void;
  setAffiliate: (item: Affiliate) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Affiliate[],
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

const AffiliateStore = create<AffiliateState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  affiliates: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  affiliateForm: {
    id: 0,
    name: "",
    picture: "",
    description: "",
    social: "",
    link: "",
    min: 0,
    reward: 0,
  },

  setForm: (key, value) =>
    set((state) => ({
      affiliateForm: {
        ...state.affiliateForm,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      affiliateForm: {
        id: 0,
        name: "",
        picture: "",
        description: "",
        social: "",
        link: "",
        min: 0,
        reward: 0,
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchAffiliateResponse) => {
    const updatedResults = results.map((item: Affiliate) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count: totalLength,
      page_size,
      affiliates: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  setAffiliate: (item: Affiliate) => {
    set({
      affiliateForm: {
        ...item,
      },
    });
  },

  getAffiliates: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchAffiliateResponse>(url, {
        setLoading: AffiliateStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        AffiliateStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  getAffiliate: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Affiliate>(url, {
        setLoading: AffiliateStore.getState().setLoading,
      });

      const data = response?.data;
      if (data) {
        AffiliateStore.getState().setAffiliate(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      affiliates: state.affiliates.map((item: Affiliate) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchAffiliateResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Affiliate) => ({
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
    selectedItems: Affiliate[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getAffiliates = get().getAffiliates;
      getAffiliates(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await apiRequest<FetchAffiliateResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: AffiliateStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      AffiliateStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchAffiliateResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: AffiliateStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      AffiliateStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchAffiliateResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: AffiliateStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      AffiliateStore.getState().setProcessedResults(data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.affiliates[index]?.isActive;
      const updatedResults = state.affiliates.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        affiliates: updatedResults,
      };
    });
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.affiliates.map((tertiary, idx) =>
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
        state.affiliates.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.affiliates.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedItems = isAllChecked ? updatedResults : [];

      return {
        affiliates: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },
}));

export default AffiliateStore;
