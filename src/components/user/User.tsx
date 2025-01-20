import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { LeaveCards } from '@src/components/leave/leaveCards/LeaveCards'
import { Button } from '@src/components/ui/button'

export const Users = () => {
  const { authenticatedUser, handleAuthentication } = useAuth()
  const { handleAddRecord } = useCheckin()

  const handleCheckin = async () => {
    await handleAddRecord(`/users/check-in/${authenticatedUser.id}`)
    handleAuthentication()
  }

  const handleCheckout = async () => {
    await handleAddRecord(`/users/check-out/${authenticatedUser.id}`)
    handleAuthentication()
  }
  console.log(authenticatedUser, 'authenticated user>>>>')
  return (
    <div className='space-y-10'>
      <div>
        <LeaveCards />
      </div>
      <div className='m-auto flex items-center justify-center gap-6'>
        <Button
          shadow='sm'
          size='sm'
          onClick={handleCheckin}
          icon='log-in'
          disabled={!authenticatedUser.isCheckInEnabled || authenticatedUser.checkInTime}
        >
          Check in
        </Button>
        <Button
          shadow='sm'
          size='sm'
          type='submit'
          icon='log-out'
          onClick={handleCheckout}
          disabled={!authenticatedUser.isCheckInEnabled || authenticatedUser.checkOutTime}
        >
          Checkout
        </Button>
      </div>
    </div>
  )
}
