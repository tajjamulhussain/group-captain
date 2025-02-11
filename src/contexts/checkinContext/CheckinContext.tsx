import { createContext } from 'react'
import { CheckinContextType } from '@src/contexts/checkinContext/CheckinContextType'
import { initialFormData } from '@src/contexts/checkinContext/initialData'

// const defaultUserData: userDataType = {
//   id: null,
//   employee_id: null,
//   department_id: 0,
//   employee_Id: null,
//   joining_date: null,
//   cnic_number: '',
//   first_name: '',
//   last_name: '',
//   email: '',
//   profile_pic: '',
//   phone: '',
//   designation: '',
//   is_check_in_enabled: null,
//   leave_balance: 0,
//   employee_status: '',
//   last_date: '',
// }

export const CheckinContext = createContext<CheckinContextType>({
  allUsers: [],
  userResponse: null,
  setAllUsers: () => {},
  userData: null,
  formData: initialFormData,
  setFormData: () => {},
  history: null,
  fetchSingleRecord: async () => {},
  fetchHistory: async () => {},
  fetchAllRecord: async () => {},
  handleAddRecord: async () => {},
  createUser: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
