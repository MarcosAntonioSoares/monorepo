'use client'

import { useSession } from '@/lib/auth-client'

export default function DashboardPage() {
  const { data: session } = useSession()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <p className="text-gray-600">
          Bem-vindo, <span className="font-medium">{session?.user?.name}</span>
        </p>
        <p className="text-sm text-gray-500 mt-2">{session?.user?.email}</p>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-700">
          Conteúdo do dashboard coming soon...
        </p>
      </div>
    </div>
  )
}