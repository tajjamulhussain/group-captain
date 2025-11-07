import { ReactNode } from 'react'

export interface empFeatureType {
  id: number
  userId: number
  employmentType: string
  designation: string
  startDate: string
  endDate: string
}
export interface singleEmpFeatureType {
  id?: number
  designation: string
  start_date: string
  end_date: string
  employment_type: string
  work_from?: string | null
  work_to?: string | null
}

export interface EmpFeatureContextType {
  empFeature: empFeatureType[]
  singlEmpFeature: singleEmpFeatureType[] | null
  createEmpFeature: (endpoint: string, data: any) => void
  fetchEmpFeature: (endpoint: string) => void
  handleUpdateEmpFeature: (endpoint: string, data?: any) => void
  fetchAllEmpFeature: (endpoint: string) => void
  handleDeleteEmpFeature: (id: any) => void
}

export interface empFeatureProviderProps {
  children: ReactNode
}
