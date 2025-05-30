import { createContext } from 'react'
import { EmpFeatureContextType } from './empFeatureContextType'

export const EmpFeatureContext = createContext<EmpFeatureContextType>({
  empFeature: [],
  singlEmpFeature: null,
  fetchEmpFeature: async () => {},
  fetchAllEmpFeature: async () => {},
  createEmpFeature: async () => {},
  handleUpdateEmpFeature: async () => {},
  handleDeleteEmpFeature: async () => {},
})
