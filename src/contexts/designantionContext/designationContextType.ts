import { ReactNode } from 'react'

export interface designationType {
  id: number
  name: string
  created_by?: string
}

export interface designationContextType {
  designations: designationType[]
  singleDesignation: designationType | null
  createDesignation: (endpoint: string, data: any) => void
  fetchDesignation: (endpoint: string) => void
  handleUpdateDesignation: (endpoint: string, data?: any) => void
  fetchAllDesignation: (endpoint: string) => void
  handleDeleteDesignation: (id: any) => void
}

export interface designationProviderProps {
  children: ReactNode
}
