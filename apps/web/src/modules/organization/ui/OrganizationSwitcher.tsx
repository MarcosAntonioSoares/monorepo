'use client'

import { useState } from 'react'
import { Check, Plus, Loader2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { switchOrganization } from '../hooks/useSwitchOrganization'
import { CreateOrganizationForm } from './CreateOrganizationForm'

interface Organization {
  id: string
  name: string
  slug: string
}

export function OrganizationSwitcher() {
  const { data: orgs, isPending: isLoadingOrgs } = authClient.useListOrganizations() as { data: Organization[] | undefined; isPending: boolean }
  const [isLoading, setIsLoading] = useState(false)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [open, setOpen] = useState(false)

  const handleSwitch = async (orgId: string) => {
    setIsLoading(true)
    setOpen(false)
    try {
      await switchOrganization(orgId)
    } finally {
      setIsLoading(false)
    }
  }

  const activeOrgId = localStorage.getItem('activeOrgId')
  const activeOrg = orgs?.find((o) => o.id === activeOrgId)

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        disabled={isLoading}
        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-white rounded-md hover:bg-gray-800 transition-colors disabled:opacity-50"
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <span className="w-4 h-4 flex items-center justify-center bg-blue-600 rounded text-xs font-medium">
            {orgs?.length ?? 0}
          </span>
        )}
        <span className="truncate max-w-[120px]">
          {activeOrg?.name ?? 'Selecionar'}
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 w-64 bg-gray-800 border border-gray-700 rounded-lg shadow-xl z-50">
          <div className="p-2 max-h-64 overflow-y-auto">
            {isLoadingOrgs ? (
              <div className="p-4 text-center text-gray-400">
                <Loader2 className="w-5 h-5 animate-spin mx-auto" />
              </div>
            ) : (
              orgs?.map((org: Organization) => (
                <button
                  key={org.id}
                  onClick={() => handleSwitch(org.id)}
                  disabled={isLoading}
                  className="w-full flex items-center gap-3 px-3 py-2 text-left text-gray-300 hover:bg-gray-700 rounded-md disabled:opacity-50"
                >
                  <Check
                    className={`w-4 h-4 ${
                      org.id === activeOrgId
                        ? 'text-green-400'
                        : 'text-transparent'
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium">{org.name}</p>
                    <p className="text-xs text-gray-500 truncate">/{org.slug}</p>
                  </div>
                </button>
              ))
            )}
          </div>

          <div className="p-2 border-t border-gray-700">
            <button
              onClick={() => {
                setOpen(false)
                setIsCreateOpen(true)
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-left text-gray-300 hover:bg-gray-700 rounded-md"
            >
              <Plus className="w-4 h-4" />
              Nova organização
            </button>
          </div>
        </div>
      )}

      {isCreateOpen && (
        <CreateOrganizationForm onClose={() => setIsCreateOpen(false)} />
      )}
    </div>
  )
}