import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useUserData } from '@src/hooks/useUserData'
import { Button } from '@src/components/ui/button'
import { Heading } from '@src/components/userData/heading/Heading'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'
import dp from '@src/assets/images/dpp.webp'

const UserData = () => {
  const { user } = useAuth()
  const userInformation = useUserData()
  const { fetchSingleRecord, userData } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager'].includes(rol.name))

  const createUserAcess = user?.roles.find((rol) => ['admin', 'hr'].includes(rol.name))

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
  }, [])
  console.log('user', userData)
  return (
    <div>
      {userDataAcess && (
        <div className='px-4 py-8'>
          <div className='rounded-lg default:bg-white'>
            {createUserAcess && (
              <div className='flex justify-end'>
                <Link to={`/users/create-user/?id=${userData?.id}`}>
                  <Button icon='pen' />
                </Link>
              </div>
            )}

            {/* Profile Header */}
            <div className='flex items-center gap-4 py-5'>
              <img
                src={dp}
                alt='User Avatar'
                className='h-32 w-32 transform object-cover transition duration-300 hover:scale-110'
              />
              <div className=''>
                <h2 className='text-3xl font-semibold capitalize'>
                  {userData?.first_name} {userData?.last_name}
                </h2>
                <p className='capitalize'> {userData?.designation} </p>
                <p className='capitalize'>{userData?.department?.description && userData?.department?.description}</p>
              </div>
            </div>
            {/* User Information */}
            <div className=''>
              {/* Personal Information */}
              {userInformation.map((info) => (
                <div className='py-3' key={info.heading}>
                  <Heading heading={info.heading} />
                  <ul className='mt-4 grid w-full grid-cols-12 space-y-2 px-3'>
                    {info.userDetails.map((details) => (
                      <li className='col-span-6' key={details.id}>
                        <strong className='text-lg'> {details.name}</strong>
                        <p>
                          {/* {details.type === 'boolean' ?
                            details.value ?
                              'Allotted'
                            : 'Not Allotted'
                          : details.name === 'Enable Check ' ?
                            'Enable'
                          : details.value || '-'} */}
                          {/*  */}
                          {/* {details.type === 'boolean' ?
                            details.value ?
                              'Allotted'
                            : 'Not Allotted'
                          : ''}
                          {details.type === 'Enable Check' ?
                            details.value ?
                              'Enable'
                            : 'Disabled'
                          : ''}
                          {details.type !== 'Enable Check' && details.type !== 'Enable Check' ? details.value : ''} */}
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
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <UserTable />
        </div>
      )}
    </div>
  )
}

export default UserData
