import { ReactNode } from 'react'

export interface employee {
  id: number
  employee_id: number
  first_name: string
  last_name: string
  email: string
  profile_pic: null
  is_check_in_enabled: number
  phone: string
  designation: string
  cnic_number: string
  employee_status: string
  joining_date: string
  last_date: string
  annual_leave_balance: number
  casual_leave_balance: number
}
export interface msiDataType {
  id: number
  type: string
  brand: string
  serial_number: string
  serialNumber: string
  ram: string
  hard: string
  lcd: boolean
  lcd_serial_number: string
  lcdSerialNumber: string
  mouse: boolean
  keyboard: boolean
  headPhone: boolean
  head_phone: boolean
  webCam: boolean
  web_cam: boolean
  employeeId: number
  employee_id: number
  employee?: employee
  extra: string | null | any
}
interface allEmployessIds {
  id: number
  name: string
  employee_id: number
}
export interface MsiContextype {
  MsiRecord: msiDataType[]
  singleMsi: msiDataType | undefined
  msiForm: msiDataType | null | any
  setMsiForm: React.Dispatch<React.SetStateAction<msiDataType | any>>
  handleAddMsiRecord: (endpoint: string, data?: any) => void
  fetchSingleMsiRecord: (endpoint: string) => void
  handleUpdateMsiRecord: (endpoint: string, data?: any) => void
  fetchAllMsiRecord: (endpoint: string) => void
  fetchAllMsiIds: (endpoint: string) => void
  allEmployeesId: allEmployessIds[] | null
  handleDeleteMsiRecord: (id: any) => void
}

export interface msiProviderProps {
  children: ReactNode
}
