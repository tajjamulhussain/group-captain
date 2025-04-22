import { useContext } from 'react'
import { WorkFromHomeContext } from '@src/contexts/workFromHomeContext/WorkFromHomeContext'

export const useWorkFromHome = () => {
  const context = useContext(WorkFromHomeContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
