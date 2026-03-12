import { UtensilsCrossed } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTables } from './tables-provider'

export function TablesPrimaryButtons() {
  const { setOpen } = useTables()
  return (
    <div className='flex gap-2'>
      <Button className='space-x-1' onClick={() => setOpen('add')}>
        <span>Add Table</span> <UtensilsCrossed size={18} />
      </Button>
    </div>
  )
}
