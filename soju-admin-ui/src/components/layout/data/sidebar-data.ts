import {
  AudioWaveform,
  Bell,
  ChartBarStacked,
  Command,
  GalleryVerticalEnd,
  HelpCircle,
  LayoutDashboard,
  ListTodo,
  MessagesSquare,
  Monitor,
  Palette,
  ReceiptText,
  Settings,
  ShoppingCart,
  Soup,
  UserCog,
  Users,
  Utensils,
  Wrench,
} from 'lucide-react'
import { useProfile } from '@/features/settings/profile/profile-hooks'
import { type SidebarData } from '../types'

export function getSidebarData(): SidebarData {
  const { data: currentUser } = useProfile()

  const generalItems = [
    {
      title: 'Dashboard',
      url: '/',
      icon: LayoutDashboard,
    },
    currentUser?.roleName === import.meta.env.VITE_POWER_ROLE
      ? {
          title: 'Users',
          url: '/users',
          icon: Users,
        }
      : null,
    {
      title: 'Tasks',
      url: '/tasks',
      icon: ListTodo,
    },
    {
      title: 'Chats',
      url: '/chats',
      badge: '3',
      icon: MessagesSquare,
    },
  ].filter(Boolean) as any

  return {
    teams: [
      {
        name: 'FoodHell Admin',
        logo: Command,
        plan: 'SuperAdmin',
      },
      {
        name: 'Acme Inc',
        logo: GalleryVerticalEnd,
        plan: 'Enterprise',
      },
      {
        name: 'Acme Corp.',
        logo: AudioWaveform,
        plan: 'Startup',
      },
    ],
    navGroups: [
      {
        title: 'General',
        items: generalItems,
      },
      {
        title: 'Eatery',
        items: [
          {
            title: 'Categories',
            url: '/categories',
            icon: ChartBarStacked,
          },
          {
            title: 'Menus',
            url: '/menus',
            icon: Soup,
          },

          {
            title: 'Tables',
            url: '/tables',
            icon: Utensils,
          },
          {
            title: 'Orders',
            url: '/orders',
            icon: ShoppingCart,
          },
          {
            title: 'Invoices',
            url: '/invoices',
            icon: ReceiptText,
          },
        ],
      },
      {
        title: 'Other',
        items: [
          {
            title: 'Settings',
            icon: Settings,
            items: [
              {
                title: 'Profile',
                url: '/settings',
                icon: UserCog,
              },
              {
                title: 'Account',
                url: '/settings/account',
                icon: Wrench,
              },
              {
                title: 'Appearance',
                url: '/settings/appearance',
                icon: Palette,
              },
              {
                title: 'Notifications',
                url: '/settings/notifications',
                icon: Bell,
              },
              {
                title: 'Display',
                url: '/settings/display',
                icon: Monitor,
              },
            ],
          },
          {
            title: 'Help Center',
            url: '/help-center',
            icon: HelpCircle,
          },
        ],
      },
    ],
  }
}
