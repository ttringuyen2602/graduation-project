import { faker } from '@faker-js/faker'

// Set a fixed seed for consistent data generation
faker.seed(67890)

export const categories = Array.from({ length: 500 }, () => {
  const adjective = faker.food.adjective()
  const description = faker.food.description()
  return {
    id: faker.string.uuid(),
    name: adjective,
    description,
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  }
})
