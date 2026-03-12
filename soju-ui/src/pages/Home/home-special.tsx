import MenuItemCard from '@/components/MenuItemCard';
import SkeletonCard from '@/components/SkeletonCard';
import { useMenus } from '@/hooks/menus-hook';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/shadcn/components/ui/carousel';
import { H2 } from '@/shadcn/components/ui/typography';
import { MenuItemType } from '@/types/menuType';
import { emptyMenu } from '../Menu/mock/empty-menu';

const HomeSpecial = () => {
  const { data, isLoading } = useMenus();

  const filterItemsByCategory =
    data
      ?.filter((item: MenuItemType) => item.categoryName === 'Món mặn các loại')
      .slice(0, 8) || emptyMenu;

  return (
    <section className="special-product px-4 py-6 lg:py-12">
      <div className="container mx-auto">
        <H2 className="text-center mb-6">Món đặc biệt</H2>

        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent className="-ml-1">
              {filterItemsByCategory.map(
                (item: MenuItemType, index: number) => (
                  <CarouselItem
                    key={index}
                    className="basis-1/2 lg:basis-1/3 xl:basis-1/5"
                  >
                    <div className="card">
                      <MenuItemCard menuItem={item} />
                    </div>
                  </CarouselItem>
                ),
              )}
            </CarouselContent>
            <CarouselPrevious className="-left-4 lg:-left-2 top-[27%] lg:top-[36%]" />
            <CarouselNext className="-right-4 top-[27%] lg:top-[36%]" />
          </Carousel>
        )}
      </div>
    </section>
  );
};

export default HomeSpecial;
