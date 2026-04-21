'use client'

import { useActiveOrg } from '@/modules/organization/hooks/useActiveOrg'
import { MemberList } from '@/modules/members/ui/MemberList'
import { Can, useAbility } from '@/providers/ability-provider'
import { Loader2 } from 'lucide-react'

export default function OrganizationPage() {
  const { org, isPending } = useActiveOrg()
  const ability = useAbility()

  if (isPending) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
      </div>
    )
  }

  if (!org) {
    return (
      <div className="p-8 text-center text-gray-400">
        Nenhuma organização selecionada
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{org.name}</h1>
        <p className="text-gray-400 mt-1">/{org.slug}</p>
      </div>

      <Can action="read" subject="Member">
        <MemberList organizationId={org.id} />
      </Can>
    </div>
  )
}