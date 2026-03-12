import { Control, Controller, UseFormSetValue, useWatch } from 'react-hook-form';
import { Order } from '@/features/orders/data/schema.ts';
import { TableCell, TableRow } from '@/components/ui/table.tsx';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.tsx';
import { vndCurrFormatter } from '@/utils/helpers.ts';
import { Input } from '@/components/ui/input.tsx';
import { Button } from '@/components/ui/button.tsx';
import { Trash2 } from 'lucide-react';
import React from 'react';

type OrderDetailRowProps = {
  index: number
  control: Control<Order>
  remove: (index: number) => void
  menuMap: Map<number, any>
  menus?: any[]
  setValue: UseFormSetValue<Order>
}

export const OrderDetailRow = React.memo(
  ({ index, control, remove, menuMap, menus, setValue }: OrderDetailRowProps) => {
    const item = useWatch({
      control,
      name: `orderDetail.${index}`,
    })

    if (!item) return null

    const menu = menuMap.get(item?.menuItemId)

    return (
      <TableRow>
        {/* Image */}
        <TableCell>
          {menu?.imagePath && (
            <img
              src={menu.imagePath}
              alt={menu.name}
              className="h-16 w-16 rounded object-cover"
            />
          )}
        </TableCell>

        {/* Menu ID */}
        <TableCell>{item.menuItemId}</TableCell>

        {/* Menu Select */}
        <TableCell className="min-w-[300px]">
          <Controller
            control={control}
            name={`orderDetail.${index}.menuItemId`}
            render={({ field }) => (
              <Select
                value={field.value != null ? String(field.value) : ""}
                onValueChange={(value) => {
                  const menu = menus?.find(m => m.id === Number(value))

                  field.onChange(Number(value))

                  if (menu) {
                    setValue(
                      `orderDetail.${index}.price`,
                      menu.price,
                      { shouldDirty: false }
                    )
                  }
                }}
              >
                <SelectTrigger className="w-[300px]">
                  <SelectValue placeholder="Select menu" />
                </SelectTrigger>

                <SelectContent className="min-w-[300px]">
                  {menus?.map(menu => (
                    <SelectItem
                      key={menu.id}
                      value={String(menu.id)}
                      className="truncate"
                    >
                      {menu.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </TableCell>

        {/* Price */}
        <TableCell className="font-medium">
          {vndCurrFormatter(item.price)}
        </TableCell>

        {/* Quantity */}
        <TableCell>
          <Controller
            control={control}
            name={`orderDetail.${index}.quantity`}
            render={({ field }) => (
              <Input
                type="number"
                min={1}
                className="h-8"
                {...field}
                value={field.value ?? 1}
                onChange={(e) => field.onChange(Number(e.target.value ?? 1))}
              />
            )}
          />
        </TableCell>

        {/* Amount */}
        <TableCell className="text-right font-medium">
          {vndCurrFormatter(item.amount)}
        </TableCell>

        {/* Remove */}
        <TableCell className="text-right">
          <Button variant="ghost" size="icon" onClick={() => remove(index)}>
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </TableCell>
      </TableRow>
    )
  }
)
