import { AxiosError } from 'axios'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { userService } from '@/services/userService'
import { toast } from 'sonner'
import { UserForm } from '@/features/users/components/users-action-dialog'

// Query keys for caching
export const userKeys = {
  all: ['users'] as const,
  roles: ['roles'] as const,
  statuses: ['statuses'] as const,
  details: (id: number) => [...userKeys.all, id] as const,
}

// Hook to fetch all users
export function useUsers() {
  return useQuery({
    queryKey: userKeys.all,
    queryFn: userService.getAll,
  })
}

// Hook to fetch a single user
export function useUser(id: number) {
  return useQuery({
    queryKey: userKeys.details(id),
    queryFn: () => userService.getById(id),
    enabled: !!id, // Only run if id is provided
  })
}

// Hook to create a new user
export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: UserForm) => userService.create(data),
    onSuccess: () => {
      // Invalidate the users list query to refetch
      queryClient.invalidateQueries({ queryKey: userKeys.all })

      toast.success('User created successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'User created failed!'
      toast.error(message)
    },
  })
}

// Hook to update a user
export function useUpdateUser(id?: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<UserForm>) => {
      if (!id) throw new Error('Missing user ID')
      return userService.update(id, data)
    },
    onSuccess: (updatedUser) => {
      if (!id) throw new Error('Missing user ID')
      // Update both the list and the individual user in the cache
      queryClient.invalidateQueries({ queryKey: userKeys.all })
      queryClient.setQueryData(userKeys.details(id), updatedUser)

      toast.success('User updated successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'User updated failed!'
      toast.error(message)
    },
  })
}

// Hook to delete a user
export function useDeleteUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (idOrOpts: number | { id: number; silent?: boolean }) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      return userService.delete(id)
    },
    onSuccess: (_, idOrOpts) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      const silent = typeof idOrOpts !== 'number' && !!idOrOpts.silent

      queryClient.removeQueries({ queryKey: userKeys.details(id) })
      queryClient.invalidateQueries({ queryKey: userKeys.all })

      if (!silent) {
        toast.success('User deleted successfully!')
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'User deleted failed!'
      toast.error(message)
    },
  })
}

export function useUserRoles() {
  return useQuery({
    queryKey: userKeys.roles,
    queryFn: userService.getRoles,
  })
}

export function useUserStatuses() {
  return useQuery({
    queryKey: userKeys.statuses,
    queryFn: userService.getStatuses,
  })
}
