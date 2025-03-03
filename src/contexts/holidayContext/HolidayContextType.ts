import { ReactNode } from 'react'

export interface holidayDataType {
  id: number
  name: string
  description: string
  date: string
}
export interface holidayContextType {
  holidayHistory: holidayDataType[]
  handleAddHoliday: (endpoint: string, data?: any) => void
  fetchSingleRecord: (endpoint: string) => void
  handleUpdateHoliday: (endpoint: string, data?: any) => void
  fetchAllHolidayRecord: (endpoint: string) => void
  handleDeleteHoliday: (id: any) => void
}
export interface holidayProviderProps {
  children: ReactNode
}
