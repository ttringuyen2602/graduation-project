import { InvoiceStatus } from './schema'

export const invoiceStatusStyles = new Map<InvoiceStatus, string>([
  ['unpaid', 'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200'],
  [
    'cash',
    'bg-amber-100/40 text-amber-700 dark:text-amber-300 border-amber-300/60',
  ],
  [
    'momo',
    'bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10',
  ],
  ['bank_transfer', 'bg-neutral-300/40 border-neutral-300'],
])

export const invoiceStatuses = [
  {
    label: 'Unpaid',
    value: 'UNPAID',
  },
  {
    label: 'Cash',
    value: 'CASH',
  },
  {
    label: 'Momo',
    value: 'MOMO',
  },
  {
    label: 'Bank_transfer',
    value: 'BANK_TRANSFER',
  },
] as const
