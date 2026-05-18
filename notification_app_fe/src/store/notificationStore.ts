import { create } from "zustand";

interface Store {
  readNotifications: string[];

  markAsRead: (id: string) => void;
}

export const useNotificationStore =
  create<Store>((set) => ({
    readNotifications: [],

    markAsRead: (id) =>
      set((state) => ({
        readNotifications: [
          ...state.readNotifications,
          id,
        ],
      })),
  }));