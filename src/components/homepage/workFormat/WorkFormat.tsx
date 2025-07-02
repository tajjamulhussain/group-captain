import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { useCheckin } from '@src/hooks/useCheckin'
import { RemoteOnsite } from '@src/components/remoteOnsite/RemoteOnsite'

export const WorkFormat = () => {
  const { allUsers } = useCheckin()
  const Enabled = allUsers.filter((users) => (users.disable_ip ? 1 : 0) === 1)
  const Disabled = allUsers.filter((users) => (users.disable_ip ? 1 : 0) !== 1)

  return (
    <div className='col-span-12 flex w-full flex-col justify-between rounded-lg border p-4 shadow-lg max-sm:gap-3 sm:col-span-6 lg:col-span-3'>
      <h3 className='text-center font-primary text-lg font-bold'>Working Format</h3>
      <div className='relative mx-auto h-44 w-44'>
        <CircularProgressbar
          value={Enabled.length}
          strokeWidth={12}
          maxValue={allUsers.length}
          styles={buildStyles({
            pathColor: '#4caf50',
            trailColor: '#d6d6d6',
            textColor: '#000',
          })}
        />
        <div className='absolute inset-0 flex flex-col items-center justify-center'>
         

          <span className='text-sm font-medium'>Total</span>
          <span className='text-lg font-bold'>{Enabled.length + Disabled.length}</span>
        
          {/* <div className='space-x-1'> 
          <span className='text-sm font-medium'>Remote</span>
          <span className='text-lg font-semibold'>{Disabled.length}</span>
          </div> */}
        </div>
        
      </div>
      <RemoteOnsite text1='Remote' text2='On site' showCount />
    </div>
  )
}
