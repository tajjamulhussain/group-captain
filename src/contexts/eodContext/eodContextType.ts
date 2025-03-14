import React, { ReactNode } from 'react'

export interface eodType {
  id?: number
  from: string
  to: string
  cc: string
  bcc: string
  subject: string
  general_worklogs: string
  spent_hours: string
  notes: string
  project_title: string
  plan_for_tomorrow: string
  targets_title: string
  greetings: string
  signature: string
}

export interface eodContextType {
  allEod: eodType[]
  singleEod: eodType | null
  eodForm: eodType | undefined
  setEodForm: React.Dispatch<React.SetStateAction<eodType | undefined>>
  createEod: (endpoint: string, data: any) => void
  fetchSingleEod: (endpoint: string) => void
  handleUpdateEod: (endpoint: string, data?: any) => void
  fetchAllEod: (endpoint: string) => void
  handleDeleteEod: (id: any) => void
}

export interface eodProviderProps {
  children: ReactNode
}
