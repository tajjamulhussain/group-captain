import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import dp from '@src/assets/images/profile pic.webp'

export const Users = () => {
  const { authenticatedUser, handleLogout } = useAuth()
  const { handleAddRecord, allUsers } = useCheckin()

  const handleCheckin = () => {
    handleAddRecord(`/users/check-in/${authenticatedUser.id}`)
  }
  const handleCheckout = () => {
    handleAddRecord(`/users/check-out/${authenticatedUser.id}`)
  }
  console.log(authenticatedUser, 'authenticate user')
  console.log('all users', allUsers)

  return (
    <div>
      <div className='flex w-fit flex-col align-middle'>
        <div className='h-32 w-32'>
          <img src={dp} alt='Profile Picture' className='h-full w-full rounded-full object-cover' />
        </div>
        <h3 className='mt-2 w-32 text-center font-serif text-lg font-bold capitalize text-black/80'>
          {authenticatedUser.firstName}
        </h3>
        <Button size='sm' onClick={handleLogout} className='mt-1'>
          Log out
        </Button>
      </div>

      {/* checkout buttons */}
      <div className='m-auto flex max-w-[50%] gap-6'>
        <Button
          className={`${!authenticatedUser.isCheckInEnabled ? 'cursor-not-allowed border-0 disabled:bg-gray-300' : ''}`}
          fullWidth
          shadow='sm'
          onClick={handleCheckin}
          disabled={!authenticatedUser.isCheckInEnabled}
        >
          Check in
        </Button>
        <Button
          className={`${!authenticatedUser.isCheckInEnabled ? 'cursor-not-allowed border-0 disabled:bg-gray-300' : ''}`}
          fullWidth
          shadow='md'
          type='submit'
          onClick={handleCheckout}
          disabled={!authenticatedUser.isCheckInEnabled}
        >
          Checkout
        </Button>
      </div>
    </div>
  )
}
