import { createContext } from 'react'
import { permissionContextType } from '@src/contexts/permissionContext/permissionContextType'

export const PermissionContext = createContext<permissionContextType>({
  permissions: [],
  permissionById: null,
  fetchPermission: async () => {},
  fetchAllPermissions: async () => {},
  createPermission: async () => {},
  handleUpdatePermission: async () => {},
  handleDeletePermission: async () => {},
})
