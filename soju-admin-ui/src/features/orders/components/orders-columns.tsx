import { type ColumnDef } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { vndCurrFormatter } from '@/utils/helpers'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/data-table'
import { OrderDetails } from '@/features/orders/components/order-details.tsx'
import { orderStatusStyles } from '../data/data'
import { type Order } from '../data/schema'
import { DataTableRowActions } from './data-table-row-actions'

export const ordersColumns: ColumnDef<Order>[] = [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label='Select all'
        className='translate-y-[2px]'
      />
    ),
    meta: {
      className: cn('sticky md:table-cell start-0 z-10 rounded-tl-[inherit]'),
    },
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label='Select row'
        className='translate-y-[2px]'
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'orderId',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='ID' />
    ),
    cell: OrderDetails,
    meta: {
      className: cn(
        'drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]',
        'sticky start-6 @4xl/content:table-cell @4xl/content:drop-shadow-none'
      ),
    },
    enableHiding: false,
  },
  {
    accessorKey: 'tableCode',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Table Code' />
    ),
    cell: ({ row }) => (
      <div className='max-w-20'>{row.getValue('tableCode')}</div>
    ),
  },
  {
    accessorKey: 'amountSubtotal',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Sub Total' />
    ),
    cell: ({ row }) => (
      <div className='font-semibold'>
        {vndCurrFormatter(row.getValue('amountSubtotal'))}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'amountTotal',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Total' />
    ),
    cell: ({ row }) => (
      <div className='font-semibold'>
        {vndCurrFormatter(row.getValue('amountTotal'))}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'status',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Status' />
    ),
    cell: ({ row }) => {
      const { status } = row.original
      const badgeColor = orderStatusStyles.get(status)
      return (
        <div className='flex space-x-2'>
          <Badge variant='outline' className={cn('capitalize', badgeColor)}>
            {row.getValue('status')}
          </Badge>
        </div>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
    enableHiding: false,
    enableSorting: false,
  },
  {
    accessorKey: 'orderDate',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Created Date' />
    ),
    cell: ({ row }) => (
      <div className='max-w-20'>{row.getValue('orderDate')}</div>
    ),
  },
  {
    accessorKey: 'paymentStatus',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Payment' />
    ),
    cell: ({ row }) => (
      <div className='max-w-20'>{row.getValue('paymentStatus')}</div>
    ),
  },
  {
    id: 'actions',
    cell: DataTableRowActions,
  },
]
