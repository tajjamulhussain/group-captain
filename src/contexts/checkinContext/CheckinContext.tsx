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
  roles: [],
}

export const CheckinContext = createContext<CheckinContextType>({
  allUsers: [],
  userResponse: null,
  setAllUsers: () => {},
  teamLeadState: null,
  setTeamLeadState: () => {},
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
