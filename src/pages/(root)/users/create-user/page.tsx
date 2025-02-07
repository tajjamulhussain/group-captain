import { useEffect } from 'react'
import { User } from 'lucide-react'
import 'react-datepicker/dist/react-datepicker.css'
import { useNavigate } from 'react-router-dom'
import { initialFormData } from '@src/contexts/checkinContext/initialData'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { useRoles } from '@src/hooks/useRoles'
// import { useTeam } from '@src/hooks/useTeam'
import { designationData, statusData } from '@src/pages/(root)/users/data'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'
import { hasPermission } from '@src/utils/validations/hasPermission'

export const meta = {
  roles: ['admin'],
}

const page = ({ permissions }: PageProps) => {
  const { fetchSingleRecord, handleUpdateRecord, handleDeleteRecord, createUser, formData, setFormData, userData } = useCheckin()

  const { fetchAllRoles, roles } = useRoles()
  const { fetchAllDepartments, departments } = useDepartments()
  // const { fetchAllTeam } = useTeam()

  // const viewUsers = hasPermission(permissions, 'apply:leave')
  // const updateUsers = hasPermission(permissions, 'apply:leave')
  const createUsers = hasPermission(permissions, 'apply:leave')

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRoles('roles')
    // fetchAllTeam('/team-leads/all-team-leads')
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
        // role: rolee,
        email: userData.email,
        password: userData.password,
        phone: userData.phone ?? '',
        designation: userData.designation,
        cnicNumber: userData.cnic_number ?? '',
        profilePic: userData.profile_pic,
        departmentId: userData.department.id,
        roleId: [userData.roles[0].id],
        employeeStatus: userData.employee_status,
        joiningDate: userData.joining_date,
        lastDate: userData.last_date,
      }))
      // setTeamLeadState(teamLeadId:)
    } else if (id === null) {
      setFormData(initialFormData)
    }
  }, [userData, id])

  // const handleTeamLead = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   const selectedId = Number(e.target.value)
  //   setTeamLeadState({ teamLeadId: selectedId })
  // }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target

    if (name === 'roleId') {
      const role = roles?.find((role) => role?.name === value)
      const roleId = role ? [role.id] : []
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: roleId,
      }))
    } else if (name === 'departmentId') {
      const dept = departments?.find((dept: any) => dept?.name === value)
      const deptt = dept ? dept.id : []
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: deptt,
      }))
    } else {
      setFormData((prevFormData) => ({
        ...prevFormData,
        [name]: value,
      }))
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
    if (!formData.profilePic?.trim()) {
      setFormData({ ...formData, profilePic: formData?.profilePic })
    }
    const updatedFormData = {
      ...formData,
      // isCheckInEnabled: true,
    }

    //   if (id === null) {
    //     await createUser('auth/admin/register', updatedFormData)
    //     userResponse.id &&
    //       (await createTeamLeadApi('team-leads/assign-team-lead', {
    //         teamLeadId: teamLeadState.teamLeadId,
    //         userIds: userResponse.id,
    //       }))
    //   } else
    //    {
    //     await handleUpdateRecord(`users/${id}`, updatedFormData)
    //     await createTeamLeadApi('team-leads/assign-team-lead', {
    //       teamLeadId: teamLeadState.teamLeadId,
    //       userIds: Number(id),
    //     })
    //   }
    // }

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

  console.log('Form data', formData)

  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {createUsers && (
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
                  label='First Name *'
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
                  label='Last Name  *'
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
                  label='Email *'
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
                  label='Password *'
                  value={formData?.password}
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
                  label='Phone'
                  value={formData?.phone}
                  placeholder='Phone'
                  onChange={handleChange}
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
                  value={formData?.designation}
                  options={designationData}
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
                  name='departmentId'
                  value={
                    departments?.find((dept: any) => dept?.id === formData.departmentId)?.name ||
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
//  <div className='col-span-12 sm:col-span-6'>
//               <div className='space-y-1.5'>
//                 <label
//                   htmlFor='teamLead'
//                   className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'
//                 >
//                   Assign Team Lead
//                 </label>
//                 <select
//                   id='teamLead'
//                   name='teamLead'
//                   value={teamLeadState.teamLeadId ?? ''}
//                   onChange={handleTeamLead}
//                   className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'
//                 >
//                   <option value=''>Select team lead</option>
//                   {teamLeads?.map((option, index) => (
//                     <option key={`teamLead-${index}`} value={option.team_lead_id}>
//                       {option.first_name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//             </div>
