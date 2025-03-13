import { createContext } from 'react'
import { MsiContextype } from '@src/contexts/msiContext/MsiContextType'

export const MsiContext = createContext<MsiContextype>({
  MsiRecord: [],
  singleMsi: undefined,
  msiForm: null,
  setMsiForm: () => {},
  fetchSingleMsiRecord: async () => {},
  fetchAllMsiRecord: async () => {},
  fetchAllMsiIds: async () => {},
  allEmployeesId: null,
  handleAddMsiRecord: async () => {},
  handleUpdateMsiRecord: async () => {},
  handleDeleteMsiRecord: async () => {},
})
