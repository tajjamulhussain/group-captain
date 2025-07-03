import { createContext } from 'react'
import { TicketsContextType } from '@src/contexts/ticketsContext/TicketsContextType'

export const TicketsContext = createContext<TicketsContextType>({
  commentHistory: null,
  fetchAllCommentsRecord: () => {},
  ticketsHistory: [],
  ticketsRead: [],
  fetchAllTicketsRead: () => {},
  userTicketsHistory: {},
  setuserTicketsHistory: () => {},
  singleUserTicketHistory: [],
  fetchSingleUserTicketsRecord: () => {},
  handleAddTicketRecord: async () => {},
  fetchAllTicketsRecord: async () => {},
  fetchSingleTicketRecord: async () => {},
  handleUpdateTicketRecord: async () => {},
})
