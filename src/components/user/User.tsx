import { LogIn, LogOut } from 'lucide-react'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

export const Users = () => {
  const { authenticatedUser } = useAuth()
  const { handleAddRecord } = useCheckin()

  const handleCheckin = () => {
    handleAddRecord(`/users/check-in/${authenticatedUser.id}`)
  }
  const handleCheckout = () => {
    handleAddRecord(`/users/check-out/${authenticatedUser.id}`)
  }

  console.log('authenticate user disable sattus', authenticatedUser)
  return (
    <div className='m-auto flex gap-6'>
      <Button shadow='sm' size='sm' onClick={handleCheckin} disabled={!authenticatedUser.isCheckInEnabled}>
        <LogIn size={20} />
        Check in
      </Button>
      <Button shadow='sm' size='sm' type='submit' onClick={handleCheckout} disabled={!authenticatedUser.isCheckInEnabled}>
        <LogOut size={20} />
        Checkout
      </Button>
    </div>
  )
}
// useEffect(() => {
//   fetchSingleRecord('/users/history')
// }, [])

// const filteredUserDataWithDate = userData?.filter(
//   (user) =>
//     user.user.id === authenticatedUser.id &&
//     new Date(user.check_in_time).toISOString().split('T')[0] === new Date().toISOString().split('T')[0],
// )

// console.log('filteredUserDataWithDate', filteredUserDataWithDate[0]?.status)
