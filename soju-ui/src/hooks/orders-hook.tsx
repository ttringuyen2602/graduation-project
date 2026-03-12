import { orderService } from '@/services/orderService';
import { OrderRequestType } from '@/types/orderRequestType.ts';
import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { toast } from 'sonner';
import {menuService} from "@/services/menuService.ts";
import {menuKeys} from "@/hooks/menus-hook.tsx";

// Query keys for caching
export const orderKeys = {
  all: ['orders'] as const,
  details: (id: number) => [...orderKeys.all, id] as const,
};

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: OrderRequestType) => orderService.createOrder(data),
    onSuccess: () => {
      // Invalidate the categories list query to refetch
      queryClient.invalidateQueries({ queryKey: orderKeys.all });

      toast.success('Gọi món thành công. Vui lòng chờ bếp trong ít phút!');
    },
    onError: (error: AxiosError<{ message: string }>) => {
      console.log(error);

      const message = error?.response?.data?.message || 'Create order failed!';

      toast.error(message);
    },
  });
}

export function useCheckoutOrderList() {
  return useQuery({
    queryKey: orderKeys.all,
    queryFn: orderService.checkoutOrderList
  });
}

export function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => orderService.checkout(),
    onSuccess: () => {
      // Invalidate the categories list query to refetch
      queryClient.invalidateQueries({ queryKey: orderKeys.all });
    },
  });
}
