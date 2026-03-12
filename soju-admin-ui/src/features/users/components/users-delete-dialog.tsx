'use client'

import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { type User } from '../data/schema'
import { useDeleteUser } from '../hooks/users-hooks'

type UserDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: User
}

export function UsersDeleteDialog({
  open,
  onOpenChange,
  currentRow,
}: UserDeleteDialogProps) {
  const { mutateAsync, isPending, isSuccess } = useDeleteUser()

  useEffect(() => {
    if (isSuccess) onOpenChange(false)
  }, [isSuccess])

  const handleDelete = async () => {
    await mutateAsync(currentRow.userId)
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
