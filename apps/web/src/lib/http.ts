import ky from 'ky'

function getActiveOrgId(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('activeOrgId')
}

export const api = ky.create({
  prefixUrl: process.env.NEXT_PUBLIC_API_URL,
  credentials: 'include',
  hooks: {
    beforeRequest: [
      (request) => {
        const orgId = getActiveOrgId()
        if (orgId) {
          request.headers.set('x-organization-id', orgId)
        }
      },
    ],
    beforeError: [
      async (error) => {
        const { response } = error
        try {
          const body = (await response.json()) as { error?: string }
          error.message = body.error ?? 'Erro desconhecido'
        } catch { /* empty */ }
        return error
      },
    ],
  },
})