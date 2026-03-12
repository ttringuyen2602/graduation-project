'use client'

import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { type Category } from '../data/schema'
import { useDeleteCategory } from '../hooks/categories-hooks'

type CategoryDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: Category
}

export function CategoriesDeleteDialog({
  open,
  onOpenChange,
  currentRow,
}: CategoryDeleteDialogProps) {
  const { mutateAsync, isPending, isSuccess } = useDeleteCategory()

  useEffect(() => {
    if (isSuccess) onOpenChange(false)
  }, [isSuccess])

  const handleDelete = async () => {
    await mutateAsync(currentRow.id)
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      handleConfirm={handleDelete}
      title={
        <span className='text-destructive'>
          <AlertCircle
            className='stroke-destructive mr-1 inline-block'
            size={18}
          />{' '}
          Delete Category
        </span>
      }
      desc={<p>Are you sure you want to delete?</p>}
      confirmText='Delete'
      destructive
      disabled={isPending}
    />
  )
}
