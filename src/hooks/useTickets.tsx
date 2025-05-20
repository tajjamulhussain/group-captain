import { useContext } from 'react'
import { TicketsContext } from '@src/contexts/ticketsContext/TicketsContext'

export const useTickets = () => {
  const context = useContext(TicketsContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
