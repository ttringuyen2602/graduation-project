import { createFileRoute } from '@tanstack/react-router'
import OrderActionPage from '@/features/orders-action'

export const Route = createFileRoute('/_authenticated/orders/$orderId/action')({
  component: OrderActionPage,
})
