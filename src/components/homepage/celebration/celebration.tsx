// import { useEffect } from 'react'
import { useEffect } from 'react'
import { Cake, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCelebration } from '@src/hooks/useCelebration'
import dp from '@src/assets/images/dpp.webp'

export const Celebration = () => {
  const { celebrations, fetchAllCelebrations } = useCelebration()
  const { user } = useAuth()
  useEffect(() => {
    fetchAllCelebrations('users/celebration/recent')
  }, [])

  return (
    <div className='col-span-12 w-full space-y-4 rounded-lg border p-5 shadow-lg sm:col-span-6'>
      <h4 className='font-primary text-lg font-bold'>Celebrations</h4>

      <div className='flex flex-col justify-between'>
        {celebrations.slice(0, 5).map((celebration, index) => (
          <div key={index} className='flex justify-between border-b-1 py-4 last:border-b-0'>
            <div className='flex gap-3'>
              <div>
                <img
                  src={celebration?.profile_pic ? celebration?.profile_pic : dp}
                  alt=''
                  className='h-10 w-10 rounded-lg object-cover'
                />
              </div>
              <div>
                <h3 className='font-primary text-sm font-semibold capitalize'>
                  <Link to={user?.roles[0].name === 'admin' ? `users/user-data/?id=${celebration.id}` : ''}>
                    {celebration.first_name} {celebration.last_name}
                  </Link>
                </h3>
                <p className='text-medium text-sm text-foreground'>
                  {celebration.celebrationDate} -&nbsp;
                  {celebration.title}
                </p>
              </div>
            </div>
            {celebration.title === 'Anniversary' ?
              <Calendar size={'18px'} />
            : <Cake size={'18px'} />}
          </div>
        ))}
      </div>
    </div>
  )
}
