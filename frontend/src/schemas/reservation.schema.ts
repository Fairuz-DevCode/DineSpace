import { extendZodWithOpenApi } from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'

extendZodWithOpenApi(z)

export const ReservationSchema = z
  .object({
    id: z.string().uuid(),
    customerName: z.string().min(2),
    guests: z.number().int().min(1).max(20),
    dateTime: z.string().datetime(),
    status: z.enum(['pending', 'confirmed', 'cancelled']),
  })
  .openapi('Reservation')

export const CreateReservationSchema = ReservationSchema.omit({
  id: true,
  status: true,
}).openapi('CreateReservation')

export type Reservation = z.infer<typeof ReservationSchema>
export type CreateReservationInput = z.infer<typeof CreateReservationSchema>
