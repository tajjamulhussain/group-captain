import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { useCheckin } from '@src/hooks/useCheckin'
import { RemoteOnsite } from '@src/components/remoteOnsite/RemoteOnsite'

export const WorkFormat = () => {
  const { allUsers } = useCheckin()

  const relevantUsers = allUsers.filter((user) => user.employee_status === 'Permanent' || user.employee_status === 'Probation')

  // const enabledUsers = relevantUsers.filter((user) => user.disable_ip)
  const disabledUsers = relevantUsers.filter((user) => user?.disable_ip_restriction == false)

  return (
    <div className='col-span-12 flex w-full flex-col justify-between rounded-lg border p-4 shadow-lg max-sm:gap-3 sm:col-span-6 lg:col-span-3'>
      <h3 className='text-center font-primary text-lg font-bold'>Working Format</h3>

      <div className='relative mx-auto h-44 w-44'>
        <CircularProgressbar
          value={disabledUsers.length}
          maxValue={relevantUsers.length}
          strokeWidth={12}
          styles={buildStyles({
            pathColor: '#4caf50',
            trailColor: '#d6d6d6',
            textColor: '#000',
          })}
        />

        <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <span className='text-sm font-medium'>Total</span>
          <span className='text-lg font-bold'>{relevantUsers.length}</span>
        </div>
      </div>

      <RemoteOnsite text1='Remote' text2='On site' showCount />
    </div>
  )
}
