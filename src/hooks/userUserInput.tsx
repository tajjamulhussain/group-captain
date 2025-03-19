// import { statusData } from '@src/pages/(root)/users/data'
// import { useCheckin } from './useCheckin'
// import { useDepartments } from './useDepartments'
// import { useDesignation } from './useDesignation'
// import { useRoles } from './useRoles'

// interface UserInputField {
//   id?: string
//   name: string
//   label: string
//   value: any
//   type?: string
//   placeholder?: string
//   required: boolean
//   inputType: 'input' | 'select' | 'date'
//   selectOptions?: any[]
// }

// export const userUserInput = (key: string): UserInputField[] => {
//   const { formData, userData } = useCheckin()
//   const { designations } = useDesignation()
//   const { departments } = useDepartments()
//   const { roles } = useRoles()

//   const queryParams = new URLSearchParams(window.location.search)
//   const id = queryParams.get(key)

//   const getValue = (items: any[], id: any, key: string) => items?.find((item) => item?.id === id)?.[key] || ''

//   const desigValue =
//     getValue(designations, formData.designation, 'name') || (userData && id !== null && userData.designation) || ''
//   const roleValue = getValue(roles, formData.roleId?.[0], 'name') || (userData && id !== null && userData?.roles?.[0]?.name) || ''
//   const departmentValue =
//     getValue(departments, formData.department?.[0], 'name') || (userData && id !== null && userData?.department?.name) || ''

//   return [
//     {
//       id: 'firstName',
//       name: 'firstName',
//       label: 'First Name',
//       value: formData?.firstName,
//       type: 'text',
//       placeholder: 'First Name',
//       required: true,
//       inputType: 'input',
//     },
//     {
//       id: 'lastName',
//       name: 'lastName',
//       label: 'Last Name',
//       value: formData?.lastName,
//       type: 'text',
//       placeholder: 'Last Name',
//       required: true,
//       inputType: 'input',
//     },
//     {
//       id: 'email',
//       name: 'email',
//       label: 'Email',
//       value: formData?.email,
//       type: 'text',
//       placeholder: 'Email',
//       required: true,
//       inputType: 'input',
//     },
//     {
//       id: 'password',
//       name: 'password',
//       label: 'Password',
//       value: formData?.password,
//       type: 'password',
//       placeholder: 'Password',
//       required: true,
//       inputType: 'input',
//     },
//     {
//       id: 'cnicNumber',
//       name: 'cnicNumber',
//       label: 'CNIC Number',
//       value: formData?.cnicNumber,
//       type: 'text',
//       placeholder: '32101-1212127-1',
//       required: false,
//       inputType: 'input',
//     },
//     {
//       id: 'casualLeaveBalance',
//       name: 'casualLeaveBalance',
//       label: 'Casual Leave Balance',
//       value: formData?.casualLeaveBalance,
//       type: 'text',
//       placeholder: 'Casual Leave Balance',
//       required: false,
//       inputType: 'input',
//     },
//     {
//       id: 'annualLeaveBalance',
//       name: 'annualLeaveBalance',
//       label: 'Annual Leave Balance',
//       value: formData?.annualLeaveBalance,
//       type: 'text',
//       placeholder: 'Annual Leave Balance',
//       required: false,
//       inputType: 'input',
//     },
//     {
//       name: 'designation',
//       label: 'Designation',
//       value: desigValue,
//       placeholder: 'Select Designation',
//       required: true,
//       inputType: 'select',
//       selectOptions: designations,
//     },
//     {
//       name: 'roleId',
//       label: 'Role',
//       value: roleValue,
//       placeholder: 'Select Role',
//       required: true,
//       inputType: 'select',
//       selectOptions: roles,
//     },
//     {
//       name: 'department',
//       label: 'Department',
//       value: departmentValue,
//       placeholder: 'Select Department',
//       required: false,
//       inputType: 'select',
//       selectOptions: departments,
//     },
//     {
//       name: 'employeeStatus',
//       label: 'Status',
//       value: formData?.employeeStatus,
//       required: false,
//       inputType: 'select',
//       selectOptions: statusData,
//     },
//   ]
// }
