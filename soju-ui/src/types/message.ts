import { MenuItemType } from '@/types/menuType.ts';

export type Message = {
  id: string
  role: "user" | "bot"
  content?: string
  items?: MenuItemType[]
  createdAt: number
};
