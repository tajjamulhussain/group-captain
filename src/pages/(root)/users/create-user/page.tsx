import { useEffect } from 'react'
import { User } from 'lucide-react'
import 'react-datepicker/dist/react-datepicker.css'
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'
import { useNavigate } from 'react-router-dom'
import { initialFormData } from '@src/contexts/checkinContext/initialData'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { useDesignation } from '@src/hooks/useDesignation'
import { useRoles } from '@src/hooks/useRoles'
import { statusData } from '@src/pages/(root)/users/data'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin', 'hr'],
}

const page = ({ permissions }: PageProps) => {
  const { fetchSingleRecord, handleUpdateRecord, handleDeleteRecord, createUser, formData, setFormData, userData } = useCheckin()
  const { fetchAllRoles, roles } = useRoles()
  const { designations, fetchAllDesignation } = useDesignation()
  const { fetchAllDepartments, departments } = useDepartments()

  const createUsers = hasPermission(permissions, 'create:user')
  const updateUsers = hasPermission(permissions, 'update:user')

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRoles('roles')
    fetchAllDesignation('designations')
    fetchAllDepartments('departments')
  }, [])

  useEffect(() => {
    if (id !== null) {
      fetchSingleRecord(`users/${id}`)
      fetch
    } else if (id === null) {
      setFormData(initialFormData)
    }
  }, [id])

  useEffect(() => {
    if (userData && id !== null) {
      setFormData((prevFormData) => ({
        ...prevFormData,
        firstName: userData.first_name,
        lastName: userData.last_name,
        email: userData.email,
        password: userData.password,
        phone: userData.phone ?? '',
        designation: designations.find((desig) => desig?.name === userData.designation)?.id || '',
        cnicNumber: userData.cnic_number ?? '',
        profilePic: userData.profile_pic,
        department: [userData?.department?.id],
        roleId: [userData?.roles[0]?.id],
        employeeStatus: userData.employee_status,
        joiningDate: userData.joining_date,
        lastDate: userData.last_date,
        annualLeaveBalance: userData?.annual_leave_balance,
        casualLeaveBalance: userData?.casual_leave_balance,
      }))
    } else if (id === null) {
      setFormData(initialFormData)
    }
  }, [userData, id])

  const handleChange = (e: { name: string; value: any } | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if ('name' in e) {
      const { name, value } = e
      console.log('value', value)
      if (name === 'phone') {
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }))
      }
    } else {
      const { name, value } = e.target

      if (name === 'roleId') {
        const role = roles?.find((role) => role?.name === value)
        const roleId = role ? [role?.id] : []
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: roleId,
        }))
      } else if (name === 'department') {
        const dept = departments?.find((dept: any) => dept?.name === value)
        const deptt = dept ? [dept?.id] : []
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: deptt,
        }))
      } else if (name === 'designation') {
        const desig = designations.find((desig) => desig?.name === value)
        const desigg = desig ? desig?.id : ''
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: desigg,
        }))
      } else if (name === 'annualLeaveBalance' || name === 'casualLeaveBalance') {
        // Handle empty input (e.g., backspace)
        const numericValue = value === '' ? 0 : Number(value)
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: numericValue,
        }))
      } else {
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }))
      }
    }
  }

  const handleJoinDate = (e: any) => {
    setFormData({ ...formData, joiningDate: e.toString() })
  }

  const handleLastDate = (e: any) => {
    setFormData({ ...formData, lastDate: e.toString() })
  }
  const handleSubmit = async (e: any) => {
    e.preventDefault()

    // Ensure profilePic is set correctly
    if (!formData.profilePic?.trim()) {
      setFormData({ ...formData, profilePic: formData?.profilePic })
    }

    // Create updated form data with consistent property names
    const updatedFormData = {
      ...formData,
    }

    // Submit the form data
    if (id === null) {
      await createUser('auth/admin/register', updatedFormData)
    } else {
      await handleUpdateRecord(`users/${id}`, updatedFormData)
    }
  }
  const handleDeleteUser = async () => {
    await handleDeleteRecord(`users/${id}`)
    navigate('/users')
  }

  console.log('formData', formData)
  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {(createUsers || updateUsers) && (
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
                  label='First Name '
                  value={formData?.firstName}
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
                  label='Last Name  '
                  value={formData?.lastName}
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
                  label='Email '
                  value={formData?.email}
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
                  label='Password '
                  value={formData?.password}
                  forget={false}
                  placeholder='Password'
                  required={id === null ? true : false}
                  onChange={handleChange}
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <h4 className='mb-1 ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
                  Enter Your Phone Number
                </h4>
                <PhoneInput
                  country={'Pakistan'}
                  value={formData?.phone}
                  onChange={(value) => handleChange({ name: 'phone', value })}
                  inputStyle={{
                    width: '100%',
                    height: '40px',
                    borderRadius: '6px',
                  }}
                  containerStyle={{
                    width: '100%',
                  }}
                  enableSearch={true}
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <Input
                  id='cnicNumber'
                  name='cnicNumber'
                  type='text'
                  label='CNIC Number'
                  value={formData?.cnicNumber}
                  placeholder='32101-1212127-1'
                  onChange={handleChange}
                  maxLength={15}
                />
              </div>

              <div className='col-span-12 space-y-1.5 sm:col-span-6'>
                <Select
                  label='Designation'
                  name='designation'
                  // value={formData.designation}
                  value={
                    designations?.find((desig: any) => desig?.id === formData.designation)?.name ||
                    (userData && id !== null && userData?.designation) ||
                    ''
                  }
                  options={designations}
                  handleChange={handleChange}
                  required={true}
                  selectText='Select Designation'
                />
              </div>
              <div className='col-span-12 space-y-1.5 sm:col-span-6'>
                <Select
                  label='Role'
                  name='roleId'
                  value={
                    roles?.find((role) => role?.id === formData.roleId[0])?.name ||
                    (userData && id !== null && userData?.roles[0]?.name) ||
                    ''
                  }
                  options={roles}
                  handleChange={handleChange}
                  required={true}
                  selectText='Select Role'
                />
              </div>
              <div className='col-span-12 space-y-1.5 sm:col-span-6'>
                <Select
                  label='Department'
                  name='department'
                  value={
                    departments?.find((dept: any) => dept?.id === formData.department[0])?.name ||
                    (userData && id !== null && userData?.department?.name) ||
                    ''
                  }
                  options={departments}
                  handleChange={handleChange}
                  selectText='Select Department'
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <Select
                  label='Status'
                  name='employeeStatus'
                  value={formData?.employeeStatus}
                  options={statusData}
                  handleChange={handleChange}
                />
              </div>
              <div className='col-span-12 sm:col-span-6'>
                <DatePick
                  handleChange={handleJoinDate}
                  label='Joining Date '
                  placeholder='Joining Date'
                  selectedDate={formData?.joiningDate}
                  name='joiningDate'
                />
              </div>
              <div className='col-span-12 sm:col-span-6'>
                <DatePick
                  handleChange={(date) => handleLastDate(date)}
                  label='Last Date '
                  placeholder='Last Date'
                  selectedDate={formData?.lastDate}
                  name='lastDate'
                />
              </div>

              <div className={` ${id === null ? 'hidden' : 'col-span-12 sm:col-span-6'}`}>
                <Input
                  id='casualLeaveBalance'
                  name='casualLeaveBalance'
                  type='text'
                  label='Casual Leave balance '
                  value={formData?.casualLeaveBalance}
                  placeholder='casual Leave balance'
                  onChange={handleChange}
                />
              </div>
              <div className={` ${id === null ? 'hidden' : 'col-span-12 sm:col-span-6'}`}>
                <Input
                  id='annualLeaveBalance'
                  name='annualLeaveBalance'
                  type='text'
                  label='Annual leave balance '
                  value={formData?.annualLeaveBalance}
                  placeholder='Annual leave balance'
                  onChange={handleChange}
                />
              </div>

              <div className={` ${id === null ? 'hidden' : 'col-span-12 sm:col-span-6'}`}></div>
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
