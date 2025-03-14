import { createContext } from 'react'
import { eodContextType } from '@src/contexts/eodContext/eodContextType'

// const initialData = {
//   from: '',
//   to: '',
//   cc: '',
//   bcc: '',
//   subject: '',
//   general_worklogs: '',
//   spent_hours: '',
//   notes: '',
//   project_title: '',
//   plan_for_tomorrow: '',
//   targets_title: '',
//   greetings: '',
//   signature: '',
// }

export const EodContext = createContext<eodContextType>({
  allEod: [],
  singleEod: null,
  eodForm: undefined,
  setEodForm: () => {},
  fetchSingleEod: async () => {},
  fetchAllEod: async () => {},
  createEod: async () => {},
  handleUpdateEod: async () => {},
  handleDeleteEod: async () => {},
})
