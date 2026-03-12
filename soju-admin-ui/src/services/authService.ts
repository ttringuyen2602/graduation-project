import { SignInFormType } from '@/features/auth/sign-in/components/user-auth-form'
import { SignUpFormType } from '@/features/auth/sign-up/components/sign-up-form'
import { SignInInterface } from '@/features/auth/types'
import { api } from '.'

const authURL = '/auth'

export const authService = {
  register: async (data: SignUpFormType): Promise<SignUpFormType> => {
    const response = await api.post(`${authURL}/sign-up`, data)
    return response.data
  },

  login: async (data: SignInFormType): Promise<SignInInterface> => {
    const response = await api.post(`${authURL}/sign-in`, data)
    return response.data
  },
}
