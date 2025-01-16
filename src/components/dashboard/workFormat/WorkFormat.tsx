import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

export const WorkFormat = () => {
  const value = 328

  return (
    <div className='col-span-12 flex w-full flex-col justify-between rounded-lg border p-4 shadow-lg max-sm:gap-3 sm:col-span-6 lg:col-span-3'>
      <h3 className='text-center font-primary text-lg font-bold'>Working format</h3>
      <div className='relative mx-auto h-44 w-44'>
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
          <p className='h-2 w-2 rounded-full bg-[#D6D6D6]'></p>
          <span className='font-primary text-xs font-semibold'>Remote</span>
        </div>
        <div className='flex items-center gap-2'>
          <p className='h-2 w-2 rounded-full bg-[#4CAF50]'></p>
          <span className='font-primary text-xs font-semibold'>On site</span>
        </div>
      </div>
    </div>
  )
}
