import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import dp from '@src/assets/images/dpp.webp'

export const Admin = () => {
  const { handleLogout, authenticatedUser } = useAuth()
  const { fetchAllRecord, allUsers, handleUpdateRecord } = useCheckin()

  // const [id, setId] = useState<number | null>(null)
  const [isChecked, setIsChecked] = useState(false)

  useEffect(() => {
    fetchAllRecord('/users')
  }, [isChecked])

  useEffect(() => {
    authenticatedUser
    console.log('Updated allUsers state:', allUsers)
  }, [allUsers])
  console.log(authenticatedUser, 'authenticate user')
  const handleCheckboxChange = (userid: any) => {
    console.log('checkbox change id', userid)
    setIsChecked((prevChecked) => {
      const newChecked = !prevChecked
      handleUpdateRecord(`/users/${userid}`, { isCheckInEnabled: newChecked })
      return newChecked
    })
  }
  const employeesUser = allUsers?.filter((user) => user.role !== 'admin')
  return (
    <div className='font-primary'>
      <Button size='sm' onClick={handleLogout} className='ml-auto flex justify-end'>
        Log out
      </Button>
      <h6 className='text-center font-bold'>Users Data</h6>
      <div className='mt-3 flex-wrap justify-center gap-3 space-y-3 md:flex md:space-y-0 lg:gap-5'>
        {employeesUser?.map((user) => (
          <div
            key={user.id}
            // onClick={() => handleHistoryData(user.id)}
            className='rounded-lg border border-blue-100 bg-slate-100 p-3 shadow-md md:w-5/12'
          >
            <div className='flex justify-between'>
              <div className='w-3/5'>
                <p className='p-1'>
                  <span className='font-semibold'> Id : </span> {user.id}
                </p>
                <p className='p-1'>
                  <span className='font-semibold'> Name :</span> <span className='capitalize'> {user.firstName} </span>{' '}
                  {user.lastName}
                </p>
                <p className='p-1'>
                  <span className='font-semibold'> Email :</span> {user.email}
                </p>
                <p className='p-1'>
                  <span className='font-semibold'> Role :</span> <span className='capitalize'> {user.role} </span>
                </p>

                <div>
                  <label htmlFor={`checkbox-${user.id}`} className='flex space-x-3'>
                    <p className='rounded-lg bg-primary p-2 text-sm text-white'> Enable/disable</p>
                    <input
                      defaultChecked={user.isCheckInEnabled}
                      type='checkbox'
                      id={`checkbox-${user.id}`}
                      onChange={() => handleCheckboxChange(user.id)}
                    />
                  </label>
                </div>
              </div>
              <div className='w-1/5 overflow-hidden rounded-full'>
                <img src={dp} alt='' />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* <div>{id && <div> {id}</div>}</div> */}
    </div>
  )
}
// const handleCheckboxChange = (userid: any) => {
//   setIsChecked(!isChecked)
//   handleUpdateRecord(`/users/${2}`, { isCheckInEnabled: !isChecked })
//   console.log(userid)
// }
