import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button.tsx'
import { useTables } from './tables-provider'
import {Row} from '@tanstack/react-table';
import {OrderTable} from '@/features/tables/data/schema.ts';

type DataTableRowActionsProps = {
  row: Row<OrderTable>
}

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const { setOpen, setCurrentRow } = useTables()
  return (
    <div className={'flex justify-end'}>
      <Button
        variant={'ghost'}
        onClick={() => {
          setCurrentRow(row.original)
          setOpen('delete')
        }}
        className='text-red-500! text-end'
      >
        <Trash2 size={16} />
      </Button>
    </div>
  )
}
