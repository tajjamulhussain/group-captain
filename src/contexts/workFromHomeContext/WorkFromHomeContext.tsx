import { createContext } from 'react'
import { WorkFromHomeContextType } from '@src/contexts/workFromHomeContext/WorkFromHomeContextType'

export const WorkFromHomeContext = createContext<WorkFromHomeContextType>({
  leaveHistory: [],
  workFromHome: [],
  handleAddRecord: async () => {},
  fetchAllLeaveRecord: async () => {},
  handleUpdateRecord: async () => {},
})
