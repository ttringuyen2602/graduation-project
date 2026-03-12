import { format } from 'date-fns'

export const vndCurrFormatter = (price: number) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price)

export const formatDate = (date: Date) => format(date, 'dd/MM/yyyy')
export const formatDateTime = (date: Date) => format(date, 'dd/MM/yyyy HH:mm')
