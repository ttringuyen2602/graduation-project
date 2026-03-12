import { UserForm } from '@/features/users/components/users-action-dialog'
import { User, UserRole, UserStatus } from '@/features/users/data/schema'
import { api } from '.'
import {SignUpFormType} from '@/features/auth/sign-up/components/sign-up-form.tsx';

const userURL = '/users'

export const userService = {
  // Get all users
  getAll: async (): Promise<User[]> => {
    const response = await api.get(userURL)
    return response.data.data
  },

  // Get user by ID
  getById: async (id: number): Promise<User> => {
    const response = await api.get(`${userURL}/${id}`)
    return response.data.data
  },

  // Create a new user
  create: async (data: UserForm): Promise<User> => {
    const response = await api.post(userURL, data)

    return response.data.data
  },

  // Update a user
  update: async (id: number, data: Partial<UserForm>): Promise<User> => {
    const response = await api.put(`${userURL}/${id}`, data)

    return response.data.data
  },

  // Delete a user
  delete: async (id: number): Promise<void> => {
    await api.delete(`${userURL}/${id}`)
  },

  getRoles: async (): Promise<UserRole[]> => {
    const response = await api.get(`${userURL}/roles`)
    return response.data.data
  },

  getStatuses: async (): Promise<UserStatus[]> => {
    const response = await api.get(`${userURL}/statuses`)
    return response.data.data
  },
  resetPassword: async (data: SignUpFormType): Promise<SignUpFormType> => {
    const response = await api.put(`${userURL}/reset-password`, data)
    return response.data
  },
}
