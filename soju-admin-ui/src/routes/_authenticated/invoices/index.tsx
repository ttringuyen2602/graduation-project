import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { Invoices } from '@/features/invoices'
import { invoiceStatuses } from '@/features/invoices/data/data'

const ordersSearchSchema = z.object({
  page: z.number().optional().catch(1),
  pageSize: z.number().optional().catch(10),
  // Facet filters
  status: z
    .array(
      z.enum(
        invoiceStatuses.map(
          (r) => r.value as (typeof invoiceStatuses)[number]['value']
        )
      )
    )
    .optional()
    .catch([]),
  // Per-column text filter (example for username)
  orderId: z.string().optional().catch(''),
})

export const Route = createFileRoute('/_authenticated/invoices/')({
  validateSearch: ordersSearchSchema,
  component: Invoices,
})
