import { OrderTable } from '@/features/tables/data/schema'
import { api } from '.'

const tableURL = '/tables'

export const tableService = {
  // Get all tables
  getAll: async (): Promise<OrderTable[]> => {
    const response = await api.get(tableURL)
    return response.data.data
  },

  // Create a new table
  create: async (tableCode: string): Promise<OrderTable> => {
    const response = await api.post(tableURL, tableCode, {headers: {'Content-Type': 'text/plain'}})
    return response.data
  },

  // Delete a table
  delete: async (tableCode: string): Promise<void> => {
    await api.delete(tableURL, {headers: {'Content-Type': 'text/plain'}, data: tableCode})
  },
}
