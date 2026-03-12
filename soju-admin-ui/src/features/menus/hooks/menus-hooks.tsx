import { AxiosError } from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { menuService } from '@/services/menuService'
import { toast } from 'sonner'
import { MenuForm } from '../components/menus-action-dialog'

// Query keys for caching
export const menuKeys = {
  all: ['menus'] as const,
  details: (id: number) => [...menuKeys.all, id] as const,
}

// Hook to fetch all menus
export function useMenus() {
  return useQuery({
    queryKey: menuKeys.all,
    queryFn: menuService.getAll,
  })
}

// Hook to fetch a single menu
export function useMenu(id: number) {
  return useQuery({
    queryKey: menuKeys.details(id),
    queryFn: () => menuService.getById(id),
    enabled: !!id, // Only run if id is provided
  })
}

// Hook to create a new menu
export function useCreateMenu() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: MenuForm) => menuService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: menuKeys.all })
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Create menu failed!'
      toast.error(message)
    },
  })
}

// Hook to update a menu
export function useUpdateMenu(id?: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<MenuForm>) => {
      if (!id) throw new Error('Missing menu id')
      return menuService.update(id, data)
    },
    onSuccess: (updatedMenu) => {
      if (!id) throw new Error('Missing menu id')

      // Update both the list and the individual menu in the cache
      queryClient.invalidateQueries({ queryKey: menuKeys.all })
      queryClient.setQueryData(menuKeys.details(id), updatedMenu)
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Menu updated failed!'
      toast.error(message)
    },
  })
}

// Hook to delete a menu
export function useDeleteMenu() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (idOrOpts: number | { id: number; silent?: boolean }) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      return menuService.delete(id)
    },
    onSuccess: (_, idOrOpts) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      const silent = typeof idOrOpts !== 'number' && !!idOrOpts.silent

      queryClient.removeQueries({ queryKey: menuKeys.details(id) })
      queryClient.invalidateQueries({ queryKey: menuKeys.all })

      if (!silent) {
        toast.success('Menu deleted successfully!')
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Menu deleted failed!'
      toast.error(message)
    },
  })
}
