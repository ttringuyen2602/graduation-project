import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

import {
  default as noImage,
} from '@/assets/images/no-image.png';
import StarGray from '@/assets/svgs/star-gray.svg';
import StarYellow from '@/assets/svgs/star-yellow.svg';
import { Button } from '@/shadcn/components/ui/button';
import { useOrderStore } from '@/store/useOrderStore';
import { MenuItemType } from '@/types/menuType';
import { getDiscountedPrice, vndCurrFormatter } from '@/util/helpers';
import { OrderMenuItem } from '@/models/OrderMenuItem.ts';
import {memo, useMemo} from "react";

const RatingDish = memo(({ rating }: { rating: number }) => {
  const yellow = useMemo(() => Array.from({ length: rating }), [rating]);
  const gray = useMemo(() => Array.from({ length: 5 - rating }), [rating]);

  return (
    <>
      {yellow.map((_, i) => (
        <img key={`y-${i}`} src={StarYellow} className="size-3" />
      ))}
      {gray.map((_, i) => (
        <img key={`g-${i}`} src={StarGray} className="size-3" />
      ))}
    </>
  );
});

const MenuItemCard = ({ menuItem }: { menuItem: MenuItemType }) => {
  const { id, name, imagePath, price, discount, rating } = menuItem;
  const addItem = useOrderStore((s) => s.addItem);

  return (
    <div className="menu-item">
      <div className="relative rounded overflow-hidden aspect-[4/3] group">
        <img
          src={imagePath ?? noImage}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-300 group-hover:brightness-50"
          alt=''
        />
        <div className="on-sale-badge absolute top-2 left-2 transition-opacity duration-300 group-hover:opacity-0">
          <span className="badge bg-app-primary rounded-full text-xs text-white min-w-10 aspect-square flex items-center justify-center">
            -{discount}%
          </span>
        </div>

        <div className="product-hover flex flex-col gap-1 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 opacity-0 group-hover:opacity-100">
          <Button
            size="sm"
            className="bg-app-primary hover:bg-app-primary hover:brightness-110"
            onClick={() =>
              addItem(new OrderMenuItem(id, imagePath, name, price))
            }
          >
            <Plus size={20} />
          </Button>
        </div>
      </div>

      <div className="card-infomation pt-4">
        <div className="rating flex mb-1">
          <RatingDish rating={rating} />
        </div>

        <Link to="" className="card-information__text text-sm line-clamp-1">
          {name}
        </Link>

        <div className="price__sale mt-2">
          <span className="text-app-primary text-sm font-semibold">
            {vndCurrFormatter(price)}
          </span>
          <span className="text-sm text-gray-2 line-through ml-2">
            {getDiscountedPrice(price, discount)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default memo(MenuItemCard);
