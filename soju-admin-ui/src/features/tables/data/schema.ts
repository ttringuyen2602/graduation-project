import { z } from 'zod'

export const tableStatusSchema = z.union([
  z.literal('AVAILABLE'),
  z.literal('SERVED'),
  z.literal('UNAVAILABLE'),
])
export type TableStatus = z.infer<typeof tableStatusSchema>

const tableSchema = z.object({
  tableCode: z.string(),
  status: tableStatusSchema,
})
export type OrderTable = z.infer<typeof tableSchema>

export const tableListSchema = z.array(tableSchema)
