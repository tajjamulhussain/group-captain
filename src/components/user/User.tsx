import { useEffect } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import dp from '@src/assets/images/profile pic.webp'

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
    <div>
      <div className='flex w-fit flex-col max-sm:mx-auto max-sm:space-y-2'>
        <div className='relative h-32 w-32'>
          <img src={dp} alt='Profile Picture' className='h-full w-full rounded-full object-cover' />
        </div>

        <h3 className='mt-2 w-32 text-center font-serif text-lg font-bold capitalize text-black/80'>
          {authenticatedUser.firstName}
        </h3>
      </div>

      {/* checkout buttons */}
      <div className='m-auto flex max-w-[50%] gap-6 max-sm:mt-5'>
        <Button
          className={`${!authenticatedUser.isCheckInEnabled || filteredUserDataWithDate[0]?.status === 'checked-in' || filteredUserDataWithDate[0]?.status === 'checked-out' ? 'cursor-not-allowed border-0 disabled:bg-gray-300' : ''}`}
          fullWidth
          shadow='sm'
          onClick={handleCheckin}
          disabled={
            !authenticatedUser.isCheckInEnabled ||
            filteredUserDataWithDate[0]?.status === 'checked-in' ||
            filteredUserDataWithDate[0]?.status === 'checked-out'
          }
        >
          Check in
        </Button>
        <Button
          className={`${!authenticatedUser.isCheckInEnabled || filteredUserDataWithDate[0]?.status === 'checked-out' ? 'cursor-not-allowed border-0 disabled:bg-gray-300' : ''}`}
          fullWidth
          shadow='md'
          type='submit'
          onClick={handleCheckout}
          disabled={!authenticatedUser.isCheckInEnabled || filteredUserDataWithDate[0]?.status === 'checked-out'}
        >
          Checkout
        </Button>
      </div>
    </div>
  )
}
