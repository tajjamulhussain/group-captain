import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { usePerformance } from '@src/hooks/usePerformance'
import ProfileHeader from '@src/components/userData/profileHeader/ProfileHeader'
import TopButtons from '@src/components/userData/topButtons/TopButtons'
import { UserInformations } from '@src/components/userData/userInformations/UserInformations'

const UserData = () => {
  const { user } = useAuth()

  const { fetchAllPerformanceRecord } = usePerformance()
  const { fetchSingleRecord } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const { fetchEmpFeature } = useEmpFeature()

  useEffect(() => {
    if (id) fetchEmpFeature(`employment-history/${id}`)
  }, [id])

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
    fetchAllPerformanceRecord(`progress/${id}`)
  }, [])

  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager', 'accounts'].includes(rol.name))

  return (
    <div>
      {userDataAcess && (
        <div className='px-4 py-8'>
          <div className='rounded-lg default:bg-white'>
            <TopButtons />
            <ProfileHeader />
            <div className=''>
              <UserInformations width='lg:w-[49.6%] w-full' startIndex={0} endIndex={6} />
            </div>
            <UserInformations width='w-full' startIndex={6} endIndex={9} />
          </div>
        </div>
      )}
    </div>
  )
}

export default UserData
