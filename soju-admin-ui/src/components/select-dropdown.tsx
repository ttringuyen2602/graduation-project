import { Loader } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FormControl } from '@/components/ui/form'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type SelectDropdownProps = {
  onValueChange?: (value: string | number) => void
  defaultValue?: string | number | undefined
  placeholder?: string
  isPending?: boolean
  items: { label: string; value: string | number }[] | undefined
  disabled?: boolean
  className?: string
  isControlled?: boolean
}

export function SelectDropdown({
  defaultValue,
  onValueChange,
  isPending,
  items,
  placeholder,
  disabled,
  className = '',
  isControlled = false,
}: SelectDropdownProps) {
  const toString = (v: string | number | undefined) =>
    v === undefined ? undefined : String(v)

  const handleChange = (val: string) => {
    const match = items?.find((it) => String(it.value) === val)
    if (match) {
      onValueChange?.(match.value)
    } else {
      onValueChange?.(val)
    }
  }

  const defaultState = isControlled
    ? { value: toString(defaultValue), onValueChange: handleChange }
    : { defaultValue: toString(defaultValue), onValueChange: handleChange }

  return (
    <Select {...defaultState}>
      <FormControl>
        <SelectTrigger disabled={disabled} className={cn(className)}>
          <SelectValue placeholder={placeholder ?? 'Select'} />
        </SelectTrigger>
      </FormControl>
      <SelectContent>
        {isPending ? (
          <SelectItem disabled value='loading' className='h-14'>
            <div className='flex items-center justify-center gap-2'>
              <Loader className='h-5 w-5 animate-spin' />
              {'  '}
              Loading...
            </div>
          </SelectItem>
        ) : (
          items?.map(({ label, value }) => (
            <SelectItem key={String(value)} value={String(value)}>
              {label}
            </SelectItem>
          ))
        )}
      </SelectContent>
    </Select>
  )
}
