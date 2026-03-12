import { create } from 'zustand';
import { MenuItemType } from '@/types/menuType';

export type CategoryItem = { id: number; name: string };

type MenuState = {
  menus: MenuItemType[];
  category: string;
  sort: string;
  categoryList: CategoryItem[];
  stockFilter: 'all' | 'in' | 'out';
  priceFrom: number | null;
  priceTo: number | null;

  setMenus: (menus: MenuItemType[]) => void;
  setCategory: (value: string) => void;
  setSort: (value: string) => void;
  setStockFilter: (value: 'all' | 'in' | 'out') => void;
  setPriceFrom: (value: number | null) => void;
  setPriceTo: (value: number | null) => void;

  getAvailabilityCount: (categoryName?: string) => {
    inStock: number;
    outStock: number;
  };

  filteredMenus: () => MenuItemType[];

  resetCategory: () => void;
  resetStockFilter: () => void;
  resetFilters: () => void;
};

export const useMenuStore = create<MenuState>((set, get) => ({
  menus: [],
  category: 'Món Nổi Bật',
  sort: '',
  stockFilter: 'all',
  priceFrom: null,
  priceTo: null,
  categoryList: [],

  // --- Set menus and derive category list ---
  setMenus: (menus) => {
    const categoryMap = new Map<number, CategoryItem>();
    menus.forEach((item) => {
      if (!categoryMap.has(item.categoryId)) {
        categoryMap.set(item.categoryId, {
          id: item.categoryId,
          name: item.categoryName,
        });
      }
    });

    const categoryList = Array.from(categoryMap.values());
    const currentCategory = get().category;

    set({
      menus,
      categoryList,
      // If no category is set or it’s not in list, default to the first one
      category:
        categoryList.find((c) => c.name === currentCategory)?.name ||
        categoryList[0]?.name ||
        'Món Nổi Bật',
    });
  },

  // --- Setters ---
  setCategory: (category) => set({ category }),
  setSort: (sort) => set({ sort }),
  setStockFilter: (value) => set({ stockFilter: value }),
  setPriceFrom: (value) => set({ priceFrom: value }),
  setPriceTo: (value) => set({ priceTo: value }),

  // --- Availability count ---
  getAvailabilityCount: (categoryName) => {
    const menus = get().menus.filter((item) =>
      categoryName ? item.categoryName === categoryName : true,
    );
    const inStock = menus.filter((item) => item.isAvailable).length;
    const outStock = menus.filter((item) => !item.isAvailable).length;
    return { inStock, outStock };
  },

  // --- Filtered menus ---
  filteredMenus: () => {
    let filtered = get().menus;

    // Filter by category (always active)
    if (get().category) {
      filtered = filtered.filter(
        (item) => item.categoryName === get().category,
      );
    }

    // Filter by stock availability
    if (get().stockFilter === 'in') {
      filtered = filtered.filter((item) => item.isAvailable);
    } else if (get().stockFilter === 'out') {
      filtered = filtered.filter((item) => !item.isAvailable);
    }

    // Filter by price range
    if (get().priceFrom !== null)
      filtered = filtered.filter((item) => item.price >= get().priceFrom!);
    if (get().priceTo !== null)
      filtered = filtered.filter((item) => item.price <= get().priceTo!);

    // Sort
    switch (get().sort) {
      case 'asc-price':
        filtered = filtered.slice().sort((a, b) => a.price - b.price);
        break;
      case 'desc-price':
        filtered = filtered.slice().sort((a, b) => b.price - a.price);
        break;
      case 'a-z':
        filtered = filtered
          .slice()
          .sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'z-a':
        filtered = filtered
          .slice()
          .sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return filtered;
  },

  // --- Reset functions ---
  resetCategory: () => {
    const categoryList = get().categoryList;
    set({ category: categoryList[0]?.name || 'Món Nổi Bật' });
  },

  resetStockFilter: () => set({ stockFilter: 'all' }),

  resetFilters: () =>
    set({
      priceFrom: null,
      priceTo: null,
      stockFilter: 'all',
      sort: '',
    }),
}));
