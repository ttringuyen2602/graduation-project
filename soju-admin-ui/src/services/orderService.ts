import { Invoice } from '@/features/invoices/data/schema'
import { CreatedOrder, Order } from '@/features/orders/data/schema'
import { api } from '.'

const orderURL = '/orders'

export const orderService = {
  // Get all orders
  getAll: async (): Promise<Order[]> => {
    const response = await api.get(orderURL)
    return response.data.data
  },

  // Get order by ID
  getById: async (id: number): Promise<Order> => {
    const response = await api.get(`${orderURL}/${id}`)
    return response.data.data
  },

  // Create a new order
  create: async (data: CreatedOrder): Promise<Order> => {
    const response = await api.post(orderURL, data)
    return response.data.data
  },

  // Update a order
  update: async (id: number, data: any): Promise<Order> => {
    const payload = {
      orderId: id,
      ...data,
    }
    const response = await api.put(`${orderURL}`, payload)
    return response.data.data
  },

  // Delete a order
  cancel: async (id: number): Promise<void> => {
    await api.put(`${orderURL}/cancel/${id}`)
  },

  // Delete a order
  delete: async (id: number): Promise<void> => {
    await api.delete(`${orderURL}/${id}`)
  },

  getInvoices: async (params?: {
    pageNum?: number
    pageSize?: number
  }): Promise<Invoice[]> => {
    const response = await api.get(`${orderURL}/invoices`, { params })
    return response.data.data
  },

  getTotalInvoices: async (): Promise<void> => {
    const response = await api.get(`${orderURL}/total-invoices`)
    return response.data.data
  },
}
