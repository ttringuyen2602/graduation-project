import { categoryService } from '@/services/categoryService';
import { useQuery } from '@tanstack/react-query';

// Query keys for caching
export const categoryKeys = {
  all: ['categories'] as const,
};

// Hook to fetch all menus
export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: categoryService.getAll,
  });
}
