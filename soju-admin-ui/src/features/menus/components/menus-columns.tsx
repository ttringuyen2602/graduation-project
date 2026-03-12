import { useState } from 'react'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { type ColumnDef } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { vndCurrFormatter } from '@/utils/helpers'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { DataTableColumnHeader } from '@/components/data-table'
import { LongText } from '@/components/long-text'
import { callTypes } from '../data/data'
import { type Menu } from '../data/schema'
import { DataTableRowActions } from './data-table-row-actions'

export const menusColumns: ColumnDef<Menu>[] = [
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
    accessorKey: 'id',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='ID' />
    ),
    cell: ({ row }) => (
      <LongText className='max-w-20'>{row.getValue('id')}</LongText>
    ),
    meta: {
      className: cn(
        'drop-shadow-[0_1px_2px_rgb(0_0_0_/_0.1)] dark:drop-shadow-[0_1px_2px_rgb(255_255_255_/_0.1)]',
        'sticky start-6 @4xl/content:table-cell @4xl/content:drop-shadow-none'
      ),
    },
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Name' />
    ),
    cell: ({ row }) => (
      <div className='w-fit text-nowrap'>{row.getValue('name')}</div>
    ),
  },
  {
    accessorKey: 'price',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Price' />
    ),
    cell: ({ row }) => (
      <div className='text-right font-semibold'>
        {vndCurrFormatter(row.getValue('price'))}
      </div>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'description',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Description' />
    ),
    cell: ({ row }) => (
      <LongText className='max-w-96'>{row.getValue('description')}</LongText>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'categoryName',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Category' />
    ),
    cell: ({ row }) => <div>{row.getValue('categoryName')}</div>,
    enableSorting: false,
  },
  {
    accessorKey: 'isAvailable',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Available' />
    ),
    cell: ({ row }) => {
      const { isAvailable } = row.original
      const badgeColor = callTypes.get(isAvailable)

      return (
        <div className='flex space-x-2'>
          <Badge variant='outline' className={cn('capitalize', badgeColor)}>
            {isAvailable ? 'Available' : 'Out of stock'}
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
    accessorKey: 'imagePath',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Image' />
    ),
    cell: ({ row }) => {
      const { name, imagePath } = row.original
      const [selectedImage, setSelectedImage] = useState<string | null>(null)

      return (
        <Dialog onOpenChange={(open) => !open && setSelectedImage(null)}>
          <DialogTrigger asChild>
            <img
              src={imagePath}
              alt={name}
              className='h-14 w-14 cursor-pointer rounded object-cover hover:opacity-75'
              onClick={() => setSelectedImage(imagePath)}
            />
          </DialogTrigger>

          <DialogContent className='w-max rounded p-0'>
            <VisuallyHidden>
              <DialogTitle>{name ?? 'Image'}</DialogTitle>
              <DialogDescription>{imagePath ?? ''}</DialogDescription>
            </VisuallyHidden>
            {selectedImage && (
              <img
                src={selectedImage}
                alt={name}
                className='max-h-screen rounded'
              />
            )}
          </DialogContent>
        </Dialog>
      )
    },
    enableSorting: false,
  },
  {
    id: 'actions',
    cell: DataTableRowActions,
  },
]
