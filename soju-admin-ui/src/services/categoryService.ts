import { CategoryForm } from '@/features/categories/components/categories-action-dialog'
import { Category } from '@/features/categories/data/schema'
import { api } from '.'

const categoryURL = '/categories'

export const categoryService = {
  // Get all categories
  getAll: async (): Promise<Category[]> => {
    const response = await api.get(categoryURL)
    return response.data.data
  },

  // Get category by ID
  getById: async (id: number): Promise<Category> => {
    const response = await api.get(`${categoryURL}/${id}`)
    return response.data.data
  },

  // Create a new category
  create: async (data: CategoryForm): Promise<Category> => {
    const response = await api.post(categoryURL, data)
    return response.data
  },

  // Update a category
  update: async (
    id: number,
    data: Partial<CategoryForm>
  ): Promise<Category> => {
    const response = await api.put(`${categoryURL}/${id}`, data)
    return response.data
  },

  // Delete a category
  delete: async (id: number): Promise<void> => {
    await api.delete(`${categoryURL}/${id}`)
  },
}
