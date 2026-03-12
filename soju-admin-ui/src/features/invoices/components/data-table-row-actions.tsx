import { Pencil2Icon } from '@radix-ui/react-icons'
import { useNavigate } from '@tanstack/react-router'
import { type Row } from '@tanstack/react-table'
import { Button } from '@/components/ui/button'
import { type Invoice } from '../data/schema'

type DataTableRowActionsProps = {
  row: Row<Invoice>
}

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const navigate = useNavigate()

  return (
    <Button
      variant='ghost'
      className='data-[state=open]:bg-muted flex h-8 w-8 p-0'
      onClick={() =>
        navigate({
          to: '/orders/$orderId/action',
          params: { orderId: row.original.orderId.toString() },
          state: (prev) => ({
            ...prev,
            order: row.original,
          }),
        })
      }
    >
      <Pencil2Icon className='h-4 w-4' />
      <span className='sr-only'>Open menu</span>
    </Button>
  )
}
