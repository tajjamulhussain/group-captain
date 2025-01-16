import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

export const WorkFormat = () => {
  const value = 328

  return (
    <div className='col-span-12 flex w-full flex-col justify-between space-y-4 rounded-lg border p-5 shadow-lg sm:col-span-6 lg:col-span-3'>
      <h3 className='text-center font-primary text-lg font-extrabold'>Working format</h3>
      <div className='relative mx-auto h-36 w-36'>
        <CircularProgressbar
          value={value}
          strokeWidth={12}
          maxValue={500}
          styles={buildStyles({
            pathColor: '#4caf50',
            trailColor: '#d6d6d6',
            textColor: '#000',
          })}
        />
        <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <span className='text-sm font-medium'>Total</span>
          <span className='text-lg font-bold'>{value}</span>
        </div>
      </div>
      <div className='flex justify-center gap-7'>
        <div className='flex items-center gap-2'>
          <p className='h-3 w-3 rounded-full bg-[#D6D6D6]'></p>
          <span className=''>Remote</span>
        </div>
        <div className='flex items-center gap-2'>
          <p className='h-3 w-3 rounded-full bg-[#4CAF50]'></p>
          <span className=''>On site</span>
        </div>
      </div>
    </div>
  )
}
