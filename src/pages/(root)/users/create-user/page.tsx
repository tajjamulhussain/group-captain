import { useEffect, useState } from 'react'
import { User, Plus, UserCircle, Briefcase, Phone, Shield, CreditCard } from 'lucide-react'
import 'react-datepicker/dist/react-datepicker.css'
import 'react-phone-input-2/lib/style.css'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { initialFormData } from '@src/contexts/checkinContext/initialData'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { useDesignation } from '@src/hooks/useDesignation'
import { useRoles } from '@src/hooks/useRoles'
import { useUserInput } from '@src/hooks/useUserInput'
import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { CreateUserComp } from '@src/components/createUserComp/CreateUserComp'
import { EmploymentHistoryItem } from '@src/components/createUserComp/EmploymentHistoryItem'
import { Button } from '@src/components/ui/button'
import { FileUpload } from '@src/components/ui/fileUpload/FileUpload'
import { hasPermission } from '@src/utils/validations/hasPermission'
import { createRecordApi } from '@src/api/endpoints'
import { employmentType, statusData } from '@src/pages/(root)/users/data'
 
export const meta = {
  roles: ['admin', 'hr'],
}
 
interface EmploymentHistory {
  designation: string
  employmentType: string
  employeeStatus: string
  startDate: Date | null
  endDate: Date | null
  workFrom: string
  workTo: string
  id?: string
  dbId?: number // Database ID for existing records
}

const page = ({ permissions }: PageProps) => {
  const { fetchSingleRecord, handleUpdateRecord, handleDeleteRecord, formData, setFormData, userData } = useCheckin()
  const { fetchAllRoles, roles } = useRoles()
  const { designations, fetchAllDesignation } = useDesignation()
  const { fetchAllDepartments, departments } = useDepartments()
  const { fetchEmpFeature, singlEmpFeature, createEmpFeature } = useEmpFeature()

  const [imageUrl, setImageUrl] = useState<string | null>('')
  const [employmentHistories, setEmploymentHistories] = useState<(EmploymentHistory & { id: string })[]>([
    {
      id: `emp-${Date.now()}`,
      designation: '',
      employmentType: '',
      employeeStatus: 'Probation',
      startDate: null,
      endDate: null,
      workFrom: '',
      workTo: '',
    },
  ])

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
      fetchEmpFeature(`employment-history/${id}`)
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
        bankName: userData?.bank_name || '',
        accountNumber: userData?.account_number || '',
        accountTitle: userData?.account_title || '',
        iban: userData?.iban || '',
        branchCode: userData?.branch_code || '',
        branchName: userData?.branch_name || '',
      }))

      // Load employment histories from database
      const currentDesignationId = designations.find((desig) => desig?.name === userData.designation)?.id || ''
      const [workFromHist, workToHist] = (userData?.add_working_days || '').split(' to ')

      if (singlEmpFeature && singlEmpFeature.length > 0) {
        // Convert DB employment histories to the format we need
        // Keep newest first (at top), but we'll reverse the numbering in display
        const historiesFromDB = singlEmpFeature.map((history: any, index: number) => {
          // For the first history (newest/latest), merge with user's current data (employeeStatus and working days)
          const isFirstHistory = index === 0
          
          // Find designation by matching the name (case-insensitive, trimmed)
          const designationName = history.designation ? String(history.designation).trim() : ''
          const foundDesignation = designations.find((desig: any) => 
            desig?.name && String(desig.name).trim().toLowerCase() === designationName.toLowerCase()
          )
          
          // Only use currentDesignationId as fallback for the first (most recent) history
          // For other histories, if designation not found, leave it empty
          const designationId = foundDesignation?.id 
            ? String(foundDesignation.id) 
            : (isFirstHistory && currentDesignationId ? String(currentDesignationId) : '')
          
          return {
            id: `emp-${history.id || Date.now()}-${index}`,
            dbId: history.id, // Store the database ID
            designation: designationId,
            employmentType: history.employment_type || (isFirstHistory ? userData.employment_type : ''),
            employeeStatus: isFirstHistory ? userData.employee_status || 'Probation' : 'Probation',
            startDate: history.start_date ? new Date(history.start_date) : (isFirstHistory && userData.joining_date ? new Date(userData.joining_date) : null),
            endDate: history.end_date ? new Date(history.end_date) : (isFirstHistory && userData.last_date ? new Date(userData.last_date) : null),
            workFrom: isFirstHistory ? (history.work_from || workFromHist || '') : (history.work_from || ''),
            workTo: isFirstHistory ? (history.work_to || workToHist || '') : (history.work_to || ''),
          }
        })
        setEmploymentHistories(historiesFromDB)
      } else {
        // If no employment history in DB, create one from user's current data
        setEmploymentHistories([
          {
            id: `emp-current-${Date.now()}`,
            designation: typeof currentDesignationId === 'number' ? String(currentDesignationId) : (currentDesignationId || ''),
            employmentType: userData.employment_type || '',
            employeeStatus: userData.employee_status || 'Probation',
            startDate: userData.joining_date ? new Date(userData.joining_date) : null,
            endDate: userData.last_date ? new Date(userData.last_date) : null,
            workFrom: workFromHist || '',
            workTo: workToHist || '',
          },
        ])
      }
    } else if (id === null) {
      setFormData(initialFormData)
      setEmploymentHistories([
        {
          id: `emp-${Date.now()}`,
          designation: '',
          employmentType: '',
          employeeStatus: 'Probation',
          startDate: null,
          endDate: null,
          workFrom: '',
          workTo: '',
        },
      ])
    }
  }, [userData, id, singlEmpFeature, designations])
 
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
  const handleAddEmploymentHistory = () => {
    const newEmployment: EmploymentHistory & { id: string } = {
      id: `emp-${Date.now()}-${Math.random()}`,
      dbId: undefined, // New record, no database ID yet
      designation: '',
      employmentType: '',
      employeeStatus: 'Probation',
      startDate: null,
      endDate: null,
      workFrom: '',
      workTo: '',
    }
    // Add new employment at the beginning of the array (top of the list)
    // This ensures new items appear at the top, pushing existing ones down
    setEmploymentHistories((prevHistories) => {
      const updated = [newEmployment, ...prevHistories]
      return updated
    })
  }

  const handleRemoveEmploymentHistory = (arrayIndex: number) => {
    if (employmentHistories.length > 1) {
      setEmploymentHistories(employmentHistories.filter((_, i) => i !== arrayIndex))
    }
  }

  const handleEmploymentHistoryChange = (index: number, field: string, value: any) => {
    const updated = [...employmentHistories]
    updated[index] = {
      ...updated[index],
      [field]: value,
    }
    setEmploymentHistories(updated)
  }

  const handleSubmit = async (e: any) => {
    e.preventDefault()

    const updatedFormData: Record<string, any> = { ...formData }

    // Set the first employment history as the current designation/employment type for user creation
    if (employmentHistories.length > 0 && employmentHistories[0].designation) {
      updatedFormData.designation = employmentHistories[0].designation
      updatedFormData.employmentType = employmentHistories[0].employmentType
      updatedFormData.employeeStatus = employmentHistories[0].employeeStatus
      if (employmentHistories[0].startDate) {
        updatedFormData.joiningDate = employmentHistories[0].startDate.toString()
      }
      if (employmentHistories[0].endDate) {
        updatedFormData.lastDate = employmentHistories[0].endDate.toString()
      }
      // Set working days from first employment history
      if (employmentHistories[0].workFrom && employmentHistories[0].workTo) {
        updatedFormData.addWorkingDays = `${employmentHistories[0].workFrom} to ${employmentHistories[0].workTo}`
      }
    }

    // Remove workFrom and workTo from formData if they exist
    delete updatedFormData.workFrom
    delete updatedFormData.workTo

    if (!formData.profilePic?.trim()) {
      delete updatedFormData.profilePic
    }

    if (id === null) {
      // Create new user
      // We need to get the user ID from the response, so we'll make the API call directly
      try {
        const userResponse: any = await createRecordApi('auth/admin/register', updatedFormData)
        toast.success(userResponse.message)
        await setImageUrl('')
        setFormData(initialFormData)
        
        // Get the created user ID from the response
        const createdUserId = userResponse?.result?.id || userResponse?.data?.id
        
        if (createdUserId && employmentHistories.length > 0) {
          // Save employment histories for the new user
          for (const history of employmentHistories) {
            if (history.designation && history.startDate) {
              // Find designation name by ID - handle both string and number IDs
              const designationId = typeof history.designation === 'string' ? parseInt(history.designation, 10) : history.designation
              const foundDesignation = designations.find((d: any) => 
                d.id === designationId || 
                String(d.id) === String(history.designation) ||
                d.id === Number(history.designation)
              )
              const designationName = foundDesignation?.name
              
              if (!designationName) {
                toast.warning(`Designation not found for employment history. Please select a valid designation.`)
                continue // Skip this history if designation not found
              }
              
              await createEmpFeature('employment-history', {
                userId: createdUserId,
                designation: designationName,
                employmentType: history.employmentType,
                startDate: history.startDate.toISOString().split('T')[0],
                endDate: history.endDate ? history.endDate.toISOString().split('T')[0] : null,
                workFrom: history.workFrom || null,
                workTo: history.workTo || null,
              })
            }
          }
          
          // Reload employment histories from database to get dbId values
          await fetchEmpFeature(`employment-history/${createdUserId}`)
        }
      } catch (error: any) {
        if (error?.code) {
          toast.warning(error.message)
        } else {
          toast.warning('Failed to create user. Please try again.')
        }
      }
    } else {
      // Update existing user - send employment histories in the same request
      // Prepare employment histories data for the API
      const employmentHistoriesData = employmentHistories
        .filter((history) => history.designation && history.startDate) // Only include valid entries
        .map((history) => {
          // Find designation name by ID - handle both string and number IDs
          const designationId = typeof history.designation === 'string' ? parseInt(history.designation, 10) : history.designation
          const foundDesignation = designations.find((d: any) => 
            d.id === designationId || 
            String(d.id) === String(history.designation) ||
            d.id === Number(history.designation)
          )
          const designationName = foundDesignation?.name
          
          if (!designationName) {
            toast.warning(`Designation not found for employment history. Please select a valid designation.`)
            throw new Error(`Designation not found for ID: ${history.designation}`)
          }
          
          return {
            dbId: history.dbId || null,
            designation: designationName,
            employmentType: history.employmentType,
            startDate: history.startDate ? history.startDate.toISOString().split('T')[0] : '',
            endDate: history.endDate ? history.endDate.toISOString().split('T')[0] : null,
            workFrom: history.workFrom || null,
            workTo: history.workTo || null,
          }
        })

      // Add employment histories to the update request
      updatedFormData.employmentHistories = employmentHistoriesData

      const response: any = await handleUpdateRecord(`users/${id}`, updatedFormData)
      
      // Update employment histories state from response if provided
      if (response?.employmentHistories && Array.isArray(response.employmentHistories)) {
        const historiesFromResponse = response.employmentHistories.map((history: any, index: number) => {
          const isFirstHistory = index === 0
          const [workFromHist, workToHist] = (userData?.add_working_days || '').split(' to ')
          
          // Find designation ID by matching the name from database (case-insensitive, trimmed)
          const designationName = history.designation ? String(history.designation).trim() : ''
          const foundDesignation = designations.find((desig: any) => 
            desig?.name && String(desig.name).trim().toLowerCase() === designationName.toLowerCase()
          )
          const designationId = foundDesignation?.id ? String(foundDesignation.id) : ''
          
          return {
            id: `emp-${history.id || Date.now()}-${index}`,
            dbId: history.id,
            designation: designationId,
            employmentType: history.employment_type || '',
            employeeStatus: isFirstHistory ? (userData?.employee_status || 'Probation') : 'Probation',
            startDate: history.start_date ? new Date(history.start_date) : null,
            endDate: history.end_date ? new Date(history.end_date) : null,
            workFrom: isFirstHistory ? (history.work_from || workFromHist || '') : (history.work_from || ''),
            workTo: isFirstHistory ? (history.work_to || workToHist || '') : (history.work_to || ''),
          }
        })
        setEmploymentHistories(historiesFromResponse)
      }
    }
  }
  const handleDeleteUser = async () => {
    await handleDeleteRecord(`users/${id}`)
    navigate('/users')
  }
 
  // const handleClick = () => {
  //   setIsOpen(!isOpen)
  // }

  // let filteredUserInputData = userInputData.filter(
  //   (item) =>
  //     item.name !== 'designation' &&
  //     item.name !== 'employeeStatus' &&
  //     item.name !== 'employmentType' &&
  //     item.name !== 'joiningDate' &&
  //     item.name !== 'lastDate',
  // )
  // let employeeHistroryFilteredData = userInputData.filter(
  //   (item) =>
  //     (item.name === 'designation' ) ||
  //     (item.name === 'employeeStatus' ) ||
  //     (item.name === 'employmentType' ) ||
  //     (item.name === 'joiningDate' ) ||
  //     (item.name === 'lastDate' ),
  // )
  // Filter fields by section
  const personalInfoFields = userInputData.filter(
    (field) =>
      ['firstName', 'lastName', 'email', 'password', 'dateOfBirth', 'cnicNumber'].includes(field.name) ||
      field.name === 'profilePic'
  )

  const contactInfoFields = userInputData.filter((field) => field.name === 'phone')

  const bankInfoFields = userInputData.filter((field) =>
    ['bankName', 'accountNumber', 'accountTitle', 'iban', 'branchCode', 'branchName'].includes(field.name)
  )

  const rolesPermissionsFields = userInputData.filter(
    (field) =>
      ['department', 'roleId', 'annualLeaveBalance', 'casualLeaveBalance'].includes(field.name)
  )

  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {(createUsers || updateUsers) && (
        <>
          <div className='space-y-8'>
            <div className='flex items-center justify-center gap-2'>
              <User />
              <h3 className='text-center font-primary text-xl font-bold'>{id === null ? 'Create user' : 'Update user'}</h3>
            </div>

            <form onSubmit={handleSubmit} className='space-y-8'>
              {/* Personal Info Section */}
              <div className='rounded-lg border border-divider bg-content1 p-6'>
                <div className='mb-6 flex items-center gap-2'>
                  <UserCircle className='h-5 w-5' />
                  <h4 className='font-primary text-lg font-semibold'>Personal Information</h4>
                </div>
                <div className='grid grid-cols-12 gap-4'>
                  {personalInfoFields
                    .filter((field) => field.name !== 'profilePic')
                    .map((userinput) => (
                      <CreateUserComp key={userinput.id} userinput={userinput} handleDateChange={handleDateChange} handleChange={handleChange} />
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
                </div>
              </div>

              {/* Employment History Section */}
              <div className='rounded-lg border border-divider bg-content1 p-6'>
                <div className='mb-6 flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <Briefcase className='h-5 w-5' />
                    <h4 className='font-primary text-lg font-semibold'>Employment History</h4>
                  </div>
                  <Button
                    type='button'
                    onClick={handleAddEmploymentHistory}
                    className='flex items-center gap-2'
                    size='xs'
                  >
                    <Plus size={16} />
                    Add Employment
                  </Button>
                </div>
                <div className='space-y-4'>
                  {employmentHistories.map((history, index) => {
                    // Reverse the numbering: first item (latest) = #2, second item (oldest) = #1
                    const displayNumber = employmentHistories.length - index
                    return (
                      <EmploymentHistoryItem
                        key={history.id || `emp-${index}`}
                        index={displayNumber - 1}
                        arrayIndex={index}
                        history={history}
                        designations={designations}
                        employmentTypes={employmentType}
                        employeeStatuses={statusData}
                        weekdays={[
                          { name: 'Monday', value: 'monday' },
                          { name: 'Tuesday', value: 'tuesday' },
                          { name: 'Wednesday', value: 'wednesday' },
                          { name: 'Thursday', value: 'thursday' },
                          { name: 'Friday', value: 'friday' },
                          { name: 'Saturday', value: 'saturday' },
                          { name: 'Sunday', value: 'sunday' },
                        ]}
                        onRemove={handleRemoveEmploymentHistory}
                        onChange={handleEmploymentHistoryChange}
                      />
                    )
                  })}
                </div>
              </div>

              {/* Contact Info Section */}
              <div className='rounded-lg border border-divider bg-content1 p-6'>
                <div className='mb-6 flex items-center gap-2'>
                  <Phone className='h-5 w-5' />
                  <h4 className='font-primary text-lg font-semibold'>Contact Information</h4>
                </div>
                <div className='grid grid-cols-12 gap-4'>
                  {contactInfoFields.map((userinput) => (
                    <CreateUserComp key={userinput.id} userinput={userinput} handleDateChange={handleDateChange} handleChange={handleChange} />
                  ))}
                </div>
              </div>

              {/* Bank Information Section */}
              <div className='rounded-lg border border-divider bg-content1 p-6'>
                <div className='mb-6 flex items-center gap-2'>
                  <CreditCard className='h-5 w-5' />
                  <h4 className='font-primary text-lg font-semibold'>Bank Information</h4>
                </div>
                <div className='grid grid-cols-12 gap-4'>
                  {bankInfoFields.map((userinput) => (
                    <CreateUserComp key={userinput.id} userinput={userinput} handleDateChange={handleDateChange} handleChange={handleChange} />
                  ))}
                </div>
              </div>

              {/* Roles and Permissions Section */}
              <div className='rounded-lg border border-divider bg-content1 p-6'>
                <div className='mb-6 flex items-center gap-2'>
                  <Shield className='h-5 w-5' />
                  <h4 className='font-primary text-lg font-semibold'>Roles and Permissions</h4>
                </div>
                <div className='grid grid-cols-12 gap-4'>
                  {rolesPermissionsFields.map((userinput) => (
                    <CreateUserComp key={userinput.id} userinput={userinput} handleDateChange={handleDateChange} handleChange={handleChange} />
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className='flex gap-4'>
                {id !== null && (
                  <Button onClick={handleDeleteUser} className='text-sm flex-1' shadow='sm' size='xs' variant='outline'>
                    Delete
                  </Button>
                )}
                <Button
                  className={`text-sm ${id === null ? 'w-full' : 'flex-1'}`}
                  shadow='sm'
                  type='submit'
                  size='xs'
                >
                  {id === null ? 'Create user' : 'Update user'}
                </Button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  )
}
 
export default page