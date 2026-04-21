import { FastifyPluginAsync } from 'fastify'
import fp from 'fastify-plugin'
import { auth, Session } from '../lib/auth'

declare module 'fastify' {
  interface FastifyRequest {
    user: {
      id: string
      email: string
      name: string | null
    }
    session: Session
    organizationId: string
    memberRole: 'OWNER' | 'ADMIN' | 'MEMBER'
  }
}

const authenticate: FastifyPluginAsync = async (fastify) => {
  fastify.addHook('preHandler', async (request, reply) => {
    if (request.url.startsWith('/api/auth')) {
      return
    }

    const session = await auth.api.getSession({ headers: request.headers as any })

    if (!session) {
      return reply.status(401).send({ error: 'Unauthorized' })
    }

    request.user = {
      id: session.user.id,
      email: session.user.email,
      name: session.user.name,
    }
    request.session = session
  })
}

export default fp(authenticate, {
  name: 'authenticate',
  encapsulate: false,
})