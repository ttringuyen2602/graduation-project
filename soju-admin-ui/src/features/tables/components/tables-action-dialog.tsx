'use client'

import { useEffect } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { type OrderTable } from '../data/schema'
import { useCreateTable } from '../hooks/tables-hooks'

const formSchema = z.object({
  tableCode: z.string().min(1, 'Table code is required.')
})

export type TableForm = z.infer<typeof formSchema>

type TableActionDialogProps = {
  currentRow?: OrderTable
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TablesActionDialog({
  currentRow,
  open,
  onOpenChange,
}: TableActionDialogProps) {
  const {
    mutate: createTable,
    isPending: isPendingCreate,
    isSuccess,
  } = useCreateTable()

  const isEdit = !!currentRow
  const form = useForm<TableForm>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tableCode: ''
  }
  })

  useEffect(() => {
    if (isSuccess) {
      form.reset()
    }
  }, [isSuccess, form])

  const onSubmit = (values: TableForm) => {
    createTable(values.tableCode)
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader className='text-start'>
          <DialogTitle>{isEdit ? 'Edit Table' : 'Add New Table'}</DialogTitle>
          <DialogDescription>
            {isEdit ? 'Update the table here. ' : 'Create new table here. '}
            Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className='w-[calc(100%+0.75rem)] overflow-y-auto py-1 pe-3'>
          <Form {...form}>
            <form
              id='table-form'
              onSubmit={form.handleSubmit(onSubmit)}
              className='space-y-4 px-0.5'
            >
              <FormField
                control={form.control}
                name='tableCode'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-end'>
                      Table Code
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='TABLE_01'
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <DialogFooter>
          <Button
            type='submit'
            form='table-form'
            disabled={isPendingCreate}
          >
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
