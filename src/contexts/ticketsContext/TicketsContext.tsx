import { createContext } from 'react'
import { TicketsContextType } from '@src/contexts/ticketsContext/TicketsContextType'

export const TicketsContext = createContext<TicketsContextType>({
  ticketsHistory: [],
  userTicketsHistory: {},
  setuserTicketsHistory: () => {},
  //   fetchSingleUsersTickets: async () => {},
  handleAddTicketRecord: async () => {},
  fetchAllTicketsRecord: async () => {},
  fetchSingleTicketRecord: async () => {},
  handleUpdateTicketRecord: async () => {},
})
