import { getRouteApi } from '@tanstack/react-router'
import { Main } from '@/components/layout/main'
import { TopHeader } from '@/components/top-header.tsx'
import { CategoriesDialogs } from './components/menus-dialogs'
import { CategoriesPrimaryButtons } from './components/menus-primary-buttons'
import { CategoriesProvider } from './components/menus-provider'
import { CategoriesTable } from './components/menus-table'
import { useMenus } from './hooks/menus-hooks'

const route = getRouteApi('/_authenticated/menus/')

export function Menus() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const { data: menus, isPending } = useMenus()

  return (
    <CategoriesProvider>
      <TopHeader />

      <Main>
        <div className='mb-2 flex flex-wrap items-center justify-between space-y-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Menu List</h2>
            <p className='text-muted-foreground'>Manage menus here.</p>
          </div>
          <CategoriesPrimaryButtons />
        </div>
        <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <CategoriesTable
            data={menus ?? []}
            isPending={isPending}
            search={search}
            navigate={navigate}
          />
        </div>
      </Main>

      <CategoriesDialogs />
    </CategoriesProvider>
  )
}
