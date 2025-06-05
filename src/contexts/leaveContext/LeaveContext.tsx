import { createContext } from 'react'
import { LeaveContextType } from '@src/contexts/leaveContext/LeaveContextType'

export const LeaveContext = createContext<LeaveContextType>({
  leaveHistory: [],
  allLeaveHistory: [],
  approvedLeaves: [],
  myLeaves: [],
  userHistory: [],
  pagination: null,
  singleLeave: null,
  fetchSingleRecord: async () => {},
  fetchUsersLeaveRecords: async () => {},
  fetchAllLeaveRecord: async () => {},
  handleAddRecord: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
