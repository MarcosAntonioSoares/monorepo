interface MemberRoleBadgeProps {
  role: 'owner' | 'admin' | 'member'
}

const roleStyles = {
  owner: 'bg-purple-900/50 text-purple-200 border-purple-700',
  admin: 'bg-blue-900/50 text-blue-200 border-blue-700',
  member: 'bg-gray-700 text-gray-300 border-gray-600',
}

const roleLabels = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Member',
}

export function MemberRoleBadge({ role }: MemberRoleBadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-medium rounded border ${roleStyles[role]}`}
    >
      {roleLabels[role]}
    </span>
  )
}