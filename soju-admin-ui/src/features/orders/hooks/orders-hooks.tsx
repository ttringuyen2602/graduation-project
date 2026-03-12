import { AxiosError } from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { orderService } from '@/services/orderService'
import { toast } from 'sonner'
import { CreatedOrder } from '@/features/orders/data/schema.ts';

// Query keys for caching
export const orderKeys = {
  all: ['orders'] as const,
  details: (id: number) => [...orderKeys.all, id] as const,
}

// Hook to fetch all orders
export function useOrders() {
  return useQuery({
    queryKey: orderKeys.all,
    queryFn: orderService.getAll,
  })
}

// Hook to fetch a single order
export function useOrder(id: number) {
  return useQuery({
    queryKey: orderKeys.details(id),
    queryFn: () => orderService.getById(id),
    enabled: !!id, // Only run if id is provided
  })
}

// Hook to create a new order
export function useCreateOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreatedOrder) => orderService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
      toast.success('Order created successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Create order failed!'
      toast.error(message)
    },
  })
}

// Hook to update a order
export function useUpdateOrder(id?: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: any) => {
      if (!id) throw new Error('Missing order id')
      return orderService.update(id, data)
    },
    onSuccess: (updatedOrder) => {
      if (!id) throw new Error('Missing order id')

      // Update both the list and the individual order in the cache
      queryClient.invalidateQueries({ queryKey: orderKeys.all })
      queryClient.setQueryData(orderKeys.details(id), updatedOrder)
      toast.success('Order updated successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Order updated failed!'
      toast.error(message)
    },
  })
}

// Hook to delete a order
export function useCancelOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (idOrOpts: number | { id: number; silent?: boolean }) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      return orderService.cancel(id)
    },
    onSuccess: (_, idOrOpts) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      const silent = typeof idOrOpts !== 'number' && !!idOrOpts.silent

      queryClient.removeQueries({ queryKey: orderKeys.details(id) })
      queryClient.invalidateQueries({ queryKey: orderKeys.all })

      if (!silent) {
        toast.success('Order cancelled successfully!')
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Order deleted failed!'
      toast.error(message)
    },
  })
}

// Hook to delete a order
export function useDeleteOrder() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (idOrOpts: number | { id: number; silent?: boolean }) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      return orderService.delete(id)
    },
    onSuccess: (_, idOrOpts) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      const silent = typeof idOrOpts !== 'number' && !!idOrOpts.silent

      queryClient.removeQueries({ queryKey: orderKeys.details(id) })
      queryClient.invalidateQueries({ queryKey: orderKeys.all })

      if (!silent) {
        toast.success('Order deleted successfully!')
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Order deleted failed!'
      toast.error(message)
    },
  })
}
