import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useProfile } from '@src/hooks/useProfile'
import dp from '@src/assets/images/dpp.webp'

const Page = () => {
  const { user } = useAuth()
  const { fetchSingleRecord } = useCheckin()
  const profileData = useProfile()

  useEffect(() => {
    if (user?.id) {
      fetchSingleRecord(`users/${user.id}`)
    }
  }, [])

  if (!user) {
    return <div>Loading...</div> // Add a loading state
  }

  return (
    <div className='rounded-lg default:bg-white'>
      {/* Profile Header */}
      <div className='flex items-center gap-4 py-5'>
        <img
          src={user.profilePic ? user.profilePic : dp}
          alt={`${user.firstName} ${user.lastName}'s Avatar`}
          className='h-32 w-32 transform object-cover transition duration-300 hover:scale-110'
        />
        <div>
          <h2 className='text-3xl font-semibold capitalize'>
            {user.firstName} {user.lastName}
          </h2>
          <p className='capitalize'>{user.designation}</p>
        </div>
      </div>

      <div className=''>
        {profileData.map((info) => (
          <div key={info.heading} className='space-y-4 py-3'>
            <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
              {info.heading}
            </h3>
            <ul className='grid grid-cols-12 gap-5'>
              {info.userDetails.map((details) => (
                <li className={`col-span-6 ${details.value ? '' : 'hidden'}`} key={details.id}>
                  <div>
                    <strong className='text-lg'> {details.name}</strong>
                    <p>
                      {(() => {
                        if (details.type === 'boolean') {
                          return details.value ? 'Allotted' : 'Not Allotted'
                        }
                        if (details.type === 'Enable Check') {
                          return details.value ? 'Enable' : 'Disabled'
                        }
                        return details.value
                      })()}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Page
