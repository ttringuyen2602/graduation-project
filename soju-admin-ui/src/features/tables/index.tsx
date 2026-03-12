import { getRouteApi } from '@tanstack/react-router'
import { Main } from '@/components/layout/main'
import { TopHeader } from '@/components/top-header.tsx'
import { TablesDialogs } from './components/tables-dialogs'
import { TablesPrimaryButtons } from './components/tables-primary-buttons'
import { TablesProvider } from './components/tables-provider'
import { TablesTable } from './components/tables-table'
// import { tables } from './data/tables'
import { useTables } from './hooks/tables-hooks'

const route = getRouteApi('/_authenticated/tables/')

export function Tables() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const { data: tables, isPending } = useTables()

  return (
    <TablesProvider>
      <TopHeader />

      <Main>
        <div className='mb-2 flex flex-wrap items-center justify-between space-y-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Table List</h2>
            <p className='text-muted-foreground'>Manage tables here.</p>
          </div>
          <TablesPrimaryButtons />
        </div>
        <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <TablesTable
            data={tables ?? []}
            isPending={isPending}
            search={search}
            navigate={navigate}
          />
        </div>
      </Main>

      <TablesDialogs />
    </TablesProvider>
  )
}
