import { TablesActionDialog } from './tables-action-dialog'
import { TablesDeleteDialog } from './tables-delete-dialog'
import { useTables } from './tables-provider'

export function TablesDialogs() {
  const { open, setOpen, currentRow, setCurrentRow } = useTables()
  return (
    <>
      <TablesActionDialog
        key='table-add'
        open={open === 'add'}
        onOpenChange={() => setOpen('add')}
      />
      {currentRow && (
        <TablesDeleteDialog
          key={`table-delete-${currentRow.tableCode}`}
          open={open === 'delete'}
          onOpenChange={() => {
            setOpen('delete')
            setTimeout(() => {
              setCurrentRow(null)
            }, 500)
          }}
          currentRow={currentRow}
        />
      )}
    </>
  )
}
