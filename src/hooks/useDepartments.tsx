import { useContext } from 'react'
import { DepartmentContext } from '@src/contexts/departmentContext/DepartmentContext'

export const useDepartments = () => {
  const context = useContext(DepartmentContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
