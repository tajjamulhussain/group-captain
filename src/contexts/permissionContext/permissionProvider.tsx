import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { permissionByIdType, permissionProviderProps } from '@src/contexts/permissionContext/permissionContextType'
import { PermissionContext } from './PermissionContext'

export const PermissionProvider = ({ children }: permissionProviderProps) => {
  const [permissions, setpermissions] = useState([])
  const [permissionById, setSinglePermissionById] = useState<permissionByIdType | null>(null)

  const fetchAllPermissions = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      setpermissions(res.data)
      console.log(res, 'permission res>>>>>>>>>>')
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchPermission = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      console.log('res >>>>> permission', res)
      if (res.data) {
        setSinglePermissionById(res.data)
      }
    })
  }

  const createPermission = async (endpoint: string, data?: any) => {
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

  const handleUpdatePermission = async (endpoint: string, data?: any) => {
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
  const handleDeletePermission = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <PermissionContext.Provider
      value={{
        permissions,
        permissionById,
        fetchPermission,
        fetchAllPermissions,
        createPermission,
        handleUpdatePermission,
        handleDeletePermission,
      }}
    >
      {children}
    </PermissionContext.Provider>
  )
}
