import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

export const CheckInCheckOut = () => {
  const { user, handleAuthentication } = useAuth()
  const { handleAddRecord, fetchHistory } = useCheckin()

  function formatTimeFromTimestamp(timestamp: any) {
    const date = new Date(timestamp)

    const hours = date.getUTCHours().toString().padStart(2, '0')
    const minutes = date.getUTCMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  }

  //
  function calculateHoursWorked(checkIn: any, checkOut: any): number {
    // Parse the strings into Date objects
    const checkInDate = new Date(checkIn)
    const checkOutDate = new Date(checkOut)

    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      throw new Error('Invalid date format')
    }
    const diffInMs = checkOutDate.getTime() - checkInDate.getTime()
    const hoursWorked = diffInMs / (1000 * 60 * 60)

    return hoursWorked
  }

  const totalHours = calculateHoursWorked(user?.checkInTime, user?.checkOutTime)
  console.log(`Total hours worked: ${totalHours.toFixed(2)} hours`)
  //
  const handleCheckin = async () => {
    await handleAddRecord(`/attendence/check-in/${user?.id}`)
    fetchHistory(`attendence/history/${user?.id}`)
    handleAuthentication()
  }

  const handleCheckout = async () => {
    await handleAddRecord(`/attendence/check-out/${user?.id}`)
    fetchHistory(`attendence/history/${user?.id}`)
    handleAuthentication()
  }
  // console.log('user check in time >>>', user?.checkInTime)
  // console.log('user check out time >>>', user?.checkOutTime)
  return (
    <div>
      <div className='m-auto flex max-w-[50%] gap-6'>
        <div className='flex w-full flex-col space-y-4'>
          <Button
            shadow='sm'
            size='sm'
            onClick={handleCheckin}
            icon='log-in'
            disabled={!user?.isCheckInEnabled || user?.checkInTime}
          >
            Check in
          </Button>

          <div
            className={`-translate-x-full transform opacity-0 transition-all duration-200 ease-in-out ${
              user?.checkInTime ? 'translate-x-0 opacity-100' : ''
            }`}
          >
            {user?.checkInTime && (
              <div
                className={`rounded-3xl border py-2 text-center font-primary font-semibold ${
                  user.checkInTime && user.checkOutTime && totalHours < 9 ? 'bg-[#ff000057]'
                  : user.checkInTime && user.checkOutTime && totalHours >= 9 ? 'bg-[#99ff99]'
                  : ''
                } dark-theme:bg-black`}
              >
                Checked In at <span className='font-bold'> {formatTimeFromTimestamp(user.checkInTime)} </span>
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
            disabled={!user?.isCheckInEnabled || user.checkOutTime}
          >
            Checkout
          </Button>

          <div
            className={`transform transition-all duration-200 ease-in-out ${user?.checkOutTime ? '-translate-x-1 opacity-100' : 'translate-x-full opacity-0'}`}
          >
            {user?.checkOutTime && (
              <div
                className={`rounded-3xl border ${
                  user.checkInTime && user.checkOutTime && totalHours < 9 ? 'bg-[#ff000057]'
                  : user.checkInTime && user.checkOutTime && totalHours >= 9 ? 'bg-[#99ff99]'
                  : ''
                } py-2 text-center font-primary font-semibold dark-theme:bg-black`}
              >
                Checked Out at <span className='font-bold'> {formatTimeFromTimestamp(user.checkOutTime)} </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
