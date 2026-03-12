import { z } from 'zod'

const userStatusSchema = z.union([
  z.literal('ACTIVE'),
  z.literal('INACTIVE'),
  z.literal('INVITED'),
  z.literal('SUSPENDED'),
])
export type UserStatus = z.infer<typeof userStatusSchema>

const userRoleSchema = z.union([
  z.literal(import.meta.env.VITE_POWER_ROLE),
  z.literal('ADMIN'),
  z.literal('CASHIER'),
  z.literal('MANAGER'),
  z.literal('STAFF'),
])
export type UserRole = z.infer<typeof userRoleSchema>

const userSchema = z.object({
  userId: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  username: z.string(),
  email: z.string(),
  phoneNumber: z.string(),
  status: userStatusSchema,
  roleId: z.number(),
  roleName: userRoleSchema,
  createdAt: z.coerce.date(),
  // updatedAt: z.coerce.date(),
})
export type User = z.infer<typeof userSchema>

export const userListSchema = z.array(userSchema)
