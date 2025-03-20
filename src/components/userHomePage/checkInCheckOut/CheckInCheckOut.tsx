import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { CheckComponent } from '@src/components/userHomePage/checkInCheckOut/checkComponent/CheckComponent'

export const CheckInCheckOut = () => {
  const { user, handleAuthentication } = useAuth()
  const { handleAddRecord, fetchHistory } = useCheckin()

  const formatTimeFromTimestamp = (timestamp: any) => {
    if (!timestamp) return ''
    const date = new Date(timestamp)
    const hours = date.getUTCHours().toString().padStart(2, '0')
    const minutes = date.getUTCMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  }

  const handleAttendanceAction = async (action: string) => {
    await handleAddRecord(`/attendence/${action}/${user?.id}`)
    fetchHistory(`attendence/history/${user?.id}`)
    handleAuthentication()
  }

  return (
    <div>
      <div className='m-auto grid grid-cols-12 gap-5 lg:max-w-[70%]'>
        <div className='col-span-12 lg:col-span-4'>
          <CheckComponent
            disabled={!user?.isCheckInEnabled || user?.checkInTime}
            labelText='Check in'
            handleOnClick={() => handleAttendanceAction('check-in')}
            textBeforeTime='Checked in at '
            time={formatTimeFromTimestamp(user?.checkInTime)}
            timeDisplay={user?.checkInTime}
          />
        </div>
        <div className='col-span-8 max-lg:col-start-3 lg:col-span-2'>
          <CheckComponent
            disabled={!user?.isCheckInEnabled || user?.brakeInTime}
            labelText='Break in'
            handleOnClick={() => handleAttendanceAction('break-in')}
            textBeforeTime='Started at '
            time={formatTimeFromTimestamp(user?.brakeInTime)}
            timeDisplay={user?.brakeInTime}
          />
        </div>
        <div className='col-span-8 max-lg:col-start-3 lg:col-span-2'>
          <CheckComponent
            disabled={!user?.isCheckInEnabled || user?.brakeOutTime}
            labelText='Break end'
            handleOnClick={() => handleAttendanceAction('break-out')}
            textBeforeTime='Ended at '
            time={formatTimeFromTimestamp(user?.brakeOutTime)}
            timeDisplay={user?.brakeOutTime}
          />
        </div>
        <div className='col-span-12 lg:col-span-4'>
          <CheckComponent
            disabled={!user?.isCheckInEnabled || user?.checkOutTime}
            labelText='Check out'
            handleOnClick={() => handleAttendanceAction('check-out')}
            textBeforeTime='Checked out at '
            time={formatTimeFromTimestamp(user?.checkOutTime)}
            timeDisplay={user?.checkOutTime}
          />
        </div>
      </div>
    </div>
  )
}
