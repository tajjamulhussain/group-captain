import { ReactNode } from 'react'

export interface CheckinData {
  data: any
}
export interface CheckinContextType {
  id: number | null
  handleAddRecord: (endpoint: string) => void
  fetchSingleRecord: (endpoint: string) => void
  handleUpdateRecord: (endpoint: string, data: any) => void
  fetchAllRecord: (endpoint: string) => void
  handleDeleteRecord: (id: number) => void
}

export interface CheckinProviderProps {
  children: ReactNode
}
