import { type AxiosError } from 'axios'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { tableService } from '@/services/tableService'
import { toast } from 'sonner'

// Query keys for caching
export const tableKeys = {
  all: ['tables'] as const,
  details: (tableCode: string) => [...tableKeys.all, tableCode] as const,
}

// Hook to fetch all tables
export function useTables() {
  return useQuery({
    queryKey: tableKeys.all,
    queryFn: tableService.getAll,
  })
}

// Hook to create a new table
export function useCreateTable() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (tableCode: string) => tableService.create(tableCode),
    onSuccess: (newTable) => {
      // Invalidate the tables list query to refetch
      queryClient.invalidateQueries({ queryKey: tableKeys.all })

      // Optionally add the new table to the cache
      queryClient.setQueryData(tableKeys.details(newTable.tableCode), newTable)

      toast.success('Table created successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Create table failed!'

      toast.error(message)
    },
  })
}

// Hook to delete a table
export function useDeleteTable() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (idOrOpts: string | { tableCode: string; silent?: boolean }) => {
      const tableCode = typeof idOrOpts === 'string' ? idOrOpts : idOrOpts.tableCode
      return tableService.delete(tableCode)
    },
    onSuccess: (_, idOrOpts) => {
      const id = typeof idOrOpts === 'string' ? idOrOpts : idOrOpts?.tableCode
      const silent = typeof idOrOpts !== 'string' && !!idOrOpts?.silent

      queryClient.removeQueries({ queryKey: tableKeys.details(id) })
      queryClient.invalidateQueries({ queryKey: tableKeys.all })

      if (!silent) {
        toast.success('Table deleted successfully!')
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Table deleted failed!'

      toast.error(message)
    },
  })
}
