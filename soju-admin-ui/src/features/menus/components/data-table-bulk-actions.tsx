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
import { type Menu } from '../data/schema'
import { CategoriesMultiDeleteDialog } from './menus-multi-delete-dialog'

type DataTableBulkActionsProps<TData> = {
  table: Table<TData>
}

export function DataTableBulkActions<TData>({
  table,
}: DataTableBulkActionsProps<TData>) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleBulkStatusChange = (status: 'active' | 'inactive') => {
    const selectedCategories = selectedRows.map((row) => row.original as Menu)
    toast.promise(sleep(2000), {
      loading: `${status === 'active' ? 'Activating' : 'Deactivating'} menus...`,
      success: () => {
        table.resetRowSelection()
        return `${status === 'active' ? 'Activated' : 'Deactivated'} ${selectedCategories.length} menu${selectedCategories.length > 1 ? 's' : ''}`
      },
      error: `Error ${status === 'active' ? 'activating' : 'deactivating'} menus`,
    })
    table.resetRowSelection()
  }

  const handleBulkInvite = () => {
    const selectedCategories = selectedRows.map((row) => row.original as Menu)
    toast.promise(sleep(2000), {
      loading: 'Inviting menus...',
      success: () => {
        table.resetRowSelection()
        return `Invited ${selectedCategories.length} menu${selectedCategories.length > 1 ? 's' : ''}`
      },
      error: 'Error inviting menus',
    })
    table.resetRowSelection()
  }

  return (
    <>
      <BulkActionsToolbar table={table} entityName='menu'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={handleBulkInvite}
              className='size-8'
              aria-label='Invite selected menus'
              title='Invite selected menus'
            >
              <Mail />
              <span className='sr-only'>Invite selected menus</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Invite selected menus</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('active')}
              className='size-8'
              aria-label='Activate selected menus'
              title='Activate selected menus'
            >
              <UserCheck />
              <span className='sr-only'>Activate selected menus</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Activate selected menus</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('inactive')}
              className='size-8'
              aria-label='Deactivate selected menus'
              title='Deactivate selected menus'
            >
              <UserX />
              <span className='sr-only'>Deactivate selected menus</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Deactivate selected menus</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='destructive'
              size='icon'
              onClick={() => setShowDeleteConfirm(true)}
              className='size-8'
              aria-label='Delete selected menus'
              title='Delete selected menus'
            >
              <Trash2 />
              <span className='sr-only'>Delete selected menus</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Delete selected menus</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <CategoriesMultiDeleteDialog
        table={table}
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      />
    </>
  )
}
