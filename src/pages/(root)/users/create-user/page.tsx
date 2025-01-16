import { useEffect, useState } from 'react'
// import { format } from 'date-fns'
import { User } from 'lucide-react'
import 'react-datepicker/dist/react-datepicker.css'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { departmentIdData, designationData, roleData, statusData } from '@src/pages/(root)/users/data'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { authenticatedUser } = useAuth()
  const { fetchSingleRecord, userData, handleUpdateRecord, handleDeleteRecord } = useCheckin()
  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const navigate = useNavigate()

  console.log(userData, 'user data state>>>>>>>>>>>>>>')
  const initialFormData = {
    firstName: '',
    lastName: '',
    role: '',
    email: '',
    password: '',
    phone: '',
    designation: '',
    cnicNumber: '',
    profilePic: '',
    departmentId: '',
    employeeStatus: '',
    joiningDate: null,
    lastDate: null,
  }
  const { createUser } = useCheckin()
  const [formData, setFormData] = useState(userData || initialFormData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id !== null) {
      fetchSingleRecord(`users/${id}`)
      setLoading(false)
    } else {
      setFormData(initialFormData)
      setLoading(false)
    }
  }, [id])
  console.log(formData, 'form data>>>>')
  useEffect(() => {
    if (userData && id !== null && !loading) {
      setFormData(userData)
    }
  }, [userData, id, loading])
  //
  //

  const handleChange = (e: any) => {
    if (e?.target) {
      const { name, value } = e.target
      setFormData({ ...formData, [name]: value })
    }

    console.log(e, 'e>>>>> change>>>')
  }
  const handleJoinDate = (e: any) => {
    const dt = e.toString()
    console.log(dt, 'type of e')
    setFormData({ ...formData, joiningDate: dt })
  }
  const handleLastDate = (e: any) => {
    const dt = e.toString()

    setFormData({ ...formData, lastDate: dt })
  }

  const handleSubmit = (e: any) => {
    if (!formData.profilePic?.trim()) {
      setFormData({ ...formData, profilePic: formData?.profilePic })
    }
    const updatedFormData = {
      ...formData,
      is_check_in_enabled: true,
    }
    id === null ?
      (createUser('auth/admin/register', updatedFormData), setFormData(initialFormData))
    : handleUpdateRecord(`users/${id}`, updatedFormData),
      //  navigate('/users')

      e.preventDefault()
  }
  const handleDeleteUser = async () => {
    await handleDeleteRecord(`users/${id}`)
    navigate('/users')
  }

  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {authenticatedUser.role === 'admin' && (
        <>
          <div className='space-y-7'>
            <div className='flex items-center justify-center gap-2'>
              <User />
              <h3 className='text-center font-primary text-xl font-bold'>{id === null ? 'Create user' : 'Update user'}</h3>
            </div>
            <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-x-1 gap-y-5'>
              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='firstName'
                  name='firstName'
                  type='text'
                  label='First Name : *'
                  value={formData.firstName}
                  placeholder='First Name'
                  required={true}
                  onChange={handleChange}
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='lastName'
                  name='lastName'
                  type='text'
                  label='Last Name  : *'
                  value={formData.lastName}
                  placeholder='Last Name'
                  required={true}
                  onChange={handleChange}
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='email'
                  name='email'
                  type='text'
                  label='Email  : *'
                  value={formData.email}
                  placeholder='Email'
                  required={true}
                  onChange={handleChange}
                />
              </div>

              <div className={`col-span-12 ${id === null ? '' : 'hidden'} sm:col-span-6`}>
                <Input
                  id='password'
                  name='password'
                  type='password'
                  label='Password  : *'
                  value={formData.password}
                  forget={false}
                  placeholder='Password'
                  required={id === null ? true : false}
                  onChange={handleChange}
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='phone'
                  name='phone'
                  type='tel'
                  label='Phone  :'
                  value={formData.phone}
                  placeholder='Phone'
                  onChange={handleChange}
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='cnicNumber'
                  name='cnicNumber'
                  type='text'
                  label='CNIC Number  :'
                  value={formData.cnicNumber}
                  placeholder='32101-1212127-1'
                  onChange={handleChange}
                  maxLength={15}
                />
              </div>

              <Select
                label='Designation'
                name='designation'
                value={formData.designation}
                options={designationData}
                handleChange={handleChange}
                required={true}
              />

              <Select
                label='Role'
                name='role'
                value={formData.role}
                options={roleData}
                handleChange={handleChange}
                required={true}
              />

              <Select
                label='Department'
                name='departmentId'
                value={formData?.departmentId}
                options={departmentIdData}
                handleChange={handleChange}
              />
              <Select
                label='Status'
                name='employeeStatus'
                value={formData.employeeStatus}
                options={statusData}
                handleChange={handleChange}
              />
              <div className='col-span-12 sm:col-span-6'>
                <DatePick
                  handleChange={handleJoinDate}
                  label='Joining Date :'
                  placeholder='Joining Date'
                  selectedDate={formData?.joiningDate}
                  name='joiningDate'
                />
              </div>
              <div className='col-span-12 sm:col-span-6'>
                <DatePick
                  handleChange={(date) => handleLastDate(date)}
                  label='Last Date :'
                  placeholder='Last Date'
                  selectedDate={formData?.lastDate}
                  name='lastDate'
                />
              </div>
              <div className={`text-sm ${id === null ? 'hidden' : 'col-span-6'}`}></div>
              <Button
                onClick={handleDeleteUser}
                className={`text-sm ${id === null ? 'hidden' : 'col-span-6'}`}
                fullWidth
                shadow='sm'
                size='xs'
              >
                Delete
              </Button>
              <Button
                className={`text-sm ${id === null ? 'col-span-12' : 'col-span-6'}`}
                fullWidth
                shadow='sm'
                type='submit'
                size='xs'
              >
                {id === null ? 'Create user' : 'Update'}
              </Button>
            </form>
          </div>
        </>
      )}
    </div>
  )
}

export default page
