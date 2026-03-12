import { create } from 'zustand';

type CategoryStore = {
  categoryId: number;
  setCategoryId: (categoryId: number) => void;
};

export const useCategoryStore = create<CategoryStore>(set => ({
  categoryId: 0,
  setCategoryId: (categoryId: number) => set(() => ({ categoryId })),
}));
