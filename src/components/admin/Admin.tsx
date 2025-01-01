import { useEffect, useState } from 'react'
import { Pencil } from 'lucide-react'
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
  }, [allUsers])

  const handleCheckboxChange = (userId: any, e: any) => {
    setIsChecked(e)
    handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: e })
  }

  const employeesUser = allUsers?.filter((user) => user.role !== 'admin')
  return (
    <div className='px-3 font-primary'>
      <Button size='sm' onClick={handleLogout} className='ml-auto flex justify-end'>
        Log out
      </Button>
      <h6 className='text-center font-bold'>Users Data</h6>
      <div className='mt-5 flex-wrap gap-8 lg:flex'>
        {employeesUser?.map((user) => (
          <div key={user.id} className='border-divider-200/50 relative rounded-md border p-3 shadow-md lg:w-[45%]'>
            <Pencil className='absolute right-5 top-4' color='gray' size={15} />
            <div className='flex gap-8 p-5'>
              <div className='w-28'>
                <img src={dp} className='rounded-full' />
              </div>
              <div className='space-y-2'>
                <p className='text-lg font-bold'>
                  <span className='capitalize'> {user.firstName} </span> {user.lastName}
                </p>

                <p className='font-medium'>{user.email}</p>

                <div>
                  <label htmlFor={`checkbox-${user.id}`} className='inline-flex cursor-pointer items-center'>
                    <input
                      type='checkbox'
                      value=''
                      id={`checkbox-${user.id}`}
                      defaultChecked={user.isCheckInEnabled}
                      className='peer sr-only'
                      onChange={(e) => handleCheckboxChange(user.id, e.target.checked)}
                    />
                    <div className="peer relative h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rtl:peer-checked:after:-translate-x-full dark:border-gray-600 dark:bg-gray-700 dark:peer-focus:ring-blue-800"></div>
                    <span className='ms-3 text-sm font-medium'>Enable</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
