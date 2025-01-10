import { useState } from 'react'
import { User } from 'lucide-react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { designationData, roleData } from '@src/pages/(root)/users/data'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

// import { FileUpload } from '@src/components/ui/fileUpload/FileUpload'

export default function UsersPage() {
  const { authenticatedUser } = useAuth()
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
  }
  const { createUser } = useCheckin()
  const [formData, setFormData] = useState(initialFormData)
  console.log(formData, 'formData')

  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e: any) => {
    if (!formData.profilePic?.trim()) {
      setFormData({ ...formData, profilePic: formData?.profilePic })
    }
    const updatedFormData = {
      ...formData,
      is_check_in_enabled: true,
    }
    createUser('auth/admin/register', updatedFormData)

    e.preventDefault()

    setFormData(initialFormData)
  }

  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {authenticatedUser.role === 'admin' && (
        <>
          <div className='space-y-7'>
            <div className='flex items-center justify-center gap-2'>
              <User />
              <h3 className='text-center font-primary text-xl font-bold'>Create User</h3>
            </div>
            <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-x-1 gap-y-5'>
              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='firstName'
                  name='firstName'
                  type='text'
                  label='First Name :'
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
                  label='Last Name  :'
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
                  label='Email  :'
                  value={formData.email}
                  placeholder='Email'
                  required={true}
                  onChange={handleChange}
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='password'
                  name='password'
                  type='password'
                  label='Password  :'
                  value={formData.password}
                  forget={false}
                  placeholder='Password'
                  required={true}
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
              />

              <Select label='Role' name='role' value={formData.role} options={roleData} handleChange={handleChange} />

              {/* <div className='col-span-12'>
                <FileUpload name='profilePic' label='Upload Image' onChange={handleChange} />
              </div> */}

              <Button className='col-span-12 text-sm' fullWidth shadow='sm' type='submit' size='xs'>
                Create User
              </Button>
            </form>
          </div>
        </>
      )}
    </div>
  )
}
{
  /* <div className='col-span-12 space-y-1.5 sm:col-span-6'>
                <label
                  htmlFor='designation'
                  className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'
                >
                  Designation :
                </label>
                <select
                  id='designation'
                  name='designation'
                  value={formData.designation}
                  onChange={handleChange}
                  className={`text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 text-foreground outline-none sm:text-sm sm:leading-6`}
                >
                  {designationData.map((designation, i) => (
                    <option
                      key={i}
                      disabled={designation === 'Select Designation'}
                      value={designation === 'Select Designation' ? '' : designation}
                    >
                      {designation}
                    </option>
                  ))}
                </select>
              </div> */
}
{
  /* <div className='col-span-12 space-y-1.5 sm:col-span-6'>
                <label
                  htmlFor='role'
                  className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'
                >
                  Role :
                </label>
                <select
                  id='role'
                  name='role'
                  value={formData.role}
                  onChange={handleChange}
                  className={`placeholder:text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 text-xs text-foreground outline-none sm:text-sm sm:leading-6`}
                >
                  {roleData.map((role, i) => (
                    <option key={i} disabled={role === 'Select Role'} value={role === 'Select Role' ? '' : role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div> */
}
