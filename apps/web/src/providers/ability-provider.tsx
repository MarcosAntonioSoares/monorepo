'use client'

import { createContext, useContext, ReactNode } from 'react'
import { defineAbilityFor, AppAbility, AuthUser, AuthMember } from '@repo/rbac'
import { useSession } from '@/lib/auth-client'

type AbilityContextType = AppAbility

const AbilityContext = createContext<AbilityContextType | null>(null)

export function AbilityProvider({ children }: { children: ReactNode }) {
  const { data: session, isPending } = useSession()

  let ability: AppAbility

  if (isPending || !session?.user) {
    ability = defineAbilityFor(
      { id: '', email: '' },
      { role: 'MEMBER', organizationId: '' }
    )
  } else {
    const user: AuthUser = {
      id: session.user.id,
      email: session.user.email,
    }

    const activeMember: AuthMember | null = session.session?.activeOrganizationId
      ? {
          role: 'MEMBER' as const,
          organizationId: session.session.activeOrganizationId,
        }
      : null

    if (activeMember) {
      ability = defineAbilityFor(user, activeMember)
    } else {
      ability = defineAbilityFor(
        { id: '', email: '' },
        { role: 'MEMBER', organizationId: '' }
      )
    }
  }

  return (
    <AbilityContext.Provider value={ability}>
      {children}
    </AbilityContext.Provider>
  )
}

export function useAbility(): AppAbility {
  const ability = useContext(AbilityContext)
  if (!ability) {
    throw new Error('useAbility must be used within an AbilityProvider')
  }
  return ability
}

export function Can({
  action,
  subject,
  fallback = null,
  children,
}: {
  action: string
  subject: string
  fallback?: ReactNode
  children: ReactNode
}) {
  const ability = useAbility()

  if (ability.can(action as any, subject as any)) {
    return <>{children}</>
  }

  return <>{fallback}</>
}