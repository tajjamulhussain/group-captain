import { createContext } from 'react'
import { CheckinContextType, userDataType } from '@src/contexts/checkinContext/CheckinContextType'

const defaultUserData: userDataType = {
  id: null,
  employeeId: null,
  cnicNumber: '',
  firstName: '',
  lastName: '',
  email: '',
  profilePic: '',
  phone: null,
  designation: '',
  isCheckInEnabled: null,
  role: '',
}

export const CheckinContext = createContext<CheckinContextType>({
  allUsers: [],
  leaveData: [],
  setAllUsers: () => {},
  userData: defaultUserData,
  fetchSingleRecord: async () => {},
  fetchAllRecord: async () => {},
  handleAddRecord: async () => {},
  createUser: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
