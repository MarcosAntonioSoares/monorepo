import { AuthUser, AuthMember, defineAbilityFor, Action, Subject } from '@repo/rbac'

export function permissionGuard(action: Action, subject: Subject) {
  return function guard(request: {
    user: { id: string; email: string }
    memberRole: 'OWNER' | 'ADMIN' | 'MEMBER'
    organizationId: string
  }) {
    const authUser: AuthUser = {
      id: request.user.id,
      email: request.user.email,
    }

    const authMember: AuthMember = {
      role: request.memberRole,
      organizationId: request.organizationId,
    }

    const ability = defineAbilityFor(authUser, authMember)

    return ability.can(action, subject)
  }
}