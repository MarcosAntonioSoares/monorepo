import { authClient } from '@/lib/auth-client'
import { queryClient } from '@/lib/query-client'

export async function switchOrganization(organizationId: string) {
  await authClient.organization.setActive({ organizationId })
  localStorage.setItem('activeOrgId', organizationId)
  queryClient.clear()
  window.location.reload()
}