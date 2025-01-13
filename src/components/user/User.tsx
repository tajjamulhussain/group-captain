// import { useEffect } from 'react'
import { LogIn, LogOut } from 'lucide-react'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

export const Users = () => {
  const { authenticatedUser, handleAuthentication } = useAuth()
  const { handleAddRecord } = useCheckin()

  // const { fetchSingleRecord } = useCheckin()
  // useEffect(() => {
  //   fetchSingleRecord(`users/${authenticatedUser?.id}`)
  // }, [authenticatedUser])

  // console.log(userData, 'user data state>>>>>>>>>>>>>>')
  const handleCheckin = async () => {
    await handleAddRecord(`/users/check-in/${authenticatedUser.id}`)
    handleAuthentication()
  }

  const handleCheckout = async () => {
    await handleAddRecord(`/users/check-out/${authenticatedUser.id}`)
    handleAuthentication()
  }

  return (
    <div className='m-auto flex gap-6'>
      <Button
        shadow='sm'
        size='sm'
        onClick={handleCheckin}
        disabled={!authenticatedUser.isCheckInEnabled || authenticatedUser.checkInTime}
      >
        <LogIn size={20} />
        Check in
      </Button>
      <Button
        shadow='sm'
        size='sm'
        type='submit'
        onClick={handleCheckout}
        disabled={!authenticatedUser.isCheckInEnabled || authenticatedUser.checkOutTime}
      >
        <LogOut size={20} />
        Checkout
      </Button>
    </div>
  )
}
