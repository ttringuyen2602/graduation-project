'use client'

import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { type Menu } from '../data/schema'
import { useDeleteMenu } from '../hooks/menus-hooks'

type MenuDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: Menu
}

export function CategoriesDeleteDialog({
  open,
  onOpenChange,
  currentRow,
}: MenuDeleteDialogProps) {
  const { mutateAsync, isPending, isSuccess } = useDeleteMenu()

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
          Delete Menu
        </span>
      }
      desc={<p>Are you sure you want to delete?</p>}
      confirmText='Delete'
      destructive
      disabled={isPending}
    />
  )
}
