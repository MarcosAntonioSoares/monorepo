'use client'
import { LayoutDashboard, LogOut, Users } from 'lucide-react'
import { signOut, useSession } from '@/lib/auth-client'
import { OrganizationSwitcher } from '@/modules/organization/ui/OrganizationSwitcher'

export default function AppLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session } = useSession()

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 border-b border-gray-800">
          <h2 className="text-xl font-bold">App</h2>
        </div>

        <div className="px-4 py-2 border-b border-gray-800">
          <OrganizationSwitcher />
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <a
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-800"
          >
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </a>
          <a
            href="/organization"
            className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-gray-800"
          >
            <Users className="w-5 h-5" />
            Organização
          </a>
        </nav>

        <div className="p-4 border-t border-gray-800">
          <div className="mb-4">
            <p className="text-sm text-gray-400">Logado como</p>
            <p className="font-medium truncate">{session?.user?.email}</p>
          </div>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 w-full px-3 py-2 text-left rounded-md hover:bg-gray-800 text-red-400"
          >
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  )
}