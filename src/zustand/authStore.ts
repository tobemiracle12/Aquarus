// import { create } from "zustand";
// import { User } from "@/src/interface/team/interface";

// interface AuthState {
//   user: User | null;
//   token: string | null;
//   login: (userData: User, token: string) => void;
//   setUser: (userData: User) => void;
//   logout: () => void;
//   loadUserFromStorage: () => void;
// }

// export const useAuthStore = create<AuthState>((set) => ({
//   user: null,
//   token: null,

//   login: (userData, token) => {
//     localStorage.setItem("user", JSON.stringify(userData));
//     localStorage.setItem("token", token);
//     document.cookie = `user=${JSON.stringify(userData)}; path=/;`;
//     document.cookie = `token=${token}; path=/;`;

//     set({ user: userData, token });
//   },

//   setUser: (userData) => {
//     localStorage.setItem("user", JSON.stringify(userData));
//     document.cookie = `user=${JSON.stringify(userData)}; path=/;`;

//     set({ user: userData });
//   },

//   logout: () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("token");
//     document.cookie = "user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
//     document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";

//     set({ user: null, token: null });
//   },

//   loadUserFromStorage: () => {
//     const user = localStorage.getItem("user");
//     const token = localStorage.getItem("token");
//     if (user && token) {
//       set({ user: JSON.parse(user), token: token });
//     }
//   },

//   isAuthenticated: () => {
//     return (
//       useAuthStore.getState().user !== null &&
//       useAuthStore.getState().token !== null
//     );
//   },
// }));
// src/zustand/authStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User } from '@/src/interface/team/interface'

interface AuthState {
  user: User | null
  token: string | null
  login: (userData: User, token: string) => void
  setUser: (userData: User) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,

      login: (userData, token) => {
        document.cookie = `user=${JSON.stringify(userData)}; path=/;`
        document.cookie = `token=${token}; path=/;`
        set({ user: userData, token })
      },

      setUser: (userData) => {
        document.cookie = `user=${JSON.stringify(userData)}; path=/;`
        set({ user: userData })
      },

      logout: () => {
        document.cookie =
          'user=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;'
        document.cookie =
          'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;'
        set({ user: null, token: null })
      },
    }),
    {
      name: 'auth-storage', // key in localStorage
      partialize: (state) => ({ user: state.user, token: state.token }), // only persist what we need
    }
  )
)
