import { useQuery } from '@tanstack/react-query'
import { orderService } from '@/services/orderService'

// Query keys for caching
export const invoiceKeys = {
  all: ['invoices'] as const,
  details: (id: number) => [...invoiceKeys.all, id] as const,
}

// Hook to fetch all invoices
export function useInvoices(params: { pageNum?: number; pageSize?: number }) {
  return useQuery({
    queryKey: [invoiceKeys.all, params],
    queryFn: () => orderService.getInvoices(params),
  })
}

// Hook to fetch total invoices
export function useTotalInvoices() {
  return useQuery({
    queryKey: [invoiceKeys.all],
    queryFn: () => orderService.getTotalInvoices(),
  })
}
