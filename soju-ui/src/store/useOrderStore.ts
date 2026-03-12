import {create} from 'zustand';
import {OrderMenuItem} from '@/models/OrderMenuItem.ts';

type OrderMenuItemStore = {
  orderMenuItemList: OrderMenuItem[];
  addItem: (orderMenuItem: OrderMenuItem) => void;
  removeItem: (menuItemId: number) => void;
  updateItem: <K extends keyof OrderMenuItem>(
    id: number,
    field: K,
    value: OrderMenuItem[K]
  ) => void;
  clearAll: () => void;
};

export const ORDER_MI_LIST = 'orderMenuItemList';

export const useOrderStore = create<OrderMenuItemStore>(set => ({
  orderMenuItemList: JSON.parse(localStorage.getItem('orderMenuItemList') ?? '[]'),
  addItem: (orderMenuItem: OrderMenuItem) =>
    set(({orderMenuItemList}) => {
      const existingItem = orderMenuItemList.find(x => x.menuItemId === orderMenuItem.menuItemId);
      let result: OrderMenuItem[] = [];

      if (!existingItem) {
        result = [...orderMenuItemList, {...orderMenuItem, quantity: 1, total: orderMenuItem.price}];
        localStorage.setItem(ORDER_MI_LIST, JSON.stringify(result));
        return {orderMenuItemList: result};
      }

        return {orderMenuItemList};
    }),
  removeItem: (menuItemId: number) =>
    set(({orderMenuItemList}) => {
      const existingItem = orderMenuItemList.find(x => x.menuItemId === menuItemId);
      let result: OrderMenuItem[];

      if (!existingItem) {
        result = orderMenuItemList;
      } else {
        result = orderMenuItemList.filter(item => item.menuItemId !== menuItemId);
      }

      localStorage.setItem(ORDER_MI_LIST, JSON.stringify(result));
      return {orderMenuItemList: result};
    }),
  updateItem: <K extends keyof OrderMenuItem>(id: number, field: K, value: OrderMenuItem[K]) =>
    set(({ orderMenuItemList }) => {
      const result = orderMenuItemList.map(item => {
        if (item.menuItemId === id) {
          if (field === "quantity") {
            const safeQuantity = Math.max(0, value as number);
            return {
              ...item,
              quantity: safeQuantity,
              total: item.price * safeQuantity,
            };
          }

          return {
            ...item,
            [field]: value,
          };
        }

        return item;
      });

      localStorage.setItem(ORDER_MI_LIST, JSON.stringify(result));
      return { orderMenuItemList: result };
    }),
  clearAll: () =>
    set(() => {
      localStorage.setItem(ORDER_MI_LIST, JSON.stringify([]));
      return {orderMenuItemList: []};
    })
}));
