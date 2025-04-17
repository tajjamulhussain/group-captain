import { createContext } from 'react'
import { CheckinContextType } from '@src/contexts/checkinContext/CheckinContextType'
import { initialFormData } from '@src/contexts/checkinContext/initialData'

export const CheckinContext = createContext<CheckinContextType>({
  allUsers: [],
  userResponse: null,
  setAllUsers: () => {},
  userData: null,
  formData: initialFormData,
  setFormData: () => {},
  pagination: null,
  history: null,
  fetchSingleRecord: async () => {},
  fetchHistory: async () => {},
  fetchAllRecord: async () => {},
  handleAddRecord: async () => {},
  createUser: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
