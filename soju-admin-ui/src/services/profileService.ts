import { UserForm } from '@/features/users/components/users-action-dialog'
import { User } from '@/features/users/data/schema'
import { api } from '.'

const profileURL = '/users/profile'

export const profileService = {
  // Get current user
  getProfile: async (): Promise<User> => {
    const response = await api.get(profileURL)
    return response.data.data
  },

  // Update a current user
  updateProfile: async (data: Partial<UserForm>): Promise<User> => {
    const response = await api.put(profileURL, data)

    return response.data.data
  },
}
