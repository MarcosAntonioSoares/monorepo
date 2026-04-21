import { authClient } from '@/lib/auth-client'

export function useMembers() {
  const { data: org, isPending } = authClient.useActiveOrganization()

  return {
    members: org?.members ?? [],
    isPending,
  }
}