export type employeeDataType = {
  id: string
  employeeId: string
  firstName: string
  lastName: string
  phone: string
  email: string
  designation: string
  department?: string
  cnicNumber: string
  joiningDate: string | null
  lastDate: string | null
  employeeStatus: string
  isCheckInEnabled: boolean
}
export type managerDataType = {
  id: string
  employee_id: string
  first_name: string
  last_name: string
  email: string
  designation: string
  department?: { name: string }
  is_check_in_enabled: boolean
  cnic_number: string
  phone: string
  joining_date?: string
  last_date?: string
  employee_status: string
}
