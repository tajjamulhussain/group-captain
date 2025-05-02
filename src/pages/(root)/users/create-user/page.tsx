import { useEffect, useState } from 'react'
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
import { useUserInput } from '@src/hooks/useUserInput'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { FileUpload } from '@src/components/ui/fileUpload/FileUpload'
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

  const [imageUrl, setImageUrl] = useState<string | null>('')

  const createUsers = hasPermission(permissions, 'create:user')
  const updateUsers = hasPermission(permissions, 'update:user')

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const userInputData = useUserInput(id)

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
  console.log('userData', userData)

  useEffect(() => {
    if (userData && id !== null) {
      const [workFrom, workTo] = (userData?.add_working_days || '').split(' to ')
      setFormData((prevFormData) => ({
        ...prevFormData,
        firstName: userData.first_name,
        lastName: userData.last_name,
        email: userData.email,
        password: userData.password && !id,
        phone: userData.phone ?? '',
        designation: designations.find((desig) => desig?.name === userData.designation)?.id || '',
        cnicNumber: userData.cnic_number ?? '',
        profilePic: imageUrl ?? '',
        department: [userData?.department?.id],
        dateOfBirth: userData.date_of_birth,
        roleId: [userData?.roles[0]?.id],
        employeeStatus: userData.employee_status,
        employmentType: userData.employment_type,
        joiningDate: userData.joining_date,
        lastDate: userData.last_date,
        annualLeaveBalance: userData?.annual_leave_balance,
        casualLeaveBalance: userData?.casual_leave_balance,
        addWorkingDays: userData?.add_working_days,
        workFrom,
        workTo,
      }))
    } else if (id === null) {
      setFormData(initialFormData)
    }
  }, [userData, id])

  const handleChange = (e: { name: string; value: any } | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if ('name' in e) {
      const { name, value } = e

      if (name === 'phone') {
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: value,
        }))
      }
    } else {
      const { name, value } = e.target

      if (name === 'roleId' || name === 'department' || name === 'designation') {
        const roleDept =
          name === 'roleId' ? roles
          : name === 'department' ? departments
          : designations
        const role = roleDept?.find((role) => role?.name === value)
        const roleId = role && name !== 'designation' ? [role.id] : role?.id
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: roleId,
        }))
      } else {
        let zzz = name === 'annualLeaveBalance' || name === 'casualLeaveBalance' ? Number(value) : value
        setFormData((prevFormData) => ({
          ...prevFormData,
          [name]: zzz,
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
  const handleDateOfBirth = (e: any) => {
    setFormData({ ...formData, dateOfBirth: e.toString() })
  }
  const handleDateChange = (name: string, date: Date) => {
    if (name === 'joiningDate') {
      handleJoinDate(date)
    } else if (name === 'lastDate') {
      handleLastDate(date)
    } else if (name === 'dateOfBirth') {
      handleDateOfBirth(date)
    }
  }
  const handleSubmit = async (e: any) => {
    e.preventDefault()

    const updatedFormData: Record<string, any> = { ...formData }

    if (formData.workFrom && formData.workTo) {
      updatedFormData.addWorkingDays = `${formData.workFrom} to ${formData.workTo}`
    } else {
      delete updatedFormData.addWorkingDays
    }

    if (!formData.profilePic?.trim()) {
      delete updatedFormData.profilePic
    }

    if (id === null) {
      await createUser('auth/admin/register', updatedFormData)
      await setImageUrl('')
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
              {userInputData.map((userinput) =>
                userinput.inputType === 'input' ?
                  <div
                    key={userinput.id}
                    className={`col-span-12 sm:col-span-6 ${!id && (userinput.name === 'annualLeaveBalance' || userinput.name === 'casualLeaveBalance') ? 'hidden' : ''} ${id && userinput.name === 'password' ? 'hidden' : ''}`}
                  >
                    <Input
                      id={userinput.id}
                      name={userinput.name}
                      type={userinput.type}
                      label={userinput.label}
                      value={userinput.value}
                      placeholder={userinput.placeholder}
                      required={userinput.required}
                      onChange={handleChange}
                    />{' '}
                  </div>
                : userinput.inputType === 'select' ?
                  <div className='col-span-12 sm:col-span-6'>
                    <Select
                      label={userinput.label}
                      name={userinput.name}
                      value={userinput.value}
                      options={userinput.selectOptions}
                      handleChange={handleChange}
                      required={userinput.required}
                      selectText={userinput.placeholder}
                    />
                  </div>
                : userinput.inputType === 'datePicker' ?
                  <div className='col-span-12 sm:col-span-6'>
                    <DatePick
                      handleChange={(date: Date) => handleDateChange(userinput.name, date)}
                      label={userinput.label}
                      placeholder={userinput.placeholder as string}
                      selectedDate={userinput.selectedDate}
                      name={userinput.name}
                    />
                  </div>
                : <div className='col-span-12 sm:col-span-6'>
                    <h4 className='mb-1 ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
                      Enter Your Phone Number
                    </h4>
                    <PhoneInput
                      country={'Pakistan'}
                      value={userinput.value}
                      onChange={(value) => handleChange({ name: 'phone', value })}
                      inputStyle={{
                        width: '100%',
                        // height: '40px',
                        borderRadius: '6px',
                      }}
                      containerStyle={{
                        width: '100%',
                      }}
                      enableSearch={true}
                    />
                  </div>,
              )}
              <div className='col-span-12'>
                <FileUpload
                  name='profilePic'
                  onChange={handleChange}
                  defaultvalue={formData.profilePic}
                  imageUrl={imageUrl}
                  setImageUrl={setImageUrl}
                />
              </div>
              <div className={` ${id === null ? 'hidden' : 'col-span-12'}`}></div>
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
