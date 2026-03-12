import { useEffect, useState } from 'react';
import { Checkbox } from '@/shadcn/components/ui/checkbox';
import { Input } from '@/shadcn/components/ui/input';
import { useMenuStore } from '@/store/useMenuStore';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/shadcn/components/ui/select.tsx";

const CategoryLeftMenu = () => {
  const {
    category,
    stockFilter,
    priceFrom,
    priceTo,
    categoryList,
    setCategory,
    setStockFilter,
    setPriceFrom,
    setPriceTo,
    getAvailabilityCount,
  } = useMenuStore();

  const { inStock, outStock } = getAvailabilityCount(category);

  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    if (categoryList?.length) {
      setSelectedIdx(0);
      setCategory(categoryList[0].name);
    }
  }, [categoryList, setCategory]);

  return (
    <div className="w-full lg:max-w-72">
      {/* ===== CATEGORY ===== */}
      <nav className="mb-6 rounded-sm shadow bg-white">
        <h3 className="px-5 py-3 bg-gray-5 font-semibold text-lg">
          Danh mục
        </h3>

        {/* MOBILE: Select */}
        <div className="px-5 py-3 sm:hidden">
          <Select
            value={category}
            onValueChange={(value) => {
              const idx = categoryList.findIndex(
                (c) => c.name === value
              );
              setSelectedIdx(idx);
              setCategory(value);
            }}
          >
            <SelectTrigger className="text-base h-11">
              <SelectValue placeholder="Chọn danh mục" />
            </SelectTrigger>
            <SelectContent>
              {categoryList?.map((x) => (
                <SelectItem className="text-base" key={x.id} value={x.name}>
                  {x.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* DESKTOP: List */}
        <ul className="hidden sm:block">
          {categoryList?.map((x, i) => (
            <li key={x.id}>
              <button
                className={`w-full px-5 py-2 text-left transition
                  ${
                  i === selectedIdx
                    ? "bg-gray-4 font-medium text-black"
                    : "text-gray-2 hover:bg-gray-4"
                }`}
                onClick={() => {
                  setSelectedIdx(i);
                  setCategory(x.name);
                }}
              >
                {x.name}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* ===== FILTERS ===== */}
      <nav className="rounded-sm shadow bg-white">
        <h3 className="px-5 py-3 bg-gray-5 font-semibold text-lg">
          Lọc theo
        </h3>

        <div className="px-5 py-3">
          {/* Availability */}
          <div className="mb-4">
            <div className="mb-2 font-medium">Tình trạng</div>
            <div className="flex flex-col gap-2">
              <label className="flex items-center gap-3">
                <Checkbox
                  checked={stockFilter === "in"}
                  onCheckedChange={() =>
                    setStockFilter(stockFilter === "in" ? "all" : "in")
                  }
                />
                Còn món ({inStock})
              </label>

              <label className="flex items-center gap-3">
                <Checkbox
                  checked={stockFilter === "out"}
                  onCheckedChange={() =>
                    setStockFilter(stockFilter === "out" ? "all" : "out")
                  }
                />
                Hết món ({outStock})
              </label>
            </div>
          </div>

          {/* Price */}
          <div>
            <div className="mb-2 font-medium">Giá (VNĐ)</div>
            <div className="flex flex-col sm:flex-row items-center gap-2">
              <Input
                type="number"
                placeholder="Từ"
                value={priceFrom ?? ""}
                onChange={(e) =>
                  setPriceFrom(e.target.value ? Number(e.target.value) : null)
                }
              />
              <span className="hidden sm:block">-</span>
              <Input
                type="number"
                placeholder="Đến"
                value={priceTo ?? ""}
                onChange={(e) =>
                  setPriceTo(e.target.value ? Number(e.target.value) : null)
                }
              />
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default CategoryLeftMenu;
