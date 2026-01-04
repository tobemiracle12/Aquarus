import { create } from "zustand";
import { Message, Alert, NavStateType } from "@/src/interface/team/interface";

export const MessageStore = create<Message>((set) => ({
  message: null,
  isSuccess: null,
  setMessage: (newMessage, isSuccess) => {
    set(() => ({
      message: newMessage,
      isSuccess,
    }));

    setTimeout(() => {
      set(() => ({
        message: null,
        isSuccess: null,
      }));
    }, 10000);
  },

  clearMessage: () =>
    set(() => ({
      message: null,
      isSuccess: null,
    })),
}));

export const AlartStore = create<Alert>((set) => ({
  title: "",
  text: "",
  display: false,
  cancel: () => {
    set(() => ({
      display: false,
    }));
  },
  continue: () => set(() => ({})),
}));

export const NavStore = create<NavStateType>((set) => ({
  pat: "",
  vNav: false,
  fNav: false,
  asideNav: false,
  toggleVNav: () => {
    set((state) => ({
      vNav: !state.vNav,
      asideNav: false,
    }));
  },
  toggleFNav: () => {
    set((state) => ({
      fNav: !state.fNav,
      asideNav: false,
    }));
  },
  toggleAsideVNav: () => {
    set((state) => ({
      asideNav: !state.asideNav,
      vNav: false,
    }));
  },
  clearNav: () => {
    set(() => ({
      vNav: false,
    }));
  },
  clearFNav: () => {
    set(() => ({
      fNav: false,
    }));
  },
  setPat: (text: string) => {
    set(() => ({
      pat: text,
    }));
  },
}));

interface Success {
  isSuccess: boolean;
}

export const Successful = create<Success>((set) => ({
  isSuccess: false,
  setSuccess: () => {
    set(() => ({
      isSuccess: true,
    }));
  },
}));
