import { CategoryType } from '@/types/categoryType';
import { api } from '.';

const menuURL = '/menu-item';

export const categoryService = {
  getAll: async (): Promise<CategoryType[]> => {
    const response = await api.get(`${menuURL}/get-category-list`);
    return response.data.data;
  },
};
