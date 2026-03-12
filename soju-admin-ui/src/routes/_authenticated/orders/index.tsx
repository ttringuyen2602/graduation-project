import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { Orders } from '@/features/orders'
import { orderStatuses } from '@/features/orders/data/data'

const ordersSearchSchema = z.object({
  page: z.number().optional().catch(1),
  pageSize: z.number().optional().catch(10),
  // Facet filters
  status: z
    .array(
      z.enum(
        orderStatuses.map(
          (r) => r.value as (typeof orderStatuses)[number]['value']
        )
      )
    )
    .optional()
    .catch([]),
  // Per-column text filter (example for username)
  tableCode: z.string().optional().catch(''),
})

export const Route = createFileRoute('/_authenticated/orders/')({
  validateSearch: ordersSearchSchema,
  component: Orders,
})
