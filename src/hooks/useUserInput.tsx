import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { useDesignation } from '@src/hooks/useDesignation'
import { statusData } from '@src/pages/(root)/users/data'
import { useRoles } from './useRoles'

export const useUserInput = (id: any) => {
  const { formData, userData } = useCheckin()
  const { designations } = useDesignation()
  const { departments } = useDepartments()
  const { roles } = useRoles()

  const desigValue =
    designations?.find((desig: any) => desig?.id === formData.designation)?.name ||
    (userData && id !== null && userData?.designation) ||
    ''
  const roleValue =
    roles?.find((role) => role?.id === formData.roleId[0])?.name || (userData && id !== null && userData?.roles[0]?.name) || ''
  const departmentValue =
    departments?.find((dept: any) => dept?.id === formData.department[0])?.name ||
    (userData && id !== null && userData?.department?.name) ||
    ''

  return [
    {
      id: 'firstName',
      name: 'firstName',
      label: 'First Name',
      value: formData?.firstName || '',
      type: 'text',
      placeholder: 'First Name',
      required: true,
      inputType: 'input',
    },
    {
      id: 'lastName',
      name: 'lastName',
      label: 'Last Name',
      value: formData?.lastName || '',
      type: 'text',
      placeholder: 'Last Name',
      required: true,
      inputType: 'input',
    },
    {
      id: 'email',
      name: 'email',
      label: 'Email',
      value: formData?.email || '',
      type: 'text',
      placeholder: 'Email',
      required: true,
      inputType: 'input',
    },
    {
      id: 'password',
      name: 'password',
      label: 'Password',
      value: formData?.password || '',
      type: 'password',
      placeholder: 'Password',
      required: false,
      inputType: 'input',
    },
    {
      id: 'phone',
      name: 'phone',
      label: 'Phone Number',
      value: formData?.phone || '',
      required: true,
      inputType: 'phoneInput',
    },
    {
      id: 'cnicNumber',
      name: 'cnicNumber',
      label: 'CNIC Number',
      value: formData?.cnicNumber || '',
      type: 'text',
      placeholder: '32101-1212127-1',
      required: false,
      inputType: 'input',
    },
    {
      id: 'casualLeaveBalance',
      name: 'casualLeaveBalance',
      label: 'Casual Leave Balance',
      value: formData?.casualLeaveBalance || '',
      type: 'text',
      placeholder: 'Casual Leave Balance',
      required: false,
      inputType: 'input',
    },
    {
      id: 'annualLeaveBalance',
      name: 'annualLeaveBalance',
      label: 'Annual Leave Balance',
      value: formData?.annualLeaveBalance || '',
      type: 'text',
      placeholder: 'Annual Leave Balance',
      required: false,
      inputType: 'input',
    },
    {
      id: 'designation',
      name: 'designation',
      label: 'Designation',
      value: desigValue || '',
      placeholder: 'Select Designation',
      required: true,
      inputType: 'select',
      selectOptions: designations,
    },
    {
      id: 'roleId',
      name: 'roleId',
      label: 'Role',
      value: roleValue || '',
      placeholder: 'Select Role',
      required: true,
      inputType: 'select',
      selectOptions: roles,
    },
    {
      id: 'department',
      name: 'department',
      label: 'Department',
      value: departmentValue || '',
      placeholder: 'Select Department',
      required: false,
      inputType: 'select',
      selectOptions: departments,
    },
    {
      id: 'employeeStatus',
      name: 'employeeStatus',
      label: 'Status',
      value: formData?.employeeStatus || '',
      required: false,
      inputType: 'select',
      selectOptions: statusData,
    },
    {
      id: 'joiningDate',
      label: 'Joining Date ',
      placeholder: 'Joining Date ',
      selectedDate: formData?.joiningDate,
      name: 'joiningDate',
      inputType: 'datePicker',
    },
    {
      id: 'lastDate',
      label: 'Last Date ',
      placeholder: 'Last Date ',
      selectedDate: formData?.lastDate,
      name: 'lastDate',
      inputType: 'datePicker',
    },
  ]
}
