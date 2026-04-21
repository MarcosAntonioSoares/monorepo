export const Subjects = {
  All:          'all',
  Organization: 'Organization',
  Member:       'Member',
  User:         'User',
  AuditLog:     'AuditLog',
} as const

export type Subject = typeof Subjects[keyof typeof Subjects]