import { getRouteApi } from '@tanstack/react-router'
import { Main } from '@/components/layout/main'
import { TopHeader } from '@/components/top-header.tsx'
import { InvoicesProvider } from './components/invoices-provider'
import { InvoicesTable } from './components/invoices-table'
import { useInvoices } from './hooks/invoices-hooks'

const route = getRouteApi('/_authenticated/invoices/')

export function Invoices() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const { data: invoices, isPending } = useInvoices({
    pageNum: 1,
    pageSize: 10,
  })

  return (
    <InvoicesProvider>
      <TopHeader />

      <Main>
        <div className='mb-2 flex flex-wrap items-center justify-between space-y-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Invoice List</h2>
            <p className='text-muted-foreground'>Manage invoices here.</p>
          </div>
          {/* <InvoicesPrimaryButtons /> */}
        </div>
        <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <InvoicesTable
            data={invoices ?? []}
            isPending={isPending}
            search={search}
            navigate={navigate}
          />
        </div>
      </Main>
    </InvoicesProvider>
  )
}
