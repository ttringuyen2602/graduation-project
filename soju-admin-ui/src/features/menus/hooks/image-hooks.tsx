import { AxiosError } from 'axios'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { imageService } from '@/services/imageService'
import { toast } from 'sonner'

// Query keys for caching
export const imageKeys = {
  all: ['images'] as const,
  details: (id: number) => [...imageKeys.all, id] as const,
}

// Hook to create a new image
export function useUploadImage() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: File) => imageService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: imageKeys.all })

      toast.success('Image created successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Create image failed!'

      toast.error(message)
    },
  })
}

// Hook to update a image
export function useUpdateImage(id?: number) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<File>) => {
      if (!id) throw new Error('Missing image id')
      return imageService.update(id, data)
    },
    onSuccess: (updatedImage) => {
      if (!id) throw new Error('Missing image id')

      // Update both the list and the individual image in the cache
      queryClient.invalidateQueries({ queryKey: imageKeys.all })
      queryClient.setQueryData(imageKeys.details(id), updatedImage)

      toast.success('Image updated successfully!')
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Image updated failed!'

      toast.error(message)
    },
  })
}

// Hook to delete a image
export function useDeleteImage() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (idOrOpts: number | { id: number; silent?: boolean }) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      return imageService.delete(id)
    },
    onSuccess: (_, idOrOpts) => {
      const id = typeof idOrOpts === 'number' ? idOrOpts : idOrOpts.id
      const silent = typeof idOrOpts !== 'number' && !!idOrOpts.silent

      queryClient.removeQueries({ queryKey: imageKeys.details(id) })
      queryClient.invalidateQueries({ queryKey: imageKeys.all })

      if (!silent) {
        toast.success('Image deleted successfully!')
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error)

      const message = error?.response?.data?.message || 'Image deleted failed!'

      toast.error(message)
    },
  })
}
