import { z } from 'zod'

export const orderDetailSchema = z.object({
  orderId: z.number(),
  menuItemId: z.number(),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  price: z.number(),
  amount: z.number(),
})
export type OrderDetail = z.infer<typeof orderDetailSchema>

export const orderSchema = z.object({
  orderId: z.number(),
  tableCode: z.string().min(1, 'Table code is required'),
  status: z.string().min(1, 'Status is required'),
  orderDate: z.string(),
  discount: z.number().min(0).max(100).optional(),
  amountSubtotal: z.number(),
  amountTotal: z.number(),
  paymentStatus: z.string().optional(),
  notes: z.string().optional(),
  orderDetail: z.array(orderDetailSchema).min(1, 'Order must have at least 1 item'),
})

export type Order = z.infer<typeof orderSchema>

export const orderListSchema = z.array(orderSchema)

export const createdOrderSchema = z.object({
  tableCode: z.string().min(1, 'Table code is required.'),
  orderMenuItems: z.array(z.any()).optional(),
  notes: z.string().optional(),
  discount: z.number().min(0).max(100).optional(),
})

export type CreatedOrder = z.infer<typeof createdOrderSchema>
