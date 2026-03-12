import { MenuItemType } from '@/types/menuType';
import { api } from '.';

const menuURL = '/menu-item';

export const menuService = {
  getAll: async (): Promise<MenuItemType[]> => {
    const response = await api.get(`${menuURL}/get-menu-item-list`);
    return response.data.data;
  },
};
