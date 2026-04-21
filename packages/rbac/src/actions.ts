export const Actions = {
  Manage: 'manage',
  Create: 'create',
  Read:   'read',
  Update: 'update',
  Delete: 'delete',
} as const

export type Action = typeof Actions[keyof typeof Actions]