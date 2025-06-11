import { useContext } from 'react'
import { PerformanceContext } from '@src/contexts/performanceContext/PerformanceContext'

export const usePerformance = () => {
  const context = useContext(PerformanceContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
