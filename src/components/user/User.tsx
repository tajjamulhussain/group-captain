import { useEffect } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

export const Users = () => {
  const { authenticatedUser } = useAuth()
  const { handleAddRecord, fetchSingleRecord, userData } = useCheckin()

  const handleCheckin = () => {
    handleAddRecord(`/users/check-in/${authenticatedUser.id}`)
  }
  const handleCheckout = () => {
    handleAddRecord(`/users/check-out/${authenticatedUser.id}`)
  }

  useEffect(() => {
    fetchSingleRecord('/users/history')
  }, [])

  const filteredUserDataWithDate = userData?.filter(
    (user) =>
      user.user.id === authenticatedUser.id &&
      new Date(user.check_in_time).toISOString().split('T')[0] === new Date().toISOString().split('T')[0],
  )

  console.log('filteredUserDataWithDate', filteredUserDataWithDate[0]?.status)
  return (
    <div className='m-auto flex gap-6 max-sm:mt-5'>
      <Button shadow='sm' size='xs' onClick={handleCheckin} disabled={!authenticatedUser.isCheckInEnabled}>
        Check in
      </Button>
      <Button shadow='sm' size='xs' type='submit' onClick={handleCheckout} disabled={!authenticatedUser.isCheckInEnabled}>
        Checkout
      </Button>
    </div>
  )
}
