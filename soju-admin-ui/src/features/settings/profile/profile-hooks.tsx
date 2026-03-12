import { AxiosError } from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { profileService } from '@/services/profileService'
import { toast } from 'sonner'
import { UserForm } from '@/features/users/components/users-action-dialog'

export const userKeys = {
  profile: ['profile'] as const,
}

export function useProfile() {
  return useQuery({
    queryKey: userKeys.profile,
    queryFn: profileService.getProfile,
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<UserForm>) => {
      return profileService.updateProfile(data)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: userKeys.profile })

      toast.success('User updated successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'User updated failed!'
      toast.error(message)
    },
  })
}
