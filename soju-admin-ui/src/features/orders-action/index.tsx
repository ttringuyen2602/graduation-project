import { useEffect, useMemo } from 'react'
import { Controller, useFieldArray, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { getRouteApi, useLocation } from '@tanstack/react-router'
import { ChevronLeft, Plus } from 'lucide-react'
import { vndCurrFormatter } from '@/utils/helpers.ts'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input.tsx'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select.tsx'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea.tsx'
import { Main } from '@/components/layout/main.tsx'
import { TopHeader } from '@/components/top-header.tsx'
import { useMenus } from '@/features/menus/hooks/menus-hooks.tsx'
import { OrderDetailRow } from '@/features/orders-action/components/order-detail-row.tsx'
import {
  Order,
  OrderDetail,
  orderSchema,
} from '@/features/orders/data/schema.ts'
import {
  useCreateOrder,
  useUpdateOrder,
} from '@/features/orders/hooks/orders-hooks.tsx'
import { useTables } from '@/features/tables/hooks/tables-hooks.tsx'

const route = getRouteApi('/_authenticated/orders/$orderId/action')

const orderStatus = ['CONFIRMED', 'COMPLETED', 'CANCELED']
const paymentStatus = ['UNPAID', 'CASH', 'MOMO', 'BANK_TRANSFER']

export default function OrderActionPage() {
  const navigate = route.useNavigate()
  const { state } = useLocation()
  const order = (state?.['order'] as Order) ?? ({} as Order)
  const isAddMode = !order?.orderId

  const { data: menus } = useMenus()
  const { data: tables } = useTables()

  const { mutate: updateOrder } = useUpdateOrder(order.orderId)
  const { mutate: createOrder } = useCreateOrder()

  const form = useForm<Order>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      ...order,
      orderDetail:
        order.orderDetail?.map((od) => ({
          ...od,
          quantity: od.quantity ?? 1,
          price: od.price ?? 0,
          menuItemId: od.menuItemId ?? menus?.[0]?.id ?? 0,
        })) ?? [],
    },
  })

  const {
    formState: { errors },
  } = form

  const orderDetails = useWatch({
    control: form.control,
    name: `orderDetail`,
  }) as OrderDetail[]
  const discount = useWatch({ control: form.control, name: 'discount' }) ?? 0
  const amountSub = useMemo(() => {
    if (!orderDetails) return 0
    return orderDetails.reduce((sum, item) => {
      const price = item.price ?? 0
      const quantity = item.quantity ?? 0
      return sum + price * quantity
    }, 0)
  }, [orderDetails])
  const amountTot = useMemo(
    () => amountSub * (1 - discount / 100),
    [amountSub, discount]
  )

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'orderDetail',
  })

  const menuMap = useMemo(() => {
    const map = new Map<number, any>()
    menus?.forEach((m) => map.set(m.id, m))
    return map
  }, [menus])

  useEffect(() => {
    if (!isAddMode && order?.orderId && menus?.length) {
      // reset form nếu edit
      form.reset({
        ...order,
        orderDetail:
          order.orderDetail?.map((od) => ({
            ...od,
            quantity: od.quantity ?? 1,
            price: od.price ?? 0,
            menuItemId: od.menuItemId ?? menus[0].id,
            amount: od.amount ?? 0,
          })) ?? [],
      })
    }
  }, [order?.orderId, menus])

  const handleSubmit = (value: Order) => {
    if (isAddMode) {
      createOrder({
        tableCode: value.tableCode,
        notes: value.notes,
        discount: value.discount,
        orderMenuItems: value.orderDetail.map((d) => ({
          menuItemId: d.menuItemId,
          quantity: d.quantity,
        })),
      })
    } else {
      updateOrder({
        tableCode: value.tableCode ?? '',
        status: value.status ?? '',
        discount: value.discount ?? 0,
        paymentStatus: value.paymentStatus ?? '',
        notes: value.notes ?? '',
        orderMenuItems: value.orderDetail.map((d) => ({
          menuItemId: d.menuItemId,
          quantity: d.quantity,
        })),
      })
    }
  }

  if (!menus?.length || (!isAddMode && !order?.orderId)) {
    return <div>Loading...</div>
  }

  return (
    <>
      <TopHeader />

      <Main>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          {/* header */}
          <div className='flex items-center justify-between'>
            <div>
              <h1 className='flex items-center gap-2 text-2xl font-semibold'>
                <ChevronLeft
                  className='h-7 w-7 cursor-pointer hover:bg-gray-50'
                  onClick={() => navigate({ to: '/orders' })}
                />
                {isAddMode ? 'Add Order' : 'Edit Order'}
              </h1>
              <p className='text-muted-foreground ml-9'>
                Order #{order?.orderId}
              </p>
            </div>
          </div>

          <div className='mt-6 space-y-6 rounded-lg border p-4'>
            <div className='grid grid-cols-4 gap-4'>
              {/* Table Code */}
              <div>
                <p className='text-muted-foreground mb-1 text-[13px]'>
                  Table Code
                </p>
                <Controller
                  control={form.control}
                  name='tableCode'
                  render={({ field }) => (
                    <Select
                      {...field}
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder='Select table' />
                      </SelectTrigger>
                      <SelectContent>
                        {tables?.map((x, i) => (
                          <SelectItem key={i} value={x.tableCode}>
                            {x.tableCode}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />

                {errors.tableCode && (
                  <p className='mt-1 text-sm text-red-500'>
                    {errors.tableCode.message}
                  </p>
                )}
              </div>

              {/* Status */}
              <div>
                <p className='text-muted-foreground mb-1 text-[13px]'>Status</p>
                <Controller
                  control={form.control}
                  name='status'
                  render={({ field }) => (
                    <Select
                      {...field}
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder='Select status' />
                      </SelectTrigger>
                      <SelectContent>
                        {orderStatus.map((x, i) => (
                          <SelectItem key={i} value={x}>
                            {x}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Payment Status */}
              <div>
                <p className='text-muted-foreground mb-1 text-[13px]'>
                  Payment Status
                </p>
                <Controller
                  control={form.control}
                  name='paymentStatus'
                  render={({ field }) => (
                    <Select
                      {...field}
                      value={field.value ?? ''}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className='w-full'>
                        <SelectValue placeholder='Select payment status' />
                      </SelectTrigger>
                      <SelectContent>
                        {paymentStatus.map((x, i) => (
                          <SelectItem key={i} value={x}>
                            {x}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Discount */}
              <div>
                <p className='text-muted-foreground mb-1 text-[13px]'>
                  Discount
                </p>
                <Controller
                  control={form.control}
                  name='discount'
                  render={({ field }) => (
                    <div className='flex items-center space-x-2'>
                      <Input
                        {...field}
                        type='text'
                        placeholder='Discount...'
                        value={field.value?.toString() ?? ''}
                        onChange={(e) => {
                          let val = e.target.value
                          val = val.replace(/\D/g, '')
                          let num = Number(val)
                          if (num > 100) num = 100
                          field.onChange(num)
                        }}
                      />
                      <p>%</p>
                    </div>
                  )}
                />
              </div>
            </div>

            <h3 className='mb-4 text-[20px] font-medium text-[#9aa3b3]'>
              Details:
            </h3>

            <div className='max-h-[600px] overflow-y-auto'>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className='w-[90px]'>Image</TableHead>
                    <TableHead>Menu ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead className='w-[140px]'>Price</TableHead>
                    <TableHead className='w-[120px]'>Quantity</TableHead>
                    <TableHead className='w-[140px] text-right'>
                      Amount
                    </TableHead>
                    <TableHead />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {fields.map((field, index) => (
                    <OrderDetailRow
                      key={field.id}
                      index={index}
                      control={form.control}
                      remove={remove}
                      menuMap={menuMap}
                      menus={menus}
                      setValue={form.setValue}
                    />
                  ))}
                </TableBody>
              </Table>

              <div className='mt-3 flex items-center justify-between'>
                <p className='text-muted-foreground text-sm'>
                  {fields.length} items
                </p>

                <Button
                  type={'button'}
                  variant='ghost'
                  className='text-teal-600 hover:text-teal-700'
                  onClick={() => {
                    if (!menus?.length) return
                    append({
                      orderId: order.orderId,
                      menuItemId: menus[0].id,
                      price: menus[0].price,
                      quantity: 1,
                      amount: menus[0].price,
                    })
                  }}
                >
                  <Plus className='mr-1 h-4 w-4' />
                  Add item
                </Button>
              </div>

              {errors.orderDetail && (
                <p className='mt-2 text-end text-sm text-red-500'>
                  {errors.orderDetail.message}
                </p>
              )}
            </div>

            <div className={'mt-[32px] flex justify-between'}>
              <div>
                <p className='text-muted-foreground mb-1 text-[13px]'>Notes</p>
                <Controller
                  control={form.control}
                  name='notes'
                  render={({ field }) => (
                    <Textarea
                      {...field}
                      placeholder='Notes...'
                      className={'h-[90px] w-[480px]'}
                    />
                  )}
                />
              </div>

              <div className='w-80 space-y-2'>
                <div className='flex justify-between'>
                  <span className={'text-muted-foreground text-[14px]'}>
                    Subtotal
                  </span>
                  <span className={'text-[15px]'}>
                    {vndCurrFormatter(amountSub)}
                  </span>
                </div>
                <div className='flex justify-between text-red-500'>
                  <span className={'text-muted-foreground text-[14px]'}>
                    Discount
                  </span>
                  <span className={'text-[15px]'}>-{discount}%</span>
                </div>
                <div className='flex justify-between text-lg font-semibold'>
                  <span className={'text-muted-foreground text-[14px]'}>
                    Total
                  </span>
                  <span className={'text-[16px]'}>
                    {vndCurrFormatter(amountTot)}
                  </span>
                </div>
              </div>
            </div>
            <div className='flex'>
              <Button className={'ml-auto'} type='submit'>
                Save
              </Button>
            </div>
          </div>
        </form>
      </Main>
    </>
  )
}
