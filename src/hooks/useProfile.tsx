import { formatDate } from '@src/components/functions/functions'
import { useAuth } from './useAuth'

type UserDetail = {
  id: number
  name: string
  value: string | number | boolean | null | undefined
  type?: 'boolean' | 'equipment' | 'Enable Check'
}

type UserInformationSection = {
  heading: string
  type?: 'equipment'
  userDetails: UserDetail[]
}

type UserInformationType = UserInformationSection[]
export const useProfile = () => {
  const { user } = useAuth()

  const personalInformation: UserInformationType = [
    {
      heading: 'Personal Information',
      userDetails: [
        { id: 1, name: 'Employee Id', value: user?.employeeId },
        { id: 2, name: 'Phone', value: user?.phone },
        { id: 3, name: 'Email', value: user?.email },
        { id: 4, name: 'CNIC', value: user?.cnicNumber },
        { id: 5, name: 'Date Of Birth', value: formatDate(user?.dateOfBirth) },
      ],
    },
    {
      heading: 'Work Information',
      userDetails: [
        { id: 1, name: 'Designation', value: user?.designation },
        { id: 2, name: 'Department', value: user?.department?.name },
        { id: 3, name: 'Working Days', value: user?.addWorkingDays },
        { id: 4, name: 'Joining Date', value: formatDate(user?.joiningDate) },
        { id: 9, name: 'Employment Type', value: user?.employmentType },
        { id: 5, name: 'Employment Status', value: user?.employeeStatus },
        { id: 6, name: 'Team Name', value: user?.teams?.name || 'Not Assigned' },
        { id: 7, name: 'Team Lead', value: user?.teams?.team_lead || 'Not Assigned' },
        { id: 8, name: 'Manager', value: user?.teams?.manager || 'Not Assigned' },
      ],
    },
    {
      heading: 'Equipment Information',
      type: 'equipment',
      userDetails: [
        { id: 1, name: 'Type', value: user?.equipment[0]?.type },
        { id: 2, name: 'Brand', value: user?.equipment[0]?.brand },
        { id: 3, name: ' Serial Number', value: user?.equipment[0]?.serial_number },
        { id: 4, name: 'Ram', value: user?.equipment[0]?.ram },
        { id: 5, name: 'Hard', value: user?.equipment[0]?.hard },
        { id: 6, name: 'Lcd', value: user?.equipment[0]?.lcd, type: 'boolean' },
        { id: 7, name: 'Lcd Serial Number', value: user?.equipment[0]?.lcd_serial_number },
        { id: 8, name: 'Head Phone', value: user?.equipment[0]?.head_phone, type: 'boolean' },
        { id: 9, name: 'Mouse', value: user?.equipment[0]?.mouse, type: 'boolean' },
        { id: 10, name: 'Keyboard', value: user?.equipment[0]?.keyboard, type: 'boolean' },
        { id: 11, name: 'WebCam', value: user?.equipment[0]?.web_cam, type: 'boolean' },
      ],
    },
    {
      heading: 'Bank Information',
      userDetails: [
        { id: 1, name: 'Bank Name', value: user?.bankName },
        { id: 2, name: 'Account Number', value: user?.accountNumber },
        { id: 3, name: 'Account Title', value: user?.accountTitle },
        { id: 4, name: 'IBAN', value: user?.iban },
        { id: 5, name: 'Branch Code', value: user?.branchCode },
        { id: 6, name: 'Branch Name', value: user?.branchName },
      ],
    },
  ]
  return personalInformation
}
