import { create } from 'zustand'

export interface Notification {
  id: string
  type: string
  title: string
  description: string
  isRead?: boolean
  isSeen?: boolean
  payload?: any
  createdAt: string
}

interface NotificationState {
  notifications: Notification[]
  add: (n: Notification) => void
  markRead: (id: string) => void
  markAllRead: () => void
  markAllSeen: () => void
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: [],
  isAllSeen: false,
  add: (n) =>
    set((state) => {
      n.isSeen = false
      n.isRead = false
      return { notifications: [n, ...state.notifications] }
    }),
  markRead: id =>
    set(state => ({
      notifications: state.notifications.map(n =>
        n.id === id ? { ...n, isRead: true } : n
      ),
    })),
  markAllRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
    })),
  markAllSeen: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, isSeen: true })),
    })),
}))
