import { Link } from 'react-router-dom';

import MenuItemCard from '@/components/MenuItemCard';
import { useMenus } from '@/hooks/menus-hook';
import { Button } from '@/shadcn/components/ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shadcn/components/ui/tabs';
import { H2 } from '@/shadcn/components/ui/typography';
import { MenuItemType } from '@/types/menuType';
import SkeletonCard from '@/components/SkeletonCard';
import { emptyMenu } from '../Menu/mock/empty-menu';
import React from 'react';

const TABS = [
  { value: 'featured', label: 'NỔI BẬT', category: 'Món Nổi Bật' },
  { value: 'snacks', label: 'ĂN VẶT', category: 'Ăn chơi' },
  { value: 'hotpot', label: 'LẨU NGON', category: 'Lẩu các loại' },
];

const HomeTrending = () => {
  const { data, isLoading } = useMenus();

  const filterItemsByCategory = (categoryName: string): MenuItemType[] =>
    data
      ?.filter((item: MenuItemType) => item.categoryName === categoryName)
      .slice(0, 8) || emptyMenu;

  return (
    <section className="px-4 py-6 lg:py-12">
      <div className="container mx-auto">
        <H2 className="text-center mb-6">Món Trending</H2>
        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <div className="flex w-full flex-col gap-6 pb-10">
            <Tabs defaultValue="featured">
              <TabsList className="flex gap-4 h-16">
                {TABS.map(({ value, label }) => (
                  <TabsTrigger
                    key={value}
                    value={value}
                    className="py-2 px-2 md:px-8 text-base text-black data-[state=active]:text-white data-[state=active]:bg-app-primary hover:text-white hover:bg-app-primary"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {TABS.map(({ value, category }) => {
                const dishes = filterItemsByCategory(category);

                return (
                  <TabsContent value={value} key={value}>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
                      {dishes.map((item, i) => (
                        <div key={item.name + i} className="card">
                          <MenuItemCard menuItem={item} />
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                );
              })}
            </Tabs>
          </div>
        )}

        <div className="text-center">
          <Link to="/menu">
            {/*<Button variant={'app-primary'}>Xem tất cả món</Button>*/}
            <Button
              variant={'default'}
              className="bg-app-primary hover:brightness-110 hover:bg-app-primary"
            >
              XEM TẤT CẢ MÓN
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeTrending;
