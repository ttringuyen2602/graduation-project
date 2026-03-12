export type MenuItemType = {
  id: number;
  name: string;
  price: number;
  description: string;
  discount: number;
  rating: number;
  categoryId: number;
  categoryName: string;
  imageId: number;
  imagePath: string;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
};
