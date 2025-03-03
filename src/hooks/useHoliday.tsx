import { useContext } from 'react'
import { HolidayContext } from '@src/contexts/holidayContext/HolidayContext'

export const useHoliday = () => {
  const context = useContext(HolidayContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
