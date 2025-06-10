import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { CheckComponent } from '@src/components/userHomePage/checkInCheckOut/checkComponent/CheckComponent'

export const CheckInCheckOut = () => {
  const { user, handleAuthentication } = useAuth()
  const { handleAddRecord, fetchHistory, history } = useCheckin()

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
  console.log('history', history)
  const checkData = [
    {
      id: 1,
      disabled: !user?.isCheckInEnabled || user?.checkInTime,
      labelText: 'Check in',
      textBeforeTime: 'Check in',
      time: formatTimeFromTimestamp(user?.checkInTime),
      timeDisplay: user?.checkInTime,
      value: 'check-in',
      type: 'check',
      icon: 'arrowLeft',
    },

    {
      id: 3,
      disabled: !user?.isCheckInEnabled || user?.brakeOutTime,
      labelText: 'Break out',
      textBeforeTime: 'End',
      time: formatTimeFromTimestamp(user?.brakeOutTime),
      timeDisplay: user?.brakeOutTime,
      value: 'break-out',
      type: 'break',
      icon: 'arrowLeft',
    },
    {
      id: 2,
      disabled: !user?.isCheckInEnabled || user?.brakeInTime,
      labelText: 'Break in',
      textBeforeTime: 'Start',
      time: formatTimeFromTimestamp(user?.brakeInTime),
      timeDisplay: user?.brakeInTime,
      value: 'break-in',
      type: 'break',
      icon: 'arrowRight',
    },
    {
      id: 4,
      disabled: !user?.isCheckInEnabled || user?.checkOutTime,
      labelText: 'Check out',
      textBeforeTime: 'Check out',
      time: formatTimeFromTimestamp(user?.checkOutTime),
      timeDisplay: user?.checkOutTime,
      value: 'check-out',
      type: 'check',
      icon: 'arrowRight',
    },
  ]

  return (
    <div>
      <div className='m-auto grid grid-cols-12 gap-5 lg:max-w-[70%]'>
        {checkData.map((check) => (
          <div
            key={check.id}
            className={` ${
              check.type === 'check' ? 'col-span-12 lg:col-span-4'
              : check.type === 'break' ? 'col-span-8 max-lg:col-start-3 lg:col-span-2'
              : ''
            }`}
          >
            <CheckComponent
              disabled={check.disabled}
              labelText={check.labelText}
              handleOnClick={() => handleAttendanceAction(check.value)}
              textBeforeTime={check.textBeforeTime}
              time={check.time}
              timeDisplay={check.timeDisplay}
              icon={check.icon}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
