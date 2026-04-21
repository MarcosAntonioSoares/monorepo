import { QueryProvider } from '@/providers/query-provider'
import { AbilityProvider } from '@/providers/ability-provider'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        <QueryProvider>
          <AbilityProvider>
            {children}
          </AbilityProvider>
        </QueryProvider>
      </body>
    </html>
  )
}