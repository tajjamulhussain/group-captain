import { createContext } from 'react'
import { eodContextType } from '@src/contexts/eodContext/eodContextType'

export const EodContext = createContext<eodContextType>({
  allEod: [],
  singleEod: null,
  eodForm: null,
  setEodForm: () => {},
  fetchSingleEod: async () => {},
  fetchAllEod: async () => {},
  createEod: async () => {},
  handleUpdateEod: async () => {},
  handleDeleteEod: async () => {},
})
