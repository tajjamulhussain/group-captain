import { createContext } from 'react'
import { TicketsContextType } from '@src/contexts/ticketsContext/TicketsContextType'

export const TicketsContext = createContext<TicketsContextType>({
  ticketsHistory: [],
  userTicketsHistory: {},
  setuserTicketsHistory: () => {},
  singleUserTicketHistory: [],
  fetchSingleUserTicketsRecord: () => {},
  handleAddTicketRecord: async () => {},
  fetchAllTicketsRecord: async () => {},
  fetchSingleTicketRecord: async () => {},
  handleUpdateTicketRecord: async () => {},
})
