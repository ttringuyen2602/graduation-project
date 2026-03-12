import { AxiosError } from 'axios'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { categoryService } from '@/services/categoryService'
import { toast } from 'sonner'
import { CategoryForm } from '../components/categories-action-dialog'

// Query keys for caching
export const categoryKeys = {
  all: ['categories'] as const,
  details: (id: number) => [...categoryKeys.all, id] as const,
}

// Hook to fetch all categories
export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: categoryService.getAll,
  })
}

// Hook to fetch a single category
export function useCategory(id: number) {
  return useQuery({
    queryKey: categoryKeys.details(id),
    queryFn: () => categoryService.getById(id),
    enabled: !!id, // Only run if id is provided
  })
}

// Hook to create a new category
export function useCreateCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CategoryForm) => categoryService.create(data),
    onSuccess: (newCategory) => {
      // Invalidate the categories list query to refetch
      queryClient.invalidateQueries({ queryKey: categoryKeys.all })

      // Optionally add the new category to the cache
      queryClient.setQueryData(
        categoryKeys.details(newCategory.id),
        newCategory
      )

      toast.success('Category created successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message =
        error?.response?.data?.message || 'Create category failed!'

      toast.error(message)
    },
  })
}

// Hook to update a category
export function useUpdateCategory(id?: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<CategoryForm>) => {
      if (!id) throw new Error('Missing category id')
      return categoryService.update(id, data)
    },
    onSuccess: (updatedCategory) => {
      if (!id) throw new Error('Missing category id')

      // Update both the list and the individual category in the cache
      queryClient.invalidateQueries({ queryKey: categoryKeys.all })
      queryClient.setQueryData(categoryKeys.details(id), updatedCategory)

      toast.success('Category updated successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message =
        error?.response?.data?.message || 'Category updated failed!'

      toast.error(message)
    },
  })
}

// Hook to delete a category
export function useDeleteCategory() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (idOrOpts: number | { id: number; silent?: boolean }) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      return categoryService.delete(id)
    },
    onSuccess: (_, idOrOpts) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      const silent = typeof idOrOpts !== 'number' && !!idOrOpts.silent

      queryClient.removeQueries({ queryKey: categoryKeys.details(id) })
      queryClient.invalidateQueries({ queryKey: categoryKeys.all })

      if (!silent) {
        toast.success('Category deleted successfully!')
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message =
        error?.response?.data?.message || 'Category deleted failed!'

      toast.error(message)
    },
  })
}
