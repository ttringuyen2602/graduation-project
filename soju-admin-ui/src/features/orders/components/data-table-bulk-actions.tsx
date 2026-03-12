import { useState } from 'react'
import { type Table } from '@tanstack/react-table'
import { Trash2, UserX, UserCheck, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { sleep } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { DataTableBulkActions as BulkActionsToolbar } from '@/components/data-table'
import { type Order } from '../data/schema'
import { OrdersMultiDeleteDialog } from './orders-multi-delete-dialog'

type DataTableBulkActionsProps<TData> = {
  table: Table<TData>
}

export function DataTableBulkActions<TData>({
  table,
}: DataTableBulkActionsProps<TData>) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleBulkStatusChange = (status: 'active' | 'inactive') => {
    const selectedOrders = selectedRows.map((row) => row.original as Order)
    toast.promise(sleep(2000), {
      loading: `${status === 'active' ? 'Activating' : 'Deactivating'} orders...`,
      success: () => {
        table.resetRowSelection()
        return `${status === 'active' ? 'Activated' : 'Deactivated'} ${selectedOrders.length} order${selectedOrders.length > 1 ? 's' : ''}`
      },
      error: `Error ${status === 'active' ? 'activating' : 'deactivating'} orders`,
    })
    table.resetRowSelection()
  }

  const handleBulkInvite = () => {
    const selectedOrders = selectedRows.map((row) => row.original as Order)
    toast.promise(sleep(2000), {
      loading: 'Inviting orders...',
      success: () => {
        table.resetRowSelection()
        return `Invited ${selectedOrders.length} order${selectedOrders.length > 1 ? 's' : ''}`
      },
      error: 'Error inviting orders',
    })
    table.resetRowSelection()
  }

  return (
    <>
      <BulkActionsToolbar table={table} entityName='order'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={handleBulkInvite}
              className='size-8'
              aria-label='Invite selected orders'
              title='Invite selected orders'
            >
              <Mail />
              <span className='sr-only'>Invite selected orders</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Invite selected orders</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('active')}
              className='size-8'
              aria-label='Activate selected orders'
              title='Activate selected orders'
            >
              <UserCheck />
              <span className='sr-only'>Activate selected orders</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Activate selected orders</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('inactive')}
              className='size-8'
              aria-label='Deactivate selected orders'
              title='Deactivate selected orders'
            >
              <UserX />
              <span className='sr-only'>Deactivate selected orders</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Deactivate selected orders</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='destructive'
              size='icon'
              onClick={() => setShowDeleteConfirm(true)}
              className='size-8'
              aria-label='Delete selected orders'
              title='Delete selected orders'
            >
              <Trash2 />
              <span className='sr-only'>Delete selected orders</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Delete selected orders</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <OrdersMultiDeleteDialog
        table={table}
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      />
    </>
  )
}
