import { create } from "zustand";
import _debounce from "lodash/debounce";
import { Blog } from "@/src/interface/team/interface";
import { AxiosError } from "axios";
import apiRequest from "@/lib/axios";
import { apiMainError } from "@/lib/apiError";
import { massDeleteItems } from "@/lib/api";

interface FetchBlogResponse {
  count: number;
  totalLength: number;
  message: string;
  page_size: number;
  results: Blog[];
}

interface BlogState {
  links: { next: string | null; previous: string | null } | null;
  count: number;
  page_size: number;
  blogResults: Blog[];
  loading: boolean;
  error: string | null;
  successs?: string | null;
  selectedItems: Blog[];
  searchResult: Blog[];
  isAllChecked: boolean;
  blog: Blog;
  setForm: (key: keyof Blog, value: Blog[keyof Blog]) => void;
  resetForm: () => void;
  getBlogs: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  getBlog: (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => Promise<void>;
  setProcessedResults: (data: FetchBlogResponse) => void;
  setLoading?: (loading: boolean) => void;
  massDelete: (
    url: string,
    refreshUrl: string,
    selectedItems: Blog[],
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

const BlogStore = create<BlogState>((set, get) => ({
  links: null,
  count: 0,
  page_size: 0,
  blogResults: [],
  loading: false,
  error: null,
  selectedItems: [],
  searchResult: [],
  isAllChecked: false,
  blog: {
    id: 0,
    banner: "",
    banner1: "",
    banner2: "",
    banner3: "",
    category: "",
    employment: "",
    title: "",
    subtitle: "",
    content: "",
    writer: "",
    postType: "",
    time: 0,
    comin: "",
  },

  setForm: (key, value) =>
    set((state) => ({
      blog: {
        ...state.blog,
        [key]: value,
      },
    })),

  resetForm: () =>
    set({
      blog: {
        id: 0,
        banner: "",
        banner1: "",
        banner2: "",
        banner3: "",
        category: "",
        employment: "",

        title: "",
        subtitle: "",
        content: "",
        writer: "",
        postType: "",
        time: 0,
        comin: "",
      },
    }),

  setProcessedResults: ({
    totalLength,
    page_size,
    results,
  }: FetchBlogResponse) => {
    const updatedResults = results.map((item: Blog) => ({
      ...item,
      id: Number(item.id),
      isChecked: false,
      isActive: false,
    }));

    set({
      loading: false,
      count: totalLength,
      page_size,
      blogResults: updatedResults,
    });
  },

  setLoading: (loadState: boolean) => {
    set({ loading: loadState });
  },

  getBlogs: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<FetchBlogResponse>(url, {
        setLoading: BlogStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        BlogStore.getState().setProcessedResults(data);
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  getBlog: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    try {
      const response = await apiRequest<Blog>(url, {
        setLoading: BlogStore.getState().setLoading,
      });
      const data = response?.data;
      if (data) {
        set({
          blog: { ...BlogStore.getState().blog, ...data },
          loading: false,
        });
      }
    } catch (error: unknown) {
      apiMainError(error, setMessage);
    }
  },

  reshuffleResults: async () => {
    set((state) => ({
      blogResults: state.blogResults.map((item: Blog) => ({
        ...item,
        isChecked: false,
        isActive: false,
      })),
    }));
  },

  searchItem: _debounce(async (url: string) => {
    try {
      const response = await apiRequest<FetchBlogResponse>(url);
      if (response) {
        const { results } = response?.data;
        const updatedResults = results.map((item: Blog) => ({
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
    selectedItems: Blog[],
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await massDeleteItems(url, selectedItems, setMessage);
    if (response) {
      const getBlogs = get().getBlogs;
      getBlogs(refreshUrl, setMessage);
    }
  },

  deleteItem: async (
    url: string,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({
      loading: true,
    });
    const response = await apiRequest<FetchBlogResponse>(url, {
      method: "DELETE",
      setMessage,
      setLoading: BlogStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      BlogStore.getState().setProcessedResults(data);
    }
  },

  updateItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchBlogResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: BlogStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      BlogStore.getState().setProcessedResults(data);
    }
  },

  postItem: async (
    url: string,
    updatedItem: FormData | Record<string, unknown>,
    setMessage: (message: string, isError: boolean) => void
  ) => {
    set({ loading: true, error: null });
    const response = await apiRequest<FetchBlogResponse>(url, {
      method: "POST",
      body: updatedItem,
      setMessage,
      setLoading: BlogStore.getState().setLoading,
    });
    const data = response?.data;
    if (data) {
      BlogStore.getState().setProcessedResults(data);
    }
  },

  toggleActive: (index: number) => {
    set((state) => {
      const isCurrentlyActive = state.blogResults[index]?.isActive;
      const updatedResults = state.blogResults.map((tertiary, idx) => ({
        ...tertiary,
        isActive: idx === index ? !isCurrentlyActive : false,
      }));
      return {
        blogResults: updatedResults,
      };
    });
  },

  toggleChecked: (index: number) => {
    set((state) => {
      const updatedResults = state.blogResults.map((tertiary, idx) =>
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
        state.blogResults.length === 0 ? false : !state.isAllChecked;
      const updatedResults = state.blogResults.map((item) => ({
        ...item,
        isChecked: isAllChecked,
      }));

      const updatedSelectedItems = isAllChecked ? updatedResults : [];

      return {
        blogResults: updatedResults,
        selectedItems: updatedSelectedItems,
        isAllChecked,
      };
    });
  },
}));

export default BlogStore;
