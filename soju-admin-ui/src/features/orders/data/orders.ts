import { faker } from '@faker-js/faker'
import { formatDate } from '@/utils/helpers'

// Set a fixed seed for consistent data generation
faker.seed(67890)

export const orders = Array.from({ length: 500 }, () => {
  const itemCount = faker.number.int({ min: 1, max: 5 })

  const items = Array.from({ length: itemCount }).map(() => ({
    id: faker.number.int(),
    orderId: itemCount,
    menuItemId: itemCount,
    name: faker.commerce.productName(),
    date: formatDate(faker.date.recent()),
    quantity: faker.number.int({ min: 1, max: 5 }),
    price: Number(faker.commerce.price({ min: 20_000, max: 200_000 })),
    note: faker.lorem.sentence(),
  }))

  return {
    id: faker.number.int(),
    tableCode: `Table ${faker.number.int({ min: 1, max: 20 })}`,
    date: formatDate(faker.date.recent()),
    quantity: items.reduce((acc, cur) => acc + Number(cur.quantity), 0),
    price: items.reduce(
      (acc, cur) => acc + cur.price * Number(cur.quantity),
      0
    ),
    status: faker.helpers.arrayElement([
      'completed',
      'pending',
      'cancelled',
      'refunded',
    ]),
    notes: faker.lorem.sentence(),
    items,
  }
})
