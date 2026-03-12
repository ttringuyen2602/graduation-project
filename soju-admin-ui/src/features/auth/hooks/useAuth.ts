import { AxiosError } from 'axios'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { authService } from '@/services/authService'
import { toast } from 'sonner'
import { useAuthStore } from '@/stores/auth-store'
import { SignInFormType } from '../sign-in/components/user-auth-form'
import {userService} from '@/services/userService.ts';
import { initWS } from '@/main.tsx';

export function useRegister() {
  return useMutation({
    mutationFn: authService.register,
    onSuccess: () => {
      toast.success('Registration successful!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const message = error?.response?.data?.message || 'Login failed!'

      toast.error(message)
    },
  })
}

export function useLogin() {
  const navigate = useNavigate()
  const { auth } = useAuthStore()

  return useMutation({
    mutationFn: (data: SignInFormType) => authService.login(data),
    onSuccess: (response) => {
      auth.setAccessToken(response.data.accessToken)
      initWS()

      navigate({ to: '/', replace: true })
      toast.success('Welcome back!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const message = error?.response?.data?.message || 'Login failed!'
      toast.error(message)
    },
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: userService.resetPassword,
    onSuccess: () => {
      toast.success('Reset password successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const message = error?.response?.data?.message || 'Reset password failed!'

      toast.error(message)
    },
  })
}
