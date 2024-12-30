import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import dp from '@src/assets/images/profile pic.webp'

export default function UsersPage() {
  const { authenticatedUser, handleLogout } = useAuth()

  const { handleAddRecord } = useCheckin()
  // useEffect(() => {
  //   if (authenticatedUser.id !== undefined) {
  //     fetchSingleRecord(`users/history/${authenticatedUser.id}`)
  //   }
  // }, [authenticatedUser])
  const handleCheckin = () => {
    handleAddRecord(`/users/check-in/${authenticatedUser.id}`)
    console.log('check in')
  }
  const handleCheckout = () => {
    handleAddRecord(`/users/check-out/${authenticatedUser.id}`)
  }

  return (
    <div>
      <div className='flex w-fit flex-col align-middle'>
        <div className='h-32 w-32'>
          <img src={dp} alt='Profile Picture' className='h-full w-full rounded-full object-cover' />
        </div>
        <h3 className='mt-2 w-32 text-center font-serif text-lg font-bold capitalize text-black/80'>
          Mr {authenticatedUser.firstName}
        </h3>
        <Button size='sm' onClick={handleLogout} className='mt-1'>
          Log out
        </Button>
      </div>

      {/* checkout buttons */}
      <div className='m-auto flex max-w-[50%] gap-6'>
        <Button fullWidth shadow='sm' onClick={handleCheckin}>
          Check in
        </Button>
        <Button fullWidth shadow='md' type='submit' onClick={handleCheckout}>
          Checkout
        </Button>
      </div>
    </div>
  )
}
