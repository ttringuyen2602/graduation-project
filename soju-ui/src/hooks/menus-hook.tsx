import { menuService } from '@/services/menuService';
import { useQuery } from '@tanstack/react-query';

// Query keys for caching
export const menuKeys = {
  all: ['menus'] as const,
  details: (id: number) => [...menuKeys.all, id] as const,
};

// Hook to fetch all menus
export function useMenus() {
  return useQuery({
    queryKey: menuKeys.all,
    queryFn: menuService.getAll,
    staleTime: Infinity, // Data never becomes stale
  });
}

// Hook to fetch a single menu
export function useMenu(id: number) {
  return useQuery({
    queryKey: menuKeys.details(id),
    queryFn: () => menuService.getAll,
    enabled: !!id, // Only run if id is provided
  });
}
