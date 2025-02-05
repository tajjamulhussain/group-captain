import { useContext } from 'react'
import { PermissionContext } from '@src/contexts/permissionContext/PermissionContext'

export const usePermission = () => {
  const context = useContext(PermissionContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
