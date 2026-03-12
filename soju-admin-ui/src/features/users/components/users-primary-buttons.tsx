import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUsers } from './users-provider'
import {ResetPasswordDialog} from '@/features/users/components/reset-password-dialog.tsx';
import {useState} from 'react';

export function UsersPrimaryButtons() {
  const { setOpen } = useUsers()
  const [rpOpen, setRpOpen] = useState(false);

  return (
    <>
      <div className='flex gap-2'>
        <Button className='space-x-1' onClick={() => setRpOpen(true)}>
          Reset Password
        </Button>
        <Button className='space-x-1' onClick={() => setOpen('add')}>
          <span>Add User</span> <UserPlus size={18} />
        </Button>
      </div>
      <ResetPasswordDialog
        key='reset-password'
        open={rpOpen}
        onOpenChange={setRpOpen}
      />
    </>
  )
}
