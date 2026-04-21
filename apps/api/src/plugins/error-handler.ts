import { FastifyPluginAsync, FastifyError, FastifyRequest, FastifyReply } from 'fastify'
import { ZodError } from 'zod'

export const errorHandler: FastifyPluginAsync = async (fastify) => {
  fastify.setErrorHandler(async (error: Error, request: FastifyRequest, reply: FastifyReply) => {
    if (error instanceof ZodError) {
      const errors = error.issues.map((err) => ({
        path: err.path.join('.'),
        message: err.message,
      }))
      return reply.status(400).send({ error: 'Validation error', errors })
    }

    const statusCode = (error as FastifyError).statusCode

    if (statusCode) {
      return reply.status(statusCode).send({
        error: error.message,
      })
    }

    if (process.env.NODE_ENV === 'production') {
      return reply.status(500).send({ error: 'Internal server error' })
    }

    return reply.status(500).send({
      error: error.message,
      stack: error.stack,
    })
  })
}