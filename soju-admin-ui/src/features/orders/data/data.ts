export const orderStatusStyles = new Map<string, string>([
  [
    'completed',
    'bg-teal-100/30 text-teal-900 dark:text-teal-200 border-teal-200',
  ],
  [
    'confirm',
    'bg-amber-100/40 text-amber-700 dark:text-amber-300 border-amber-300/60',
  ],
  [
    'cancelled',
    'bg-destructive/10 dark:bg-destructive/50 text-destructive dark:text-primary border-destructive/10',
  ],
  ['refunded', 'bg-neutral-300/40 border-neutral-300'],
])

export const orderStatuses = [
  {
    label: 'Completed',
    value: 'completed',
  },
  {
    label: 'Confirm',
    value: 'confirm',
  },
  {
    label: 'Cancelled',
    value: 'cancelled',
  },
] as const
