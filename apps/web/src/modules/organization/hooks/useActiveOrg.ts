import { useEffect } from 'react'
import { authClient } from '@/lib/auth-client'

export function useActiveOrg() {
  const { data: org, isPending } = authClient.useActiveOrganization()

  useEffect(() => {
    if (org?.id) {
      localStorage.setItem('activeOrgId', org.id)
    }
  }, [org?.id])

  return { org, isPending }
}