'use client'

import { useEffect } from 'react'
import { AlertCircle } from 'lucide-react'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { type Order } from '../data/schema'
import { useDeleteOrder } from '../hooks/orders-hooks'

type OrderDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: Order
}

export function OrdersDeleteDialog({
  open,
  onOpenChange,
  currentRow,
}: OrderDeleteDialogProps) {
  const { mutateAsync, isPending, isSuccess } = useDeleteOrder()

  useEffect(() => {
    if (isSuccess) onOpenChange(false)
  }, [isSuccess])

  const handleDelete = async () => {
    await mutateAsync(currentRow.orderId)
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
          Delete Order
        </span>
      }
      desc={<p>Are you sure you want to delete?</p>}
      confirmText='Delete'
      destructive
      disabled={isPending}
    />
  )
}
