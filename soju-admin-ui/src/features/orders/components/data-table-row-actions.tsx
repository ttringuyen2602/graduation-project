import { DotsHorizontalIcon } from '@radix-ui/react-icons'
import { useNavigate } from '@tanstack/react-router'
import { type Row } from '@tanstack/react-table'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  useCancelOrder,
  useDeleteOrder,
} from '@/features/orders/hooks/orders-hooks.tsx';
import { type Order } from '../data/schema'

type DataTableRowActionsProps = {
  row: Row<Order>
}

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const navigate = useNavigate()

  const { mutate: deleteOrder, isPending } = useDeleteOrder()
  const { mutate: cancelOrder } = useCancelOrder()

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' className='h-8 w-8 p-0'>
          <DotsHorizontalIcon className='h-4 w-4' />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align='end' className='w-[160px]'>
        <DropdownMenuItem
          onClick={() => cancelOrder(row.original.orderId)}
        >
          Cancel
        </DropdownMenuItem>

        <DropdownMenuItem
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
          Edit
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* Delete with confirm dialog */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <DropdownMenuItem
              className='text-red-500'
              onSelect={(e) => e.preventDefault()} // tránh auto close
            >
              Delete
            </DropdownMenuItem>
          </AlertDialogTrigger>

          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Delete order #{row.original.orderId}?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                order and its details.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <AlertDialogFooter>
              <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                className='bg-red-600 hover:bg-red-700'
                disabled={isPending}
                onClick={() => deleteOrder(row.original.orderId)}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
