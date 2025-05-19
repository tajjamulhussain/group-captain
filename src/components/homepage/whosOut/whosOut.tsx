import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCelebration } from '@src/hooks/useCelebration'
import dp from '@src/assets/images/dpp.webp'

export const WhosOut = () => {
  const { whosOut, fetchAllWhosOut } = useCelebration()

  useEffect(() => {
    fetchAllWhosOut('leaves/today-tomorrow')
  }, [])

  return (
    <div className='col-span-12 w-full rounded-lg border p-5 shadow-lg sm:col-span-6'>
      <h4 className='font-primary text-lg font-bold'> Who's Out </h4>

      <div className='mt-3 flex h-full flex-col justify-between'>
        <div className='space-y-3'>
          <div className='space-y-3'>
            <h3 className='font-primary text-base font-semibold'> Today ( {whosOut.todayLeaves.length} ) </h3>
            <div className='flex flex-row gap-4'>
              {whosOut.todayLeaves.slice(0, 4).map((todaydata) => (
                <>
                  <div className='space-y-2'>
                    <img
                      src={todaydata.user.profile_pic ? todaydata.user.profile_pic : dp}
                      alt=''
                      className='m-auto h-10 w-10 rounded-lg object-cover'
                    />
                    <h3 className='text-center font-primary text-xs font-semibold capitalize'>
                      {' '}
                      {todaydata.user.first_name} {todaydata.user.last_name}{' '}
                    </h3>
                  </div>
                </>
              ))}
              {whosOut.todayLeaves.length > 4 && (
                <div className='mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-gray-500'>
                  +{whosOut.todayLeaves.length - 4} more
                </div>
              )}
            </div>
          </div>
          <div className='space-y-3'>
            <h3 className='font-primary text-base font-semibold'> Tomorrow ( {whosOut.tomorrowLeaves.length} )</h3>
            <div className='flex flex-row gap-4'>
              {whosOut.tomorrowLeaves.slice(0, 4).map((tomorrowdata) => (
                <>
                  <div className='space-y-2'>
                    <img
                      src={tomorrowdata.user?.profile_pic ? tomorrowdata.user?.profile_pic : dp}
                      alt=''
                      className='m-auto h-10 w-10 rounded-lg object-cover'
                    />
                    <h3 className='text-center font-primary text-xs font-semibold capitalize'>
                      {tomorrowdata.user.first_name}
                      {tomorrowdata.user.last_name}{' '}
                    </h3>
                  </div>
                </>
              ))}
              {whosOut.tomorrowLeaves.length > 4 && (
                <div className='mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-gray-500'>
                  +{whosOut.tomorrowLeaves.length - 4} more
                </div>
              )}
            </div>
          </div>
        </div>
        <p className='pb-8 text-base font-semibold text-gray-600'>
          <Link to='/calender' className='underline underline-offset-2'>
            Full Calender
          </Link>
        </p>
      </div>
    </div>
  )
}
