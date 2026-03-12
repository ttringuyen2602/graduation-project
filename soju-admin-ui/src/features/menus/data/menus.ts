import { faker } from '@faker-js/faker'

// Set a fixed seed for consistent data generation
faker.seed(67890)

export const menus = Array.from({ length: 500 }, () => {
  const id = faker.string.uuid()
  const dish = faker.food.dish()
  const price = faker.commerce.price({ min: 80000, max: 1500000, dec: 0 })
  const description = faker.food.description()
  const adjective = faker.food.adjective()
  const image = faker.image.avatar()

  return {
    id,
    name: dish,
    price,
    description,
    menuId: id,
    menuName: adjective,
    imageId: id,
    imagePath: image,
    isAvailable: faker.datatype.boolean(),
    createdAt: faker.date.past(),
    updatedAt: faker.date.recent(),
  }
})
