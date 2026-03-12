import { FC } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/shadcn/components/ui/table.tsx';
import { useOrderStore } from '@/store/useOrderStore.ts';
import { Input } from '@/shadcn/components/ui/input.tsx';
import { vndCurrFormatter } from '@/util/helpers';

const OrderDialogContent: FC = () => {
  const orderStore = useOrderStore();

  return (
    <div className="flex space-x-12">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Món</TableHead>
            <TableHead className="w-[180px]">Giá</TableHead>
            <TableHead className="w-[100px]">Số lượng</TableHead>
            <TableHead className="text-right w-[160px]">Tổng</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orderStore.orderMenuItemList.length < 1 && (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center py-6 text-muted-foreground"
              >
                Hiện không có món ăn nào.
              </TableCell>
            </TableRow>
          )}
          {orderStore.orderMenuItemList?.map((item) => (
            <TableRow key={item.menuItemId}>
              <TableCell className={'flex space-x-3'}>
                <img
                  src={item.imagePath}
                  alt=""
                  className="object-cover object-center rounded w-[80px] h-[80px]"
                  width={80}
                  height={80}
                />
                <h6 className={'font-semibold text-[15px] mt-3 w-[240px]'}>
                  {item.menuItemName}
                </h6>
              </TableCell>
              <TableCell>{vndCurrFormatter(item.price)}</TableCell>
              <TableCell>
                <Input
                  type={'number'}
                  value={item.quantity}
                  onChange={(e) =>
                    orderStore.updateItem(
                      item.menuItemId,
                      'quantity',
                      Number(e.target.value),
                    )
                  }
                />
              </TableCell>
              <TableCell className={'text-right'}>
                {vndCurrFormatter(item.total)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default OrderDialogContent;
