import { FastifyRequest, FastifyReply } from 'fastify'
import { auth } from '../lib/auth'

export async function organizationGuard(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const orgId = request.headers['x-organization-id'] as string | undefined

  if (!orgId) {
    return reply.status(400).send({ error: 'x-organization-id header required' })
  }

  const org = await auth.api.getFullOrganization({
    headers: request.headers as any,
    query: { organizationId: orgId },
  })

  if (!org) {
    return reply.status(403).send({ error: 'Forbidden' })
  }

  const member = org.members.find((m: any) => m.userId === request.user.id)

  if (!member) {
    return reply.status(403).send({ error: 'Forbidden' })
  }

  request.organizationId = orgId
  request.memberRole = member.role.toUpperCase() as 'OWNER' | 'ADMIN' | 'MEMBER'
}