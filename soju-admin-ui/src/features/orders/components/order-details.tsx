import { Row } from '@tanstack/react-table';
import { LongText } from '@/components/long-text.tsx';
import { useState } from 'react';
import { Order } from '@/features/orders/data/schema.ts';
import { useMenus } from '@/features/menus/hooks/menus-hooks.tsx';
import { Menu } from '@/features/menus/data/schema.ts';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog.tsx';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table.tsx';
import { vndCurrFormatter } from '@/utils/helpers.ts';

interface OrderDetailsProps {
  row: Row<Order>
}

export function OrderDetails({ row }: OrderDetailsProps) {
  const [open, setOpen] = useState(false)
  const order = row.original
  const orderId = order['orderId'] as number;

  const { data: menus } = useMenus()

  const renderData = order.orderDetail.map((od) => {
    const menu = menus?.find((m) => m.id === od.menuItemId) ?? ({} as Menu)
    return {
      ...od,
      miName: menu.name,
      miImage: menu.imagePath,
    }
  })

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          onClick={() => setOpen(true)}
          className="text-blue-700 hover:underline block"
        >
          <LongText>{orderId}</LongText>
        </button>
      </DialogTrigger>
      <DialogContent className={'min-w-[900px]'}>
        <DialogHeader className='text-start'>
          <DialogTitle className={'text-[22px]'}>Order #{order.orderDetail[0].orderId}</DialogTitle>
          <DialogDescription />
        </DialogHeader>

        <div className="min-h-[240px] max-h-[600px] overflow-y-auto mt-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Menu ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Image</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {renderData.map((item) => (
                <TableRow key={item.menuItemId}>
                  <TableCell>{item.menuItemId}</TableCell>
                  <TableCell>{item.miName}</TableCell>
                  <TableCell>{item.price}</TableCell>
                  <TableCell>{item.quantity}</TableCell>
                  <TableCell>{item.amount}</TableCell>
                  <TableCell>
                    {item.miImage && (
                      <img
                        src={item.miImage}
                        alt={item.miName}
                        className="h-14 w-14 rounded object-cover"
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <div className='w-60 space-y-2 ml-auto mt-12'>
            <div className='flex justify-between'>
              <span className={'text-muted-foreground text-[14px]'}>
                Subtotal
              </span>
              <span className={'text-[15px]'}>
                {vndCurrFormatter(order.amountSubtotal)}
              </span>
            </div>
            <div className='flex justify-between text-red-500'>
              <span className={'text-muted-foreground text-[14px]'}>
                Discount
              </span>
              <span className={'text-[15px]'}>-{order.discount}%</span>
            </div>
            <div className='flex justify-between text-lg font-semibold'>
              <span className={'text-muted-foreground text-[14px]'}>
                Total
              </span>
              <span className={'text-[16px]'}>
                {vndCurrFormatter(order.amountTotal)}
              </span>
            </div>
          </div>
        </div>

        {/*<DialogFooter className='flex-col items-center sm:justify-between'>*/}
        {/*  <strong>Total: {vndCurrFormatter(orderTotalPrice)}</strong>*/}
        {/*  <Button type='button' disabled>*/}
        {/*    Save changes*/}
        {/*  </Button>*/}
        {/*</DialogFooter>*/}
      </DialogContent>
    </Dialog>
  )
}
