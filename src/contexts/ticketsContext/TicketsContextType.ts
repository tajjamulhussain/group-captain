import { ReactNode } from 'react'

interface ticketsHistoryDataType {
  id: number
  title: string
  description: string
  status: string
  department: string
  status_button: string
  checkin_time: string
  checkoutTime?: string
  date: string
  checkinTime?: string
  checkout_time: string
  user: {
    id: number
    first_name: string
    last_name: string
    email: string
  }
}
interface userTicketsHistoryDataType {
  time?: string
}

export interface TicketsContextType {
  ticketsHistory: ticketsHistoryDataType[]
  singleUserTicketHistory: ticketsHistoryDataType[]
  setuserTicketsHistory: React.Dispatch<React.SetStateAction<userTicketsHistoryDataType>>
  userTicketsHistory: userTicketsHistoryDataType
  fetchSingleUserTicketsRecord: (endpoint: string, data?: any) => void
  handleAddTicketRecord: (endpoint: string, data?: any) => void
  fetchSingleTicketRecord: (endpoint: string, data?: any) => void
  handleUpdateTicketRecord: (endpoint: string, data?: any) => void
  fetchAllTicketsRecord: (endpoint: string) => void
}

export interface TicketsProviderProps {
  children: ReactNode
}
