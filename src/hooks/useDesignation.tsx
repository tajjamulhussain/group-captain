import { useContext } from 'react'
import { DesignationContext } from '@src/contexts/designantionContext/DesignationContext'

export const useDesignation = () => {
  const context = useContext(DesignationContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
