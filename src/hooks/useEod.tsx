import { useContext } from 'react'
import { EodContext } from '@src/contexts/eodContext/EodContext'

export const useEod = () => {
  const context = useContext(EodContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
