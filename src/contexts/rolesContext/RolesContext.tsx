import { createContext } from 'react'
import { rolesContextType } from '@src/contexts/rolesContext/rolesContextType'

export const RolesContext = createContext<rolesContextType>({
  roles: [],
  fetchRoles: async () => {},
  fetchAllRoles: async () => {},
  createRoles: async () => {},
  handleUpdateRoles: async () => {},
  handleDeleteRoles: async () => {},
})
