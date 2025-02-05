import { ReactNode } from 'react'

export interface designationType {
  id: number
  name: string
}

export interface designationContextType {
  designation: designationType[]
  createDesignation: (endpoint: string, data: any) => void
  fetchDesignation: (endpoint: string) => void
  handleUpdateDesignation: (endpoint: string, data?: any) => void
  fetchAllDesignation: (endpoint: string) => void
  handleDeleteDesignation: (id: any) => void
}

export interface designationProviderProps {
  children: ReactNode
}
