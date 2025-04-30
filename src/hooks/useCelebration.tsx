import { useContext } from 'react'
import { CelebrationContext } from '@src/contexts/celebrationContext/CelebrationContext'

export const useCelebration = () => {
  const context = useContext(CelebrationContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
