import { createContext } from 'react'
import { CheckinContextType, userDataType } from '@src/contexts/checkinContext/CheckinContextType'
import { initialFormData } from '@src/contexts/checkinContext/initialData'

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
  formData: initialFormData,
  setFormData: () => {},
  fetchSingleRecord: async () => {},
  fetchAllRecord: async () => {},
  handleAddRecord: async () => {},
  createUser: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
