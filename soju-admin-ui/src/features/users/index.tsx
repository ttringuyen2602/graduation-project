import { getRouteApi } from '@tanstack/react-router'
import { Main } from '@/components/layout/main'
import { TopHeader } from '@/components/top-header.tsx'
import { UsersDialogs } from './components/users-dialogs'
import { UsersPrimaryButtons } from './components/users-primary-buttons'
import { UsersProvider } from './components/users-provider'
import { UsersTable } from './components/users-table'
import { useUsers } from './hooks/users-hooks'

const route = getRouteApi('/_authenticated/users/')

export function Users() {
  const search = route.useSearch()
  const navigate = route.useNavigate()

  const { data: users, isPending } = useUsers()

  return (
    <UsersProvider>
      <TopHeader />

      <Main>
        <div className='mb-2 flex flex-wrap items-center justify-between space-y-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>User List</h2>
            <p className='text-muted-foreground'>
              Manage your users and their roles here.
            </p>
          </div>
          <UsersPrimaryButtons />
        </div>
        <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
          <UsersTable
            data={users || []}
            isPending={isPending}
            search={search}
            navigate={navigate}
          />
        </div>
      </Main>

      <UsersDialogs />
    </UsersProvider>
  )
}
