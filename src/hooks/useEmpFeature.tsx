import { useContext } from 'react'
import { EmpFeatureContext } from '@src/contexts/empFeatureContext/EmpFeatureContext'

export const useEmpFeature = () => {
  const context = useContext(EmpFeatureContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
