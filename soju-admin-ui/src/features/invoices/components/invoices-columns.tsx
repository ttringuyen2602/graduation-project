import { type ColumnDef } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { formatDateTime, vndCurrFormatter } from '@/utils/helpers'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { DataTableColumnHeader } from '@/components/data-table'
import { OrderDetails } from '@/features/orders/components/order-details'
import { invoiceStatusStyles } from '../data/data'
import { type Invoice } from '../data/schema'
import { DataTableRowActions } from './data-table-row-actions'

export const invoicesColumns: ColumnDef<Invoice>[] = [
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
      <DataTableColumnHeader column={column} title='Order Id' />
    ),
    cell: ({ row }) => <OrderDetails row={row as any} />,
    meta: {
      className: cn(
        'drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]',
        'sticky start-6 @4xl/content:table-cell @4xl/content:drop-shadow-none'
      ),
    },
    enableHiding: false,
    enableSorting: false,
  },
  {
    accessorKey: 'tableCode',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Table Code' />
    ),
    cell: ({ row }) => (
      <div className='max-w-20'>{row.getValue('tableCode')}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'orderDate',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Order Date' />
    ),
    cell: ({ row }) => <div>{formatDateTime(row.getValue('orderDate'))}</div>,
    enableSorting: false,
  },
  {
    accessorKey: 'amountSubtotal',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Subtotal' />
    ),
    cell: ({ row }) => (
      <div className='text-right font-semibold'>
        {vndCurrFormatter(row.getValue('amountSubtotal'))}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'discount',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Discount' />
    ),
    cell: ({ row }) => (
      <div className='text-right'>{row.getValue('discount')}%</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'amountTotal',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Total' />
    ),
    cell: ({ row }) => (
      <div className='text-right font-semibold'>
        {vndCurrFormatter(row.getValue('amountTotal'))}
      </div>
    ),
    enableSorting: false,
  },

  {
    accessorKey: 'paymentStatus',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Payment Status' />
    ),
    cell: ({ row }) => {
      const { paymentStatus } = row.original
      const badgeColor = invoiceStatusStyles.get(paymentStatus)
      return (
        <div className='flex space-x-2'>
          <Badge variant='outline' className={cn('capitalize', badgeColor)}>
            {row.getValue('paymentStatus')}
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
    accessorKey: 'status',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Status' />
    ),
    cell: ({ row }) => (
      <div className='text-right'>{row.getValue('status')}</div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'notes',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Notes' />
    ),
    cell: ({ row }) => (
      <div className='text-right'>{row.getValue('notes')}</div>
    ),
    enableSorting: false,
  },
  {
    id: 'actions',
    cell: DataTableRowActions,
  },
]
