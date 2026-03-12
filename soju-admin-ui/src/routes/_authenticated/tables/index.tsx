import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { Tables } from '@/features/tables'
import {tableStatusSchema} from '@/features/tables/data/schema.ts';

const invoicesSearchSchema = z.object({
  page: z.number().optional().catch(1),
  pageSize: z.number().optional().catch(10),
  // Facet filters
  status: z
    .array(
      tableStatusSchema
    )
    .optional()
    .catch([]),
  // Per-column text filter (example for table name)
  name: z.string().optional().catch(''),
})

export const Route = createFileRoute('/_authenticated/tables/')({
  validateSearch: invoicesSearchSchema,
  component: Tables,
})
