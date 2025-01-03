import { createContext } from 'react'
import { CheckinContextType } from '@src/contexts/checkinContext/CheckinContextType'

export const CheckinContext = createContext<CheckinContextType>({
  allUsers: [],
  setAllUsers: () => {},
  userData: [],
  fetchSingleRecord: async () => {},
  fetchAllRecord: async () => {},
  handleAddRecord: async () => {},
  createUser: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
