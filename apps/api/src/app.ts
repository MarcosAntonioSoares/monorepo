import Fastify from 'fastify'
import cors, { fastifyCors } from '@fastify/cors'
import cookie from '@fastify/cookie'
import { auth } from './lib/auth'
import { errorHandler } from './plugins/error-handler'
import authenticate from './middleware/authenticate'
import { fromNodeHeaders } from 'better-auth/node'

export async function buildApp() {
  const fastify = Fastify({
    logger: true,
  })

  await fastify.register(fastifyCors, {
    origin: process.env.CORS_ORIGIN || "http://localhost:3001",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With"
    ],
    credentials: true,
    maxAge: 86400
  })

  await fastify.register(cookie, {
    secret: process.env.BETTER_AUTH_SECRET,
  })

  await fastify.register(errorHandler)

  await fastify.register(authenticate)


  fastify.route({
    method: ['GET', 'POST'],
    url: '/api/auth/*',
    async handler(request, reply) {
      try {
        const url = new URL(request.url, `http://${request.headers.host}`)
        const headers = fromNodeHeaders(request.headers)

        if (!headers.get('origin') && process.env.CORS_ORIGIN) {
          headers.set('origin', process.env.CORS_ORIGIN)
        }


        const req = new Request(url.toString(), {
          method: request.method,
          headers,
          ...(request.body ? { body: JSON.stringify(request.body) } : {}),
        })

        const response = await auth.handler(req)

        const responseText = await response.text()

        reply.status(response.status)
        response.headers.forEach((value, key) => reply.header(key, value))
        return reply.send(responseText || null)
      } catch (error) {
        fastify.log.error(error as Error, 'Authentication Error')
        return reply.status(500).send({
          error: 'Internal authentication error',
          code: 'AUTH_FAILURE',
        })
      }
    }
  })

  fastify.get('/health', async () => {
    return { status: 'ok', timestamp: new Date() }
  })



  return fastify
}