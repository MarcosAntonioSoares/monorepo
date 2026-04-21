import {
  AbilityBuilder,
  createMongoAbility,
} from '@casl/ability'

import { Actions, Action } from './actions'
import { Subjects, Subject } from './subjects'
import { AuthUser, AuthMember } from './types'

export type AppAbility = ReturnType<typeof createMongoAbility>

export function defineAbilityFor(user: AuthUser, member: AuthMember) {
  const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility)

  switch (member.role) {
    case 'OWNER':
      can(Actions.Manage, Subjects.All)
      break

    case 'ADMIN':
      can(Actions.Read, Subjects.AuditLog)
      can(Actions.Read, Subjects.User)
      can(Actions.Create, Subjects.Member)
      can(Actions.Read, Subjects.Member)
      can(Actions.Delete, Subjects.Member)
      can(Actions.Read, Subjects.Organization)
      can(Actions.Update, Subjects.Organization)
      break

    case 'MEMBER':
      can(Actions.Read, Subjects.Organization)
      can(Actions.Read, Subjects.User, { id: user.id })
      break
  }

  return build()
}