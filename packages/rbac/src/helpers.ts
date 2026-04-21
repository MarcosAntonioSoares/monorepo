import { Action } from './actions'
import { Subject } from './subjects'
import { AppAbility } from './ability'

export function hasPermission(
  ability: AppAbility,
  action: Action,
  subject: Subject
): boolean {
  return ability.can(action, subject)
}

export function canOrThrow(
  ability: AppAbility,
  action: Action,
  subject: Subject
): void {
  if (!ability.can(action, subject)) {
    throw new Error(`Forbidden: cannot ${action} ${subject}`)
  }
}