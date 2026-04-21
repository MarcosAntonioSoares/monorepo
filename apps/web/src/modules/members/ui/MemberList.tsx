'use client'

import { useState } from 'react'
import { MoreVertical, UserMinus, Shield, User, Loader2 } from 'lucide-react'
import { authClient } from '@/lib/auth-client'
import { useMembers } from '../hooks/useMembers'
import { updateMemberRole } from '../hooks/useUpdateMemberRole'
import { MemberRoleBadge } from './MemberRoleBadge'
import { InviteMemberForm } from './InviteMemberForm'

interface MemberListProps {
  organizationId: string
}

interface Member {
  id: string
  userId: string
  role: 'owner' | 'admin' | 'member'
  user?: {
    id: string
    name: string | null
    email: string
  }
}

export function MemberList({ organizationId }: MemberListProps) {
  const { members, isPending } = useMembers() as { members: Member[]; isPending: boolean }
  const [isLoading, setIsLoading] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [isInviteOpen, setIsInviteOpen] = useState(false)

  const currentUserId = authClient.session?.user?.id as string | undefined

  const canManageMembers = members.some(
    (m: Member) => m.userId === currentUserId && (m.role === 'owner' || m.role === 'admin')
  )

  const handleRemove = async (memberId: string) => {
    setIsLoading(true)
    try {
      await authClient.organization.removeMember({ memberIdOrEmail: memberId })
    } finally {
      setIsLoading(false)
      setOpenMenu(null)
    }
  }

  const handleRoleChange = async (memberId: string, role: 'admin' | 'member') => {
    setIsLoading(true)
    try {
      await updateMemberRole({ memberId, role })
    } finally {
      setIsLoading(false)
      setOpenMenu(null)
    }
  }

  if (isPending) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin text-gray-400" />
      </div>
    )
  }

  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden">
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        <h3 className="font-semibold">Membros ({members.length})</h3>
        {canManageMembers && (
          <button
            onClick={() => setIsInviteOpen(true)}
            className="px-3 py-1.5 text-sm bg-blue-600 hover:bg-blue-700 rounded-md"
          >
            Convidar
          </button>
        )}
      </div>

      <div className="divide-y divide-gray-700">
        {members.map((member: Member) => (
          <div
            key={member.id}
            className="p-4 flex items-center justify-between hover:bg-gray-700/50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-sm font-medium">
                {member.user?.name?.[0]?.toUpperCase() ?? member.user?.email[0].toUpperCase()}
              </div>
              <div>
                <p className="font-medium">
                  {member.user?.name ?? member.user?.email}
                </p>
                <p className="text-sm text-gray-400">{member.user?.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MemberRoleBadge role={member.role} />

              {canManageMembers && member.role !== 'owner' && (
                <div className="relative">
                  <button
                    onClick={() =>
                      setOpenMenu(openMenu === member.id ? null : member.id)
                    }
                    disabled={isLoading}
                    className="p-2 text-gray-400 hover:text-white rounded-md hover:bg-gray-700 disabled:opacity-50"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>

                  {openMenu === member.id && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-gray-700 border border-gray-600 rounded-lg shadow-xl z-10">
                      {member.role === 'member' ? (
                        <button
                          onClick={() => handleRoleChange(member.id, 'admin')}
                          disabled={isLoading}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-600 rounded-t-lg"
                        >
                          <Shield className="w-4 h-4" />
                          Tornar admin
                        </button>
                      ) : (
                        <button
                          onClick={() => handleRoleChange(member.id, 'member')}
                          disabled={isLoading}
                          className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm hover:bg-gray-600 rounded-t-lg"
                        >
                          <User className="w-4 h-4" />
                          Tornar membro
                        </button>
                      )}
                      <button
                        onClick={() => handleRemove(member.id)}
                        disabled={isLoading}
                        className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm text-red-400 hover:bg-gray-600 rounded-b-lg"
                      >
                        <UserMinus className="w-4 h-4" />
                        Remover
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {isInviteOpen && (
        <InviteMemberForm
          organizationId={organizationId}
          onClose={() => setIsInviteOpen(false)}
        />
      )}
    </div>
  )
}