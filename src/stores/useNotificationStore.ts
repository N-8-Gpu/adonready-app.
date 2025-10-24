"use client";

import { create } from "zustand";

type Level = "info" | "success" | "warning" | "error";

export interface Notification {
  id: string;
  title: string;
  message: string;
  level: Level;
  createdAt: number;
}

interface NotificationState {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, "createdAt">) => void;
  dismissNotification: (id: string) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  addNotification: (notification) => {
    set((state) => ({
      notifications: [
        ...state.notifications,
        { ...notification, createdAt: Date.now() }
      ]
    }));
  },
  dismissNotification: (id) => {
    set((state) => ({ notifications: state.notifications.filter((item) => item.id !== id) }));
  }
}));
