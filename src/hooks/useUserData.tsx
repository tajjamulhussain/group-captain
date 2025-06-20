// import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { dateFormat } from '@src/components/functions/functions'

// import { useEmpFeature } from './useEmpFeature'

type UserDetail = {
  id: number
  name: string
  value: string | number | boolean | null | undefined
  type?: 'boolean' | 'equipment' | 'notBoolean' | 'Enable Check' | any
}

type UserInformationSection = {
  heading: string
  type?: 'equipment'
  userDetails: UserDetail[]
}

type UserInformationType = UserInformationSection[]

export const useUserData = () => {
  const { userData } = useCheckin()

  const userInformation: UserInformationType = [
    {
      heading: 'Personal Information',
      userDetails: [
        { id: 1, name: 'Employee Id', value: userData?.employee_Id },
        { id: 2, name: 'Phone', value: userData?.phone },
        { id: 3, name: 'Email', value: userData?.email },
        { id: 4, name: 'Cnic', value: userData?.cnic_number },
        { id: 5, name: 'Date Of Birth', value: dateFormat(userData?.date_of_birth) },
      ],
    },
    {
      heading: 'Employment Performance',
      userDetails: [],
    },
    {
      heading: 'Employment History',
      userDetails: [
        { id: 1, name: 'Designation', value: userData?.designation },
        // { id: 5, name: 'Employment Type', value: userData?.employment_type },
        { id: 4, name: 'Joining Date', value: dateFormat(userData?.joining_date) || '-' },
        // { id: 18, name: 'Last Date', value: formatDate(userData?.joining_date) },
      ],
    },
    {
      heading: 'Leaves Balance',
      userDetails: [
        { id: 1, name: 'Annual Leave Balance', value: userData?.annual_leave_balance },
        { id: 2, name: 'Casual Leave Balance', value: userData?.casual_leave_balance },
      ],
    },
    {
      heading: 'Work Information',
      userDetails: [
        // { id: 1, name: 'Designation', value: userData?.designation },
        { id: 2, name: 'Department', value: userData?.department.name },
        { id: 3, name: 'Working Days', value: userData?.add_working_days },
        // { id: 4, name: 'Joining Date', value: formatDate(userData?.joining_date) },
        { id: 5, name: 'Employment Type', value: userData?.employment_type },
        { id: 10, name: ' Employment Status ', value: userData?.employee_status },
        { id: 6, name: 'last Date', value: dateFormat(userData?.last_date) },
        { id: 7, name: 'Team Name', value: userData?.teams?.name || 'Not Assigned' },
        { id: 8, name: 'Team Lead', value: userData?.teams?.team_lead || 'Not Assigned' },
        { id: 9, name: 'Manager', value: userData?.teams?.manager || 'Not Assigned' },
        { id: 11, name: 'Enable Check ', value: userData?.is_check_in_enabled, type: 'Enable Check' },
      ],
    },

    {
      heading: 'Equipment Information',
      type: 'equipment',
      userDetails: [
        { id: 1, name: 'Type', value: userData?.equipment[0]?.type, type: 'notBoolean' },
        { id: 2, name: 'Brand', value: userData?.equipment[0]?.brand, type: 'notBoolean' },
        { id: 3, name: 'Serial Number', value: userData?.equipment[0]?.serial_number, type: 'notBoolean' },
        { id: 4, name: 'Ram', value: userData?.equipment[0]?.ram, type: 'notBoolean' },
        { id: 5, name: 'Hard', value: userData?.equipment[0]?.hard, type: 'notBoolean' },
        { id: 6, name: 'Lcd', value: userData?.equipment[0]?.lcd, type: 'boolean' },
        { id: 7, name: 'Lcd Serial Number', value: userData?.equipment[0]?.lcd_serial_number, type: 'notBoolean' },
        { id: 8, name: 'Head Phone', value: userData?.equipment[0]?.head_phone, type: 'boolean' },
        { id: 9, name: 'Mouse', value: userData?.equipment[0]?.mouse, type: 'boolean' },
        { id: 10, name: 'Keyboard', value: userData?.equipment[0]?.keyboard, type: 'boolean' },
        { id: 11, name: 'WebCam', value: userData?.equipment[0]?.web_cam, type: 'boolean' },
        { id: 12, name: 'Extra Equipment', value: userData?.equipment[0]?.other, type: 'notBoolean' },
      ],
    },
    {
      heading: 'Check in Check out History',
      userDetails: [],
    },
    {
      heading: 'Leaves History',
      userDetails: [],
    },
    {
      heading: 'Work From Home History',
      userDetails: [],
    },
  ]
  return userInformation
}
