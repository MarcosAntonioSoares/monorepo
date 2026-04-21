import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import { organization, admin } from 'better-auth/plugins'
import { dash } from '@better-auth/infra'
import { db } from '@repo/database'

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: 'postgresql' }),
  plugins: [organization(), admin()],
  session: {
    cookieCache: { enabled: true, maxAge: 60 * 5 },
  },
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [
    process.env.CORS_ORIGIN!,
    'http://localhost:3001',  // ← fixo para debug
    'http://localhost:3002',  // ← própria API também
  ],
  emailAndPassword: { enabled: true },
})

export type Session = typeof auth.$Infer.Session
export type User = typeof auth.$Infer.Session.user