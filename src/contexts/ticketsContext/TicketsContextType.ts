import { ReactNode } from 'react'

export interface ticketsHistoryDataType {
  comments: any
  id: number
  title: string
  description: string
  status: string
  department: string
  status_button: string
  checkin_time: string
  checkoutTime?: string
  checkinTime?: string
  checkout_time: string
  break_in_time: string
  break_out_time: string
  created_at: any
  updated_at: any
  approved_by?: string
  date: string
  dates?: string[]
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
interface ticktesreadtype {
  user_id: number
  id: number
  ticket_id: number
  last_read_at: string
  created_at: string
  updated_at: string
  status: boolean
}
interface commentHistoryType {
  commentread: null
  id: number
  ticket_id: number
  user_id: number
  comment: string
  createdAt: any

  user: {
    id: number
    first_name: string
    last_name: string
    email: string
  }
}
interface commentTicketHistoryType {
  break_in_time: any
  ticket: ticketsHistoryDataType
  comments: commentHistoryType[]
  checkinTime: any
  checkoutTime: any
  breakinTime: any
  breakoutTime: any
}
export interface TicketsContextType {
  commentHistory: commentTicketHistoryType | null
  fetchAllCommentsRecord: (endpoint: string, data?: any) => void
  ticketsHistory: ticketsHistoryDataType[]
  ticketsRead: ticktesreadtype[]
  fetchAllTicketsRead: (endpoint: string) => void
  singleUserTicketHistory: ticketsHistoryDataType[]
  setuserTicketsHistory: React.Dispatch<React.SetStateAction<userTicketsHistoryDataType>>
  userTicketsHistory: userTicketsHistoryDataType
  fetchSingleUserTicketsRecord: (endpoint: string, data?: any) => void
  handleAddTicketRecord: (endpoint: string, data?: any, navigate?: any) => void
  fetchSingleTicketRecord: (endpoint: string, data?: any) => void
  handleUpdateTicketRecord: (endpoint: string, data?: any) => void
  fetchAllTicketsRecord: (endpoint: string) => void
}

export interface TicketsProviderProps {
  children: ReactNode
}
