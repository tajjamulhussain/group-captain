import { createContext } from 'react'
import { holidayContextType } from '@src/contexts/holidayContext/HolidayContextType'

export const HolidayContext = createContext<holidayContextType>({
  holidayHistory: [],
  fetchSingleRecord: async () => {},
  fetchAllHolidayRecord: async () => {},
  handleAddHoliday: async () => {},
  handleUpdateHoliday: async () => {},
  handleDeleteHoliday: async () => {},
})
