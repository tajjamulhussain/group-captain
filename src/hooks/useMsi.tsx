import { useContext } from 'react'
import { MsiContext } from '@src/contexts/msiContext/MsiContext'

export const useMsi = () => {
  const context = useContext(MsiContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
