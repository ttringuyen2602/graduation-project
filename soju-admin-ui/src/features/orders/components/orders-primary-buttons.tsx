import { useNavigate } from '@tanstack/react-router'
import { ShoppingBasket } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function OrdersPrimaryButtons() {
  const navigate = useNavigate()

  return (
    <div className='flex gap-2'>
      <Button
        className='space-x-1'
        onClick={() =>
          navigate({
            to: '/orders/$orderId/action',
            params: { orderId: '0' },
            state: (prev) => ({
              ...prev,
              order: {
                orderId: 0,
                tableCode: '',
                status: 'CONFIRMED',
                orderDate: new Date().toISOString(),
                discount: 0,
                amountSubtotal: 0,
                amountTotal: 0,
                paymentStatus: 'UNPAID',
                notes: '',
                orderDetail: [],
              },
            }),
          })
        }
      >
        <span>Add Order</span> <ShoppingBasket size={18} />
      </Button>
    </div>
  )
}
