import { useEffect } from 'react'
import { useRoles } from '@src/hooks/useRoles'

export const determineRole = (userRoles: string[]): string | null => {
  const { roles, fetchAllRoles } = useRoles()

  useEffect(() => {
    fetchAllRoles('roles')
  }, [])

  // Assuming roles is an array of objects with a `name` property
  return roles.find((role) => userRoles.includes(role.name))?.name || null
}

// const rolesToCheck = ['admin', 'manager', 'team_lead', 'hr_manager', 'employee', 'account_manager']
