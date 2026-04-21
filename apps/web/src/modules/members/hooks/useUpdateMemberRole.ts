import { authClient } from '@/lib/auth-client'
import { queryClient } from '@/lib/query-client'

export async function updateMemberRole({
  memberId,
  role,
}: {
  memberId: string
  role: 'admin' | 'member'
}) {
  const result = await authClient.organization.updateMemberRole({
    memberId,
    role,
  })
  await queryClient.invalidateQueries({ queryKey: ['activeOrganization'] })
  return result
}