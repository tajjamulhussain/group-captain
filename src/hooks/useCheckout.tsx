import { useContext } from 'react'
import { CheckoutContext } from '@src/contexts/checkoutContext/CheckoutContext'

export const useCheckout = () => {
  const context = useContext(CheckoutContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
