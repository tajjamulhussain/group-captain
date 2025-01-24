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

  function formatTimeFromTimestamp(timestamp: any) {
    const date = new Date(timestamp)

    // Get hours and minutes in UTC
    const hours = date.getUTCHours().toString().padStart(2, '0')
    const minutes = date.getUTCMinutes().toString().padStart(2, '0')

    return `${hours}:${minutes}`
  }

  return (
    <div className='space-y-10'>
      <div>
        <LeaveCards />
      </div>
      <div className='m-auto flex max-w-[50%] gap-6'>
        <div className='flex w-full flex-col space-y-4'>
          <Button
            shadow='sm'
            size='sm'
            onClick={handleCheckin}
            icon='log-in'
            disabled={!authenticatedUser.isCheckInEnabled || authenticatedUser.checkInTime}
          >
            Check in
          </Button>

          <div
            className={`-translate-x-full transform opacity-0 transition-all duration-200 ease-in-out ${
              authenticatedUser.checkInTime ? 'translate-x-0 opacity-100' : ''
            }`}
          >
            {authenticatedUser.checkInTime && (
              <div className={`rounded-3xl border bg-[#90EE90] py-2 text-center font-primary font-semibold dark-theme:bg-black`}>
                Checked In at <span className='font-bold'> {formatTimeFromTimestamp(authenticatedUser.checkInTime)} </span>
              </div>
            )}
          </div>
        </div>
        <div className='flex w-full flex-col space-y-4'>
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

          <div
            className={`translate-x-full transform opacity-100 transition-all duration-200 ease-in-out ${
              authenticatedUser.checkOutTime ? '-translate-x-1' : ''
            }`}
          >
            {authenticatedUser.checkOutTime && (
              <div className='rounded-3xl border bg-[#90EE90] py-2 text-center font-primary font-semibold dark-theme:bg-black'>
                Checked Out at <span className='font-bold'> {formatTimeFromTimestamp(authenticatedUser.checkOutTime)} </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
