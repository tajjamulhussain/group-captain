import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { useDesignation } from '@src/hooks/useDesignation'
import { employmentType, statusData } from '@src/pages/(root)/users/data'
import { useRoles } from './useRoles'

export const useUserInput = (id: any) => {
  const { formData, userData } = useCheckin()
  const { designations } = useDesignation()
  const { departments } = useDepartments()
  const { roles } = useRoles()

  const weekdays = [
    { name: 'Monday', value: 'monday' },
    { name: 'Tuesday', value: 'tuesday' },
    { name: 'Wednesday', value: 'wednesday' },
    { name: 'Thursday', value: 'thursday' },
    { name: 'Friday', value: 'friday' },
    { name: 'Saturday', value: 'saturday' },
    { name: 'Sunday', value: 'sunday' },
  ]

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
      id: 'dateOfBirth',
      label: 'Date Of Birth ',
      placeholder: 'Date of Birth ',
      selectedDate: formData?.dateOfBirth,
      name: 'dateOfBirth',
      inputType: 'datePicker',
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
      required: true,
      inputType: 'select',
      selectOptions: departments,
    },
    {
      id: 'employeeStatus',
      name: 'employeeStatus',
      label: 'Employee Status',
      value: formData?.employeeStatus || '',
      required: false,
      inputType: 'select',
      selectOptions: statusData,
    },
    {
      id: 'employmentType',
      name: 'employmentType',
      label: 'Employment Type',
      value: formData?.employmentType || '',
      required: false,
      inputType: 'select',
      selectOptions: employmentType,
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
    {
      id: 'from',
      name: 'workFrom',
      label: 'Work From',
      value: formData?.workFrom || '',
      selectOptions: weekdays,
      placeholder: 'Select Day',
      required: false,
      inputType: 'select',
    },
    {
      id: 'to',
      name: 'workTo',
      label: 'Work To',
      value: formData?.workTo || '',
      selectOptions: weekdays,
      placeholder: 'Select Day',
      required: false,
      inputType: 'select',
    },
    {
      id: 'bankName',
      name: 'bankName',
      label: 'Bank Name',
      value: formData?.bankName || '',
      type: 'text',
      placeholder: 'Enter bank name',
      required: false,
      inputType: 'input',
    },
    {
      id: 'accountNumber',
      name: 'accountNumber',
      label: 'Account Number',
      value: formData?.accountNumber || '',
      type: 'text',
      placeholder: 'Enter account number',
      required: false,
      inputType: 'input',
    },
    {
      id: 'accountTitle',
      name: 'accountTitle',
      label: 'Account Title',
      value: formData?.accountTitle || '',
      type: 'text',
      placeholder: 'Enter account title',
      required: false,
      inputType: 'input',
    },
    {
      id: 'iban',
      name: 'iban',
      label: 'IBAN',
      value: formData?.iban || '',
      type: 'text',
      placeholder: 'Enter IBAN',
      required: false,
      inputType: 'input',
    },
    {
      id: 'branchCode',
      name: 'branchCode',
      label: 'Branch Code',
      value: formData?.branchCode || '',
      type: 'text',
      placeholder: 'Enter branch code',
      required: false,
      inputType: 'input',
    },
    {
      id: 'branchName',
      name: 'branchName',
      label: 'Branch Name',
      value: formData?.branchName || '',
      type: 'text',
      placeholder: 'Enter branch name',
      required: false,
      inputType: 'input',
    },
  ]
}
