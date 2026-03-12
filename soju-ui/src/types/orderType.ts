export type OrderType = {
  orderId: number;
  status: string;
  orderDate: string;
  discount: number;
  amountSubtotal: number;
  amountTotal: number;
  notes: string;
  orderDetail: OrderDetailType[];
};

export type OrderDetailType = {
  orderId: number;
  menuItemId: number;
  price: number;
  quantity: number;
  amount: number;
};
