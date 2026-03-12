import { formatDistanceToNow } from 'date-fns'
import { Bell, Check, ShoppingCart } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { useNotificationStore } from '@/stores/notification.store.ts'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useNavigate } from '@tanstack/react-router';

export function Notification() {
  const iconByType = {
    ORDER: ShoppingCart,
  }

  const { notis, markAllRead, unseenCount, markAllSeen } = useNotificationStore(
    useShallow((s) => ({
      notis: s.notifications,
      markAllRead: s.markAllRead,
      unseenCount: s.notifications.filter((n) => !n.isSeen).length,
      markAllSeen: s.markAllSeen,
    }))
  )

  const navigate = useNavigate()
  const markRead = useNotificationStore((s) => s.markRead)

  return (
    <DropdownMenu
      modal={false}
      onOpenChange={() => {
        markAllSeen()
      }}
    >
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon' className='relative rounded-full'>
          <Bell className='size-5' />

          {unseenCount > 0 && (
            <span className='absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-700 text-[10px] text-white'>
              {unseenCount}
            </span>
          )}

          <span className='sr-only'>Notifications</span>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align='end'
        className='w-[420px] rounded-xl p-0 shadow-lg'
      >
        {/* Header */}
        <div className='flex items-center justify-between px-4 py-3'>
          <h4 className='text-base font-semibold'>Notifications</h4>
          <button
            className='flex items-center gap-1 text-sm text-blue-700 hover:underline'
            onClick={markAllRead}
          >
            <Check size={14} />
            Mark all as read
          </button>
        </div>

        <div className='border-t' />

        {/* Section */}
        {notis.length > 0 ? (
          <div className='bg-muted text-muted-foreground px-4 py-2 text-sm font-medium'>
            Today
          </div>
        ) : (
          <div className='bg-muted text-muted-foreground px-4 py-6 text-sm text-center'>
            No notification today.
          </div>
        )}

        {/* Items */}
        <div className='max-h-[360px] overflow-y-auto'>
          {notis.map((n) => {
            const Icon = iconByType[n.type]

            return (
              <div
                key={n.id}
                role='button'
                tabIndex={0}
                className={cn(
                  'flex cursor-pointer gap-3 px-4 py-3 transition-colors hover:bg-gray-50',
                  !n.isRead && 'bg-blue-50 hover:bg-gray-50'
                )}
                onClick={() => {
                  markRead(n.id)
                  navigate({ to: '/orders' })
                }}
              >
                {/* Icon */}
                <div className='bg-background flex h-10 w-10 shrink-0 items-center justify-center rounded-full border'>
                  <Icon className='text-muted-foreground size-4' />
                </div>

                {/* Content */}
                <div className='flex-1'>
                  <div className='flex items-start justify-between gap-2'>
                    <div className='flex items-center gap-2'>
                      {!n.isRead && (
                        <span className='h-2 w-2 rounded-full bg-blue-600' />
                      )}
                      <p className='font-medium'>{n.title}</p>
                    </div>
                    <span className='text-muted-foreground text-xs'>
                      {formatDistanceToNow(new Date(n.createdAt), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>

                  <p className='text-muted-foreground mt-1 line-clamp-2 text-sm'>
                    {n.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className='border-t' />

        {/* Footer */}
        {/*<button className="w-full px-4 py-3 text-left text-sm font-medium hover:bg-muted">*/}
        {/*  View all notifications*/}
        {/*</button>*/}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
