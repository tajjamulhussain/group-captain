import { createContext } from 'react'
import { CheckinContextType } from '@src/contexts/checkinContext/CheckinContextType'

export const CheckinContext = createContext<CheckinContextType>({
  id: null,
  allUsers: [],
  setAllUsers: () => {},
  fetchSingleRecord: async () => {},
  fetchAllRecord: async () => {},
  handleAddRecord: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
