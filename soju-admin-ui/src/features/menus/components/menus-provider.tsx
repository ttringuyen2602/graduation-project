import React, { useState } from 'react'
import useDialogState from '@/hooks/use-dialog-state'
import { type Menu } from '../data/schema'

type CategoriesDialogType = 'invite' | 'add' | 'edit' | 'delete'

type CategoriesContextType = {
  open: CategoriesDialogType | null
  setOpen: (str: CategoriesDialogType | null) => void
  currentRow: Menu | null
  setCurrentRow: React.Dispatch<React.SetStateAction<Menu | null>>
}

const CategoriesContext = React.createContext<CategoriesContextType | null>(
  null
)

export function CategoriesProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [open, setOpen] = useDialogState<CategoriesDialogType>(null)
  const [currentRow, setCurrentRow] = useState<Menu | null>(null)

  return (
    <CategoriesContext value={{ open, setOpen, currentRow, setCurrentRow }}>
      {children}
    </CategoriesContext>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCategories = () => {
  const menusContext = React.useContext(CategoriesContext)

  if (!menusContext) {
    throw new Error('useCategories has to be used within <CategoriesContext>')
  }

  return menusContext
}
