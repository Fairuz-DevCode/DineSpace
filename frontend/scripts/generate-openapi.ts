import fs from 'node:fs'
import path from 'node:path'
import {
  OpenApiGeneratorV3,
  OpenAPIRegistry,
} from '@asteasolutions/zod-to-openapi'
import { z } from 'zod'
import {
  CreateReservationSchema,
  ReservationSchema,
} from '../src/schemas/reservation.schema'

const registry = new OpenAPIRegistry()

registry.register('Reservation', ReservationSchema)
registry.register('CreateReservation', CreateReservationSchema)

registry.registerPath({
  method: 'get',
  path: '/api/reservations',
  summary: 'List reservations',
  responses: {
    200: {
      description: 'List of reservations',
      content: {
        'application/json': {
          schema: z.array(ReservationSchema),
        },
      },
    },
  },
})

registry.registerPath({
  method: 'post',
  path: '/api/reservations',
  summary: 'Create a reservation',
  request: {
    body: {
      content: {
        'application/json': {
          schema: CreateReservationSchema,
        },
      },
    },
  },
  responses: {
    201: {
      description: 'Created reservation',
      content: {
        'application/json': {
          schema: ReservationSchema,
        },
      },
    },
  },
})

const generator = new OpenApiGeneratorV3(registry.definitions)
const document = generator.generateDocument({
  openapi: '3.0.3',
  info: {
    title: 'Dine Space API',
    version: '1.0.0',
  },
})

const outputPath = path.resolve(
  import.meta.dirname,
  '../../shared/openapi.json',
)
fs.mkdirSync(path.dirname(outputPath), { recursive: true })
fs.writeFileSync(outputPath, JSON.stringify(document, null, 2) + '\n')

console.log(`OpenAPI spec generated at ${outputPath}`)
