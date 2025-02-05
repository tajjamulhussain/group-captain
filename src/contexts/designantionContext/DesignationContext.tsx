import { createContext } from 'react'
import { designationContextType } from '@src/contexts/designantionContext/designationContextType'

export const DesignationContext = createContext<designationContextType>({
  designation: [],
  fetchDesignation: async () => {},
  fetchAllDesignation: async () => {},
  createDesignation: async () => {},
  handleUpdateDesignation: async () => {},
  handleDeleteDesignation: async () => {},
})
