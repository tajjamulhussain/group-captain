import { ReactNode } from 'react'

export interface PerformanceDataType {
  userId: string
  finalScore: number
  breakdown: {
    totalRecords: number
    totalWorkDays: number
    dateRange: string
    checkinCheckout: {
      weight: string
      expectedWorkDays: number
      checkedOutMissingCount: number
      checkedInMissingCount: number
      msiTicketsCount: number
      successfulCheckinsCount: number
      score: number
      weightedScore: number
      note: string
    }
    leaves: {
      weight: string
      totalLeaves: number
      allowedLeaves: number
      excessLeaves: number
      score: number
      weightedScore: number
    }
    eod: {
      weight: string
      actualWorkDays: number
      eodEmailsSent: number
      missedEodEmails: number
      score: number
      weightedScore: number
      note?: string
    }
    workingHours: {
      weight: string
      validWorkDays: number
      workingHoursViolations: number
      compliantDays: number
      score: number
      weightedScore: number
    }
  }
}

export interface PerformanceContextype {
  PerformanceRecord: PerformanceDataType | undefined
  singlePerformance: PerformanceDataType | undefined
  handleAddPerformanceRecord: (endpoint: string, data?: any) => void
  fetchSinglePerformanceRecord: (endpoint: string) => void
  handleUpdatePerformanceRecord: (endpoint: string, data?: any) => void
  fetchAllPerformanceRecord: (endpoint: string) => void
  handleDeletePerformanceRecord: (id: any) => void
}

export interface PerformanceProviderProps {
  children: ReactNode
}
