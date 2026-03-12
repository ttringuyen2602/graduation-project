import { Shield, UserCheck, Users, CreditCard } from 'lucide-react'
import { type MenuAvailable } from './schema'

export const callTypes = new Map<MenuAvailable, string>([
  [true, 'bg-green-200/40 text-green-900 dark:text-green-100 border-green-300'],
  [
    false,
    'bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10',
  ],
])

export const roles = [
  {
    label: 'Superadmin',
    value: 'superadmin',
    icon: Shield,
  },
  {
    label: 'Admin',
    value: 'admin',
    icon: UserCheck,
  },
  {
    label: 'Manager',
    value: 'manager',
    icon: Users,
  },
  {
    label: 'Cashier',
    value: 'cashier',
    icon: CreditCard,
  },
] as const
