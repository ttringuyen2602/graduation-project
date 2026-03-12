import { Salad } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCategories } from './menus-provider'

export function CategoriesPrimaryButtons() {
  const { setOpen } = useCategories()
  return (
    <div className='flex gap-2'>
      {/* <Button
        variant='outline'
        className='space-x-1'
        onClick={() => setOpen('invite')}
      >
        <span>Invite Menu</span> <MailPlus size={18} />
      </Button> */}
      <Button className='space-x-1' onClick={() => setOpen('add')}>
        <span>Add Dish</span> <Salad size={18} />
      </Button>
    </div>
  )
}
