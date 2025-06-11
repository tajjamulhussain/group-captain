import { createContext } from 'react'
import { PerformanceContextype } from '@src/contexts/performanceContext/perfoemanceContextType'

export const PerformanceContext = createContext<PerformanceContextype>({
  PerformanceRecord: undefined,
  singlePerformance: undefined,
  fetchSinglePerformanceRecord: async () => {},
  fetchAllPerformanceRecord: async () => {},
  handleAddPerformanceRecord: async () => {},
  handleUpdatePerformanceRecord: async () => {},
  handleDeletePerformanceRecord: async () => {},
})
