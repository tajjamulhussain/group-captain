import React, { ReactNode } from 'react'

export interface eodType {
  id?: number
  from: string
  to: string
  cc: string
  bcc: string
  subject?: string
  general_worklogs: boolean
  spent_hours: boolean
  notes?: string
  project_title: boolean
  plan_for_tomorrow?: string | string[]
  greetings: string
  signature: string
  report?: string
}

export interface eodContextType {
  allEod: eodType[]
  singleEod: eodType | null
  eodForm: eodType | null | any
  setEodForm: React.Dispatch<React.SetStateAction<eodType>>
  createEod: (endpoint: string, data?: any) => void
  fetchSingleEod: (endpoint: string) => void
  handleUpdateEod: (endpoint: string, data?: any) => void
  fetchAllEod: (endpoint: string) => void
  handleDeleteEod: (id: any) => void
}

export interface eodProviderProps {
  children: ReactNode
}
