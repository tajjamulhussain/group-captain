import { ReactNode } from 'react'

interface ticketsHistoryDataType {}
interface userTicketsHistoryDataType {}

export interface TicketsContextType {
  ticketsHistory: ticketsHistoryDataType[]

  userTicketsHistory: userTicketsHistoryDataType[]
  //   fetchSingleUsersTickets: (endpoint: string, data?: any) => void
  handleAddTicketRecord: (endpoint: string, data?: any) => void
  fetchSingleTicketRecord: (endpoint: string, data?: any) => void
  handleUpdateTicketRecord: (endpoint: string, data?: any) => void
  fetchAllTicketsRecord: (endpoint: string) => void
}

export interface TicketsProviderProps {
  children: ReactNode
}
