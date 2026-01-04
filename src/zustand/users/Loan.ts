import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Loan } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchLoanResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Loan[];
}

interface LoanState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  results: Loan[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Loan[];
  searchLoan: Loan[];
  isAllChecked: boolean;
  formData: Loan;
  setForm: (key: keyof Loan, value: Loan[keyof Loan]) => void;
  resetForm: () => void;
  getLoans: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getALoan: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedLoans: (data: FetchLoanResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Loan[],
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
  toggleChecked: (index: number) => void;
  toggleActive: (index: number) => void;
  toggleAllSelected: () => void;
  reshuffleResults: () => void;
  searchItem: (url: string) => void;
}

const LoanStore = create<LoanState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  results: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchLoan: [],
  isAllChecked: false,
  formData: {
    id: 0,
    username: "",
    userId: "",
    email: "",
    firstName: "",
    phone: "",
    middleName: "",
    picture: "",
    lastName: "",
    purpose: "",
    amount: 0,
    address: "",
    gender: "",
    marritalStatus: "",
    city: "",
    country: "",
    countryFlag: "",
    nextKin: "",
    nextKinPhone: "",
    nextKinEmail: "",
    IDCard: "",
    passport: "",
    status: "",
    time: 0,
    dob: 0,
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
        userId: "",
        email: "",
        firstName: "",
        phone: "",
        middleName: "",
        picture: "",
        lastName: "",
        gender: "",
        marritalStatus: "",
        purpose: "",
        amount: 0,
        address: "",
        city: "",
        country: "",
        countryFlag: "",
        nextKin: "",
        nextKinPhone: "",
        nextKinEmail: "",
        IDCard: "",
        passport: "",
        status: "",
        time: 0,
        dob: 0,
      },
    }),

  setProcessedLoans: ({
    totalLength,
    page_size,
    results,
  }: FetchLoanResponse) => {
    const updatedResults = results.map((item: Loan) => ({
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

  getLoans: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchLoanResponse>(url, {
        setLoading: LoanStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        LoanStore.getState().setProcessedLoans(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  getALoan: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    console.log(url);

    try {
      const response = await apiRequest<FetchLoanResponse>(url, {
        setLoading: LoanStore.getState().setLoading,
      });
      const data = response?.data;
      console.log(response);
      if (data) {
        set({
          formData: { ...LoanStore.getState().formData, ...data },
          loading: false,
        });
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      results: state.results.map((item: Loan) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchLoanResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Loan) => ({
          ...item,
          isChecked: false,
          isActive: false,
        }));
        set({ searchLoan: updatedResults });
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
    selectedItems: Loan[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getLoans = get().getLoans;
      getLoans(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await apiRequest<FetchLoanResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: LoanStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      LoanStore.getState().setProcessedLoans(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchLoanResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: LoanStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      LoanStore.getState().setProcessedLoans(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchLoanResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: LoanStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      LoanStore.getState().setProcessedLoans(data);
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

export default LoanStore;
