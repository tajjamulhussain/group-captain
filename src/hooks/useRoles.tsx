import { useContext } from 'react'
import { RolesContext } from '@src/contexts/rolesContext/RolesContext'

export const useRoles = () => {
  const context = useContext(RolesContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
