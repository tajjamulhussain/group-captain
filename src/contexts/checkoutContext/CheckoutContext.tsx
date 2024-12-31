import { createContext } from 'react'
import { CheckoutContextType } from '@src/contexts/checkoutContext/CheckoutContextType'

export const CheckoutContext = createContext<CheckoutContextType>({
  id: null,
  fetchSingleRecord: async () => {},
  fetchAllRecord: async () => {},
  handleAddRecords: async () => {},
  handleUpdateRecord: async () => {},
  handleDeleteRecord: async () => {},
})
