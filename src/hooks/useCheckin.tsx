import { useContext } from 'react'
import { CheckinContext } from '@src/contexts/checkinContext/CheckinContext'

export const useCheckin = () => {
  const context = useContext(CheckinContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
