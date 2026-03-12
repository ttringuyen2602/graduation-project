import { faker } from '@faker-js/faker'
import { formatDate } from '@/utils/helpers'

// Set a fixed seed for consistent data generation
faker.seed(67890)

export const invoices = Array.from({ length: 500 }, () => {
  const statuses = ['unpaid', 'cash', 'momo', 'bank_transfer'] as const

  const itemCount = faker.number.int({ min: 1, max: 5 })

  const items = Array.from({ length: itemCount }).map(() => {
    const quantity = faker.number.int({ min: 1, max: 5 })
    const price = faker.number.int({ min: 20000, max: 200000 })
    const total = price * quantity

    return {
      id: faker.number.int(),
      invoiceId: faker.number.int(),
      menuItemId: faker.number.int(),
      name: faker.commerce.productName(),
      quantity,
      price,
      total,
    }
  })

  const subTotal = items.reduce((sum, item) => sum + item.total, 0)
  const discount = faker.number.int({ min: 0, max: 50 }) // up to 50% discount
  const total = subTotal - (subTotal * discount) / 100

  return {
    id: faker.number.int(),
    orderId: faker.number.int(),
    tableCode: `Table ${faker.number.int({ min: 1, max: 20 })}`,
    createdAt: formatDate(faker.date.recent()),
    subTotal,
    discount,
    total,
    quantity: items.reduce((acc, cur) => acc + Number(cur.quantity), 0),
    status: faker.helpers.arrayElement(statuses),
    items,
  }
})
