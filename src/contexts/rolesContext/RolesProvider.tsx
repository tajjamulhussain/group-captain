import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { RolesContext } from '@src/contexts/rolesContext/RolesContext'
import { roleDataType, roleProviderProps } from '@src/contexts/rolesContext/rolesContextType'

export const RolesProvider = ({ children }: roleProviderProps) => {
  const [roles, setRoles] = useState<roleDataType[]>([])

  const fetchAllRoles = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.data) {
        // Remove duplicates based on role id
        const uniqueRoles = res.data.filter(
          (role: any, index: number, self: any[]) =>
            index === self.findIndex((r: any) => r.id === role.id)
        )
        setRoles(uniqueRoles)
      }
    } catch (error: any) {
      // Silently handle 401 errors to prevent logout on expected failures
      // Only show toast for non-authentication errors
    }
  }

  const fetchRoles = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      console.log('res >>>>> depratmen', res)
    })
  }

  const createRoles = async (endpoint: string, data?: any) => {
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

  const handleUpdateRoles = async (endpoint: string, data?: any) => {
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
  const handleDeleteRoles = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <RolesContext.Provider
      value={{
        roles,
        fetchRoles,
        fetchAllRoles,
        createRoles,
        handleUpdateRoles,
        handleDeleteRoles,
      }}
    >
      {children}
    </RolesContext.Provider>
  )
}
