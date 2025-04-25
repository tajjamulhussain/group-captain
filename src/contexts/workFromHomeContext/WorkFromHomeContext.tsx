import { createContext } from 'react'
import { WorkFromHomeContextType } from '@src/contexts/workFromHomeContext/WorkFromHomeContextType'

export const WorkFromHomeContext = createContext<WorkFromHomeContextType>({
  wfhHistory: [],
  workFromHome: [],
  pagination: null,
  handleAddRecord: async () => {},
  fetchAllRecord: async () => {},
  fetchSingleRecord: async () => {},
  handleUpdateRecord: async () => {},
})
