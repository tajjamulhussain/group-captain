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
      textBeforeTime: 'Start',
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
      textBeforeTime: 'End',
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
    <section className='rounded-3xl border border-slate-200/70 bg-white/80 px-5 py-5 shadow-sm backdrop-blur'>
      <div className='mb-4 flex items-center justify-between'>
        <h4 className='text-sm font-semibold uppercase tracking-[0.3em] text-slate-500'>Attendance Actions</h4>
        <span className='text-xs font-medium uppercase tracking-[0.2em] text-slate-400'>Real-time</span>
      </div>
      <div className='grid auto-rows-fr gap-4 sm:grid-cols-2'>
        {checkData.map((check) => (
          <CheckComponent
            key={check.id}
            disabled={check.disabled}
            labelText={check.labelText}
            handleOnClick={() => handleAttendanceAction(check.value)}
            textBeforeTime={check.textBeforeTime}
            time={check.time}
            timeDisplay={check.timeDisplay}
            icon={check.icon}
          />
        ))}
      </div>
    </section>
  )
}
