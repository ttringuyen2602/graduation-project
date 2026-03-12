'use client'

import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { type OrderTable } from '../data/schema'
import { useDeleteTable } from '../hooks/tables-hooks'

type TableDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: OrderTable
}

export function TablesDeleteDialog({
  open,
  onOpenChange,
  currentRow,
}: TableDeleteDialogProps) {
  const { mutateAsync, isPending, isSuccess } = useDeleteTable()

  useEffect(() => {
    if (isSuccess) onOpenChange(false)
  }, [isSuccess])

  const handleDelete = async () => {
    await mutateAsync(currentRow.tableCode)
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
          Delete Table
        </span>
      }
      desc={<p>Are you sure you want to delete?</p>}
      confirmText='Delete'
      destructive
      disabled={isPending}
    />
  )
}
