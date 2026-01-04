import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Referral } from "@/src/interface/user/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems, deleteItem } from "@/lib/api";

interface FetchReferralResponse {
  count: number;
  message: string;
  page_size: number;
  results: Referral[];
}

interface ReferralState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  referrals: Referral[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedReferrals: Referral[];
  searchResult: Referral[];
  isAllChecked: boolean;
  formData: Referral;
  setForm: (key: keyof Referral, value: Referral[keyof Referral]) => void;
  resetForm: () => void;
  getReferrals: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchReferralResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedReferrals: Referral[],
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
  toggleReferral: (index: number) => void;
  toggleActive: (index: number) => void;
  toggleAllSelected: () => void;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const ReferralStore = create<ReferralState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  referrals: [],
  loading: false,
  error: null,
  selectedReferrals: [],
  searchResult: [],
  isAllChecked: false,
  formData: {
    id: 0,
    username: "",
    referralUsername: "",
    amount: 0,
    commission: 0,
    time: 0,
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
        username: "",
        referralUsername: "",
        amount: 0,
        commission: 0,
        time: 0,
      },
    }),

  setProcessedResults: ({
    count,
    page_size,
    results,
  }: FetchReferralResponse) => {
    const updatedResults = results.map((item: Referral) => ({
      ...item,
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count,
      page_size,
      referrals: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  getReferrals: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchReferralResponse>(url, {
        setLoading: ReferralStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        ReferralStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      referrals: state.referrals.map((item: Referral) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchReferralResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Referral) => ({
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
    selectedReferrals: Referral[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedReferrals, setMessage);
    if (response) {
      const getReferrals = get().getReferrals;
      getReferrals(refreshUrl, setMessage);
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
    const response = await apiRequest<FetchReferralResponse>(url, {
      method: "PATCH",
      body: updatedItem,
      setMessage,
      setLoading: ReferralStore.getState().setLoading,
    });
    if (response?.status !== 404 && response?.data) {
      ReferralStore.getState().setProcessedResults(response.data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.referrals[index]?.isActive;
      const updatedResults = state.referrals.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        referrals: updatedResults,
      };
    });
  },

  toggleReferral: (index: number) => {
    set((state) => {
      const updatedResults = state.referrals.map((tertiary, idx) =>
        idx === index
          ? { ...tertiary, isChecked: !tertiary.isChecked }
          : tertiary
      );

      const isAllChecked = updatedResults.every(
        (tertiary) => tertiary.isChecked
      );
      const updatedSelectedReferrals = updatedResults.filter(
        (tertiary) => tertiary.isChecked
      );

      return {
        referrals: updatedResults,
        selectedReferrals: updatedSelectedReferrals,
        isAllChecked: isAllChecked,
      };
    });
  },

  toggleAllSelected: () => {
    set((state) => {
      const isAllChecked =
        state.referrals.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.referrals.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedReferrals = isAllChecked ? updatedResults : [];

      return {
        results: updatedResults,
        selectedReferrals: updatedSelectedReferrals,
        isAllChecked,
      };
    });
  },
}));

export default ReferralStore;
