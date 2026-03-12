import { H4 } from '@/shadcn/components/ui/typography';
import { MenuItemType } from '@/types/menuType';
import { getDiscountedPrice, vndCurrFormatter } from '@/util/helpers';
import fallbackSrc from '@/assets/images/no-image.png';
import { Input } from '@/shadcn/components/ui/input';
import StarYellow from '@/assets/svgs/star-yellow.svg';

const OrderDialog = ({ menuItem }: { menuItem: MenuItemType }) => {
  const {
    name,
    categoryName,
    description,
    discount,
    imagePath,
    price,
    rating,
  } = menuItem;

  return (
    <div className="flex gap-10">
      <div className="w-96 flex-shrink-0">
        <img
          src={imagePath}
          alt={name}
          className="rounded object-contain"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.src = fallbackSrc;
          }}
        />
      </div>
      <div className="max-h-[80vh] overflow-y-auto">
        <H4 className="text-app-secondary">{name}</H4>
        <div className="my-3">
          <span className="text-app-primary text-xl font-semibold">
            {vndCurrFormatter(price)}
          </span>
          <span className="text-gray-2 text-xl font-medium line-through ml-5">
            {getDiscountedPrice(price, discount)}
          </span>
        </div>

        <p className="text-gray-2 mb-3">{description}</p>

        <div className="my-3">
          <div className="qv-product-type-title mb-3">
            <span className="inline-block min-w-28">Loại</span>:
            <span className="pl-1">{categoryName}</span>
          </div>
          <div className="qv-view-vendor-title">
            <span className="inline-block min-w-28">Đánh giá</span>:
            <span className="pl-1">
              {rating}{' '}
              <img
                src={StarYellow}
                alt="star-yellow"
                className="size-4 inline-block"
              />
            </span>
          </div>
        </div>

        <div className="pb-1">
          <span className="inline-block min-w-28">Số lượng</span>
          <Input
            type="number"
            className="inline-block max-w-44"
            defaultValue={1}
            min={1}
          />
        </div>
      </div>
    </div>
  );
};

export default OrderDialog;
