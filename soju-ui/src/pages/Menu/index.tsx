import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import MenuItemCard from '@/components/MenuItemCard';
import SkeletonCard from '@/components/SkeletonCard';
import { useMenus } from '@/hooks/menus-hook';
import CategoryLeftMenu from '@/pages/Menu/components/CategoryLeftMenu.tsx';
import { useMenuStore } from '@/store/useMenuStore';
import PATHNAMES from '@/util/pathnames';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/shadcn/components/ui/breadcrumb';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shadcn/components/ui/select';
import { H2 } from '@/shadcn/components/ui/typography';
import ActiveFilters from './components/ActiveFilters';

const MenuPage = () => {
  const { data: menus = [], isLoading } = useMenus();
  const { category, sort, setMenus, filteredMenus, setSort } =
    useMenuStore();

  useEffect(() => {
    if (menus?.length) setMenus(menus);
  }, [menus, setMenus]);

  return (
    <div className="mb-8">
      {/* ===== Breadcrumb + Title ===== */}
      <div className="bg-gray-4 py-5 mb-8 flex flex-col items-center gap-2 px-4 text-center">
        <Breadcrumb>
          <BreadcrumbList className="flex flex-wrap justify-center">
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to={PATHNAMES.HOME}>Trang chủ</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>|</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link to={PATHNAMES.MENU}>Menu</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator>|</BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage>{category}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <H2 className="text-2xl sm:text-3xl lg:text-4xl">
          {category}
        </H2>
      </div>

      {/* ===== Content ===== */}
      <div className="container mx-auto px-4 flex flex-col sm:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full sm:w-1/3 lg:w-1/4 shrink-0">
          <CategoryLeftMenu />
        </div>

        {/* Menu */}
        <div className="w-full sm:w-2/3 lg:w-3/4">
          {/* Sort + Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Sắp xếp" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="asc-price">Giá tăng dần</SelectItem>
                  <SelectItem value="desc-price">Giá giảm dần</SelectItem>
                  <SelectItem value="a-z">A → Z</SelectItem>
                  <SelectItem value="z-a">Z → A</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            <ActiveFilters />
          </div>

          {/* Menu Items */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {isLoading ? (
              <>
                <SkeletonCard />
                <SkeletonCard />
                <SkeletonCard />
              </>
            ) : filteredMenus().length ? (
              filteredMenus().map((item) => (
                <MenuItemCard key={item.id} menuItem={item} />
              ))
            ) : (
              <span className="col-span-full text-center text-gray-500">
                Không tìm thấy món nào.
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;
