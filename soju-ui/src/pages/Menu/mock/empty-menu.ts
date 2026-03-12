import noImage from '@/assets/images/no-image.png';

export const emptyMenu = [
  {
    id: 1,
    name: 'Chưa có tên món',
    price: 0,
    description: 'Chưa có mô tả',
    discount: 0,
    rating: 0,
    categoryId: 1,
    categoryName: 'Chưa phân loại',
    imageId: 1,
    imagePath: noImage,
    isAvailable: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];
