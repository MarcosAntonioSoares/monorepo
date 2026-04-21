export type AuthUser = {
  id: string
  email: string
}

export type AuthMember = {
  role: 'OWNER' | 'ADMIN' | 'MEMBER'
  organizationId: string
}