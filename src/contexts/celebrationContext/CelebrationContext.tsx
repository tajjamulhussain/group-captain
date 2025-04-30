import { createContext } from 'react'
import { celebrationContextType } from '@src/contexts/celebrationContext/CelebrationContextType'

export const CelebrationContext = createContext<celebrationContextType>({
  celebrations: [],
  whosOut: {
    todayLeaves: [],
    tomorrowLeaves: [],
  },
  fetchAllWhosOut: async () => {},
  fetchAllCelebrations: async () => {},
  createCelebrations: async () => {},
  handleUpdateCelebrations: async () => {},
  handleDeleteCelebrations: async () => {},
})
