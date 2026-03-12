import { z } from 'zod'

const menuAvailableSchema = z
  .union([z.literal('available'), z.literal('out of stock'), z.boolean()])
  .transform((val) => val === 'available' || val === true)

export type MenuAvailable = z.infer<typeof menuAvailableSchema>

export const menuSchema = z.object({
  id: z.number(),
  name: z.string(),
  price: z.number(),
  description: z.string(),
  discount: z.number(),
  rating: z.number(),
  categoryId: z.number(),
  categoryName: z.string(),
  imageId: z.number(),
  imagePath: z.string(),
  isAvailable: z.boolean(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date(),
})
export type Menu = z.infer<typeof menuSchema>

export const menuListSchema = z.array(menuSchema)
