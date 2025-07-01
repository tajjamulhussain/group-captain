import { useEffect, useState } from 'react'
import { Calendar, Clock, User } from 'lucide-react'
import 'react-datepicker/dist/react-datepicker.css'
import 'react-phone-input-2/lib/style.css'
import { useNavigate } from 'react-router-dom'
import { initialFormData } from '@src/contexts/checkinContext/initialData'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { useDesignation } from '@src/hooks/useDesignation'
import { useRoles } from '@src/hooks/useRoles'
import { useUserInput } from '@src/hooks/useUserInput'
import { CreateUserComp } from '@src/components/createUserComp/CreateUserComp'
import { Button } from '@src/components/ui/button'
import { FileUpload } from '@src/components/ui/fileUpload/FileUpload'
import { hasPermission } from '@src/utils/validations/hasPermission'
 
export const meta = {
  roles: ['admin', 'hr'],
}
 
const page = ({ permissions }: PageProps) => {
  const { fetchSingleRecord, handleUpdateRecord, handleDeleteRecord, createUser, formData, setFormData, userData } = useCheckin()
  const { fetchAllRoles, roles } = useRoles()
  const { designations, fetchAllDesignation } = useDesignation()
  const { fetchAllDepartments, departments } = useDepartments()
  const [isOpen, setIsOpen] = useState(false)
  const [employeeHistoryData, setEmployeeHistoryData] = useState({
    designation: false,
    employeeStatus: false,
    employmentType: false,
    joiningDate: false,
    lastDate: false,
  })
 
  const [imageUrl, setImageUrl] = useState<string | null>('')
 
  const createUsers = hasPermission(permissions, 'create:user')
  const updateUsers = hasPermission(permissions, 'update:user')
 
  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const userInputData = useUserInput(id)
 
  const navigate = useNavigate()
 
  const options = [
    { id: 1, label: 'designation', name: 'designation', icon: <User size={16} /> },
    { id: 2, label: 'employeeStatus', name: 'employee Status', icon: <Clock size={16} /> },
    { id: 3, label: 'employmentType', name: 'employment Type', icon: <User size={16} /> },
    { id: 4, label: 'joiningDate', name: 'joining Date', icon: <Calendar size={16} /> },
    { id: 5, label: 'lastDate', name: 'last Date', icon: <Calendar size={16} /> },
  ]
 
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
 
  const handleClick = () => {
    setIsOpen(!isOpen)
  }
  type EmployeeHistoryKey = keyof typeof employeeHistoryData
 
  const handleOptionToggle = (label: EmployeeHistoryKey) => {
    setEmployeeHistoryData((prevState) => ({
      ...prevState,
      [label]: !prevState[label],
    }))
  }
  let filteredUserInputData = userInputData.filter(
    (item) =>
      item.name !== 'designation' &&
      item.name !== 'employeeStatus' &&
      item.name !== 'employmentType' &&
      item.name !== 'joiningDate' &&
      item.name !== 'lastDate',
  )
  let employeeHistroryFilteredData = userInputData.filter(
    (item) =>
      (item.name === 'designation' ) ||
      (item.name === 'employeeStatus' ) ||
      (item.name === 'employmentType' ) ||
      (item.name === 'joiningDate' ) ||
      (item.name === 'lastDate' ),
  )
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
              {filteredUserInputData.map((userinput) => (
                <CreateUserComp userinput={userinput} handleDateChange={handleDateChange} handleChange={handleChange} />
              ))}
 
              <div className='col-span-12'>
                <FileUpload
                  name='profilePic'
                  onChange={handleChange}
                  defaultvalue={formData.profilePic}
                  imageUrl={imageUrl}
                  setImageUrl={setImageUrl}
                />
              </div>
              {/*  */}
              <div className='relative col-span-12 flex justify-end'>
                <Button className='w-1' icon='ellipsis-vertical' onClick={handleClick} />
 
                {isOpen && (
                  <div className='absolute right-0 top-full z-10 w-56 rounded-md bg-white pb-4 shadow-lg'>
                    <ul>
                      {options.map((option) => (
                        <li
                          key={option.id}
                          className={`flex w-full cursor-pointer items-center gap-2 px-4 py-2 font-primary font-semibold capitalize`}
                          onClick={() => handleOptionToggle(option.label as any)}
                        >
                          {option.icon} {option.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
 
              {/*  */}
              {employeeHistroryFilteredData.map((userinput) => (
                <CreateUserComp userinput={userinput} handleDateChange={handleDateChange} handleChange={handleChange} />
              ))}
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
                className={`text-sm ${id === null ? 'col-span-12 mx-auto max-w-max px-5' : 'col-span-6'}`}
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