import { MenuForm } from '@/features/menus/components/menus-action-dialog'
import { Menu } from '@/features/menus/data/schema'
import { api } from '.'

const menuURL = '/menus'

export const menuService = {
  // Get all menus
  getAll: async (): Promise<Menu[]> => {
    const response = await api.get(menuURL)
    return response.data.data
  },

  // Get menu by ID
  getById: async (id: number): Promise<Menu> => {
    const response = await api.get(`${menuURL}/${id}`)
    return response.data.data
  },

  // Create a new menu
  create: async (data: MenuForm): Promise<Menu> => {
    const response = await api.post(menuURL, data)
    return response.data.data
  },

  // Update a menu
  update: async (id: number, data: Partial<MenuForm>): Promise<Menu> => {
    const response = await api.put(`${menuURL}/${id}`, data)
    return response.data.data
  },

  // Delete a menu
  delete: async (id: number): Promise<void> => {
    await api.delete(`${menuURL}/${id}`)
  },
}
