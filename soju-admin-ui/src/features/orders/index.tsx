import { getRouteApi } from '@tanstack/react-router'
import { Main } from '@/components/layout/main'
import { TopHeader } from '@/components/top-header.tsx'
import { OrdersPrimaryButtons } from './components/orders-primary-buttons'
import { OrdersTable } from './components/orders-table'
import { useOrders } from './hooks/orders-hooks'

const route = getRouteApi('/_authenticated/orders/')

export function Orders() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const { data: orders, isPending } = useOrders()

  return (
    <>
      <TopHeader />

      <Main>
        <div className='mb-2 flex flex-wrap items-center justify-between space-y-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Order List</h2>
            <p className='text-muted-foreground'>Manage orders here.</p>
          </div>
          <OrdersPrimaryButtons />
        </div>
        <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <OrdersTable
            data={orders ?? []}
            isPending={isPending}
            search={search}
            navigate={navigate}
          />
        </div>
      </Main>
    </>
  )
}
