import { api } from '.'

const imageURL = '/image'

export const imageService = {
  // Create a new image
  create: async (data: File): Promise<File> => {
    // For FormData, we need to handle it differently
    const formData = new FormData()

    formData.append('image', data)
    const response = await api.post(`${imageURL}/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    return response.data.data
  },

  // Update a image
  update: async (id: number, data: Partial<File>): Promise<File> => {
    const response = await api.put(`${imageURL}/${id}`, data)

    return response.data.data
  },

  // Delete a image
  delete: async (id: number): Promise<void> => {
    await api.delete(`${imageURL}/${id}`)
  },
}
