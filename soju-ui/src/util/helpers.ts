export const vndCurrFormatter = (currency: number) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
    currency,
  );

export const getDiscountedPrice = (price: number, discount: number) =>
  vndCurrFormatter(Math.floor(price / ((100 - discount) / 100) / 1000) * 1000);
