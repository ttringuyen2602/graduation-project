import { type TableStatus } from './schema'

export const tableStatusStyles = new Map<TableStatus, string>([
  [
    'AVAILABLE',
    'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200',
  ],
  [
    'SERVED',
    'bg-amber-100/40 text-amber-700 dark:text-amber-300 border-amber-300/60',
  ],
  [
    'UNAVAILABLE',
    'bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10',
  ],
])
