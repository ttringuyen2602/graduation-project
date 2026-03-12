import { OrderRequestType } from '@/types/orderRequestType.ts';
import { api } from '.';
import {OrderType} from "@/types/orderType.ts";

const orderURL = '/orders';

export const orderService = {
  createOrder: async (data: OrderRequestType): Promise<any> => {
    const response = await api.post(`${orderURL}`, data);
    return response.data;
  },
  checkoutOrderList: async (): Promise<OrderType[]> => {
    const response = await api.get(`/guest-orders/checkout`);
    return response.data.data;
  },
  checkout: async (): Promise<OrderType[]> => {
    const response = await api.post(`${orderURL}/checkout`);
    return response.data.data;
  },
};
