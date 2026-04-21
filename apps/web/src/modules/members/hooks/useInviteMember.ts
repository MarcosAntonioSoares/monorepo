import { authClient } from '@/lib/auth-client'
import { queryClient } from '@/lib/query-client'

export async function inviteMember({
  email,
  role,
  organizationId,
}: {
  email: string
  role: 'admin' | 'member'
  organizationId: string
}) {
  const result = await authClient.organization.inviteMember({
    email,
    role,
    organizationId,
  })
  await queryClient.invalidateQueries({ queryKey: ['activeOrganization'] })
  return result
}