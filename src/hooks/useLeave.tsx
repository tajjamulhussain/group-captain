import { useContext } from 'react'
import { LeaveContext } from '@src/contexts/leaveContext/LeaveContext'

export const useLeave = () => {
  const context = useContext(LeaveContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
