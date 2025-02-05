import { createContext } from 'react'
import { departmentContextType } from '@src/contexts/departmentContext/DeprtmentContextType'

export const DepartmentContext = createContext<departmentContextType>({
  departments: [],
  singleDepartment: null,
  fetchDepartments: async () => {},
  fetchAllDepartments: async () => {},
  createDepartment: async () => {},
  handleUpdateDepartment: async () => {},
  handleDeleteDepartment: async () => {},
})
