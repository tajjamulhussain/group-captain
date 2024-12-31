import { ReactNode } from 'react'

export interface CheckoutData {
  data: number
}
export interface CheckoutContextType {
  id: number | null
  handleAddRecords: (endpoint: string, data: number) => void
  fetchSingleRecord: (endpoint: string) => void
  handleUpdateRecord: (endpoint: string, data: number) => void
  fetchAllRecord: (endpoint: string) => void
  handleDeleteRecord: (id: number) => void
}

export interface CheckoutProviderProps {
  children: ReactNode
}
