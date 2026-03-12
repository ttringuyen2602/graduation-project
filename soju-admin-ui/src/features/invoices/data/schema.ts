import { z } from 'zod'

const invoiceStatusSchema = z.union([
  z.literal('unpaid'),
  z.literal('cash'),
  z.literal('momo'),
  z.literal('bank_transfer'),
])
export type InvoiceStatus = z.infer<typeof invoiceStatusSchema>

const invoiceDetailSchema = z.object({
  id: z.number(),
  invoiceId: z.number(),
  menuItemId: z.number(),
  name: z.string(),
  quantity: z.number(),
  price: z.number(),
  total: z.number(),
})
export type InvoiceDetail = z.infer<typeof invoiceDetailSchema>

const invoiceSchema = z.object({
  id: z.number(),
  orderId: z.number(),
  tableCode: z.string(),
  subTotal: z.number(),
  paymentStatus: invoiceStatusSchema,
  discount: z.number(),
  total: z.number(),
  createdAt: z.string(),
  items: z.array(invoiceDetailSchema),
})
export type Invoice = z.infer<typeof invoiceSchema>

export const invoiceListSchema = z.array(invoiceSchema)
