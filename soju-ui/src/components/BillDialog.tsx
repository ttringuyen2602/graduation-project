import { MenuItemType } from '@/types/menuType';
import { vndCurrFormatter } from '@/util/helpers';
import { useCheckoutOrderList } from '@/hooks/orders-hook.tsx';
import { useMenus } from '@/hooks/menus-hook.tsx';
import {useMemo} from "react";

const BillDialog = () => {
  const checkoutOrders = useCheckoutOrderList();
  const menus = useMenus().data ?? [];

  const mergedDetails = useMemo(() => {
    if (!checkoutOrders.data) return [];

    const flat = checkoutOrders.data.flatMap(order => order.orderDetail);

    const map = new Map<number, typeof flat[number]>();

    flat.forEach(item => {
      if (!map.has(item.menuItemId)) {
        map.set(item.menuItemId, { ...item });
      } else {
        const existing = map.get(item.menuItemId)!;
        map.set(item.menuItemId, {
          ...existing,
          quantity: existing.quantity + item.quantity
        });
      }
    });

    return Array.from(map.values());
  }, [checkoutOrders.data]);

  function getMenuItemById(id: number) {
    return menus.find((x) => x.id === id) ?? ({} as MenuItemType);
  }

  return (
    <ul className="cart_content overflow-y-auto h-[calc(100vh-300px)] space-y-4">
      {mergedDetails.map((detail, index) => (
        <li
          key={detail.menuItemId}
          className="tm_cart_block flex gap-3"
        >
          <div className="tm-cart-image-block flex-shrink-0">
            <img
              className="cart__image rounded-sm"
              src={getMenuItemById(detail.menuItemId).imagePath}
              alt={getMenuItemById(detail.menuItemId).name}
              width={100}
              loading="lazy"
            />
          </div>

          <div className="tm-productdetails flex">
            <div className="product-item__title">
              <p className="text-sm">
                {getMenuItemById(detail.menuItemId).name}
              </p>
              <strong className="text-sm">
                {detail.quantity} x {vndCurrFormatter(getMenuItemById(detail.menuItemId).price)}
              </strong>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default BillDialog;
