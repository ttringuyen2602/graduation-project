export type OrderRequestType = {
  notes: string;
  menuItemOrders: {
    menuItemId: number;
    quantity: number;
  }[];
};
