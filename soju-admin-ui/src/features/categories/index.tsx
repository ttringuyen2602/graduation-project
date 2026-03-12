import { getRouteApi } from '@tanstack/react-router'
import { Main } from '@/components/layout/main'
import { TopHeader } from '@/components/top-header.tsx'
import { CategoriesDialogs } from './components/categories-dialogs'
import { CategoriesPrimaryButtons } from './components/categories-primary-buttons'
import { CategoriesProvider } from './components/categories-provider'
import { CategoriesTable } from './components/categories-table'
import { useCategories } from './hooks/categories-hooks'

const route = getRouteApi('/_authenticated/categories/')

export function Categories() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const { data: categories, isPending } = useCategories()

  return (
    <CategoriesProvider>
      <TopHeader />

      <Main>
        <div className='mb-2 flex flex-wrap items-center justify-between space-y-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Category List</h2>
            <p className='text-muted-foreground'>Manage categories here.</p>
          </div>
          <CategoriesPrimaryButtons />
        </div>
        <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <CategoriesTable
            data={categories ?? []}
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
