import { createContext } from 'react'
import { eodContextType } from '@src/contexts/eodContext/eodContextType'
import { initialData } from './initialData'

export const EodContext = createContext<eodContextType>({
  allEod: [],
  singleEod: null,
  eodForm: initialData,
  setEodForm: () => {},
  fetchSingleEod: async () => {},
  fetchAllEod: async () => {},
  createEod: async () => {},
  handleUpdateEod: async () => {},
  handleDeleteEod: async () => {},
})
