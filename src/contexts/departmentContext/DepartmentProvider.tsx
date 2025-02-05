import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { DepartmentContext } from '@src/contexts/departmentContext/DepartmentContext'
import { departmentProviderProps, departmentType } from '@src/contexts/departmentContext/DeprtmentContextType'

export const DepartmentProvider = ({ children }: departmentProviderProps) => {
  const [departments, setDepartments] = useState<departmentType[]>([])
  const [singleDepartment, setSingleDepartment] = useState<departmentType | null>(null)
  const fetchAllDepartments = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('res', res)
      if (res.data) {
        setDepartments(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchDepartments = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      console.log('res >>>>> single  depratment', res)
      if (res.result) {
        setSingleDepartment(res.result)
      }
    })
  }

  const createDepartment = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 200) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateDepartment = async (endpoint: string, data?: any) => {
    try {
      await updateRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 200) {
          toast.success(res.message)
        } else {
          toast.warning(res.message)
        }
      })
    } catch (error) {
      toast.warning('Failed to update the record. Please try again later.')
    }
  }
  const handleDeleteDepartment = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <DepartmentContext.Provider
      value={{
        departments,
        singleDepartment,
        fetchDepartments,
        fetchAllDepartments,
        createDepartment,
        handleUpdateDepartment,
        handleDeleteDepartment,
      }}
    >
      {children}
    </DepartmentContext.Provider>
  )
}
