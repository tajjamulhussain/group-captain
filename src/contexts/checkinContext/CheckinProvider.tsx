import { useCallback, useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { CheckinContext } from '@src/contexts/checkinContext/CheckinContext'
import {
  CheckinProviderProps,
  attendenceHistoryPagination,
  formDataType,
  historyType,
  user,
  userDataType,
} from '@src/contexts/checkinContext/CheckinContextType'
import { initialFormData } from '@src/contexts/checkinContext/initialData'

export const CheckinProvider = ({ children }: CheckinProviderProps) => {
  const [allUsers, setAllUsers] = useState<user[]>([])
  const [userData, setUserData] = useState<userDataType | null>(null)
  const [formData, setFormData] = useState<formDataType>(initialFormData)
  const [userResponse, setUserResponse] = useState({})
  const [history, setHistory] = useState<historyType | null>(null)
  const [pagination, setPagination] = useState<attendenceHistoryPagination | null>(null)

  const fetchAllRecord = useCallback(async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      
      // Axios interceptor already returns res.data, so res is the actual response object
      // API returns: { code: 200, message: '...', result: [...] }
      // So we need to check res.result directly
      
      // Check for users in various possible response structures
      const users = res?.users || res?.result || res?.data
      
      // Ensure it's an array
      if (Array.isArray(users) && users.length > 0) {
        setAllUsers(users)
      } else if (Array.isArray(users) && users.length === 0) {
        setAllUsers([])
      } else {
        setAllUsers([])
      }
    } catch (error: any) {
      // Silently handle 401/403 errors to prevent logout on expected failures
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication errors
        setAllUsers([])
        return
      }
      // Only show toast for meaningful errors
      if (error && (error.message || error.response || errorCode)) {
        const errorMessage = error?.response?.data?.message || error?.message || 'Failed to fetch records'
        toast.error(errorMessage)
      }
      setAllUsers([])
    }
  }, [])
  const fetchSingleRecord = useCallback(async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res?.result) {
        setUserData(res.result)
      }
    } catch (error) {
      // Silently handle errors to prevent logout on expected failures
      console.error('Error fetching single record:', error)
    }
  }, [])
  const fetchHistory = useCallback(async (endpoint: string) => {
    // Don't fetch if endpoint contains undefined
    if (!endpoint || endpoint.includes('undefined')) {
      return
    }
    
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.data) {
        setHistory(res.data)
        setPagination(res.meta)
      }
    } catch (error) {
      // Silently handle errors to prevent logout on expected failures
    }
  }, [])
  const handleAddRecord = useCallback(async (endpoint: string) => {
    try {
      const res: any = await createRecordApi(endpoint)
      if (res.code === 200 && res.message === 'User checked in successfully') {
        toast.success('Check in successful')
      }
      if (res.code === 200 && res.message === 'User checked out successfully') {
        toast.success('Check out successful')
      }
    } catch (error: any) {
      if (error?.code === 400) {
        toast.warning(error.message)
      }
    }
  }, [])
  const createUser = useCallback(async (endpoint: string, data: any) => {
    try {
      const res: any = await createRecordApi(endpoint, data)
      toast.success(res.message)

      if (res.code === 200) {
        setFormData(initialFormData)
        setUserResponse(res.result)
      }

      if (res.statusCode === 201) {
        toast.success(res.message)
      }
    } catch (error: any) {
      if (error?.code) {
        toast.warning(error.message)
      }
    }
  }, [])
  const handleUpdateRecord = useCallback(async (endpoint: string, data?: any) => {
    try {
      const res: any = await updateRecordApi(endpoint, data)
      if (res) {
        toast.success(res.message)
        return res
      } else {
        toast.warning(res.message)
        return res
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to update record'
      toast.error(errorMessage)
      throw error
    }
  }, [])
  const handleDeleteRecord = useCallback(async (id: any) => {
    try {
      const res: any = await deleteRecordApi(`/${id}`)
      if (res.code === 200) {
        toast.success(res.message)
      }
    } catch (error: any) {
      const errorMessage = error?.response?.data?.message || error?.message || 'Failed to delete record'
      toast.error(errorMessage)
    }
  }, [])

  return (
    <CheckinContext.Provider
      value={{
        allUsers,
        userData,
        formData,
        setFormData,
        userResponse,
        pagination,
        history,
        fetchHistory,
        setAllUsers,
        fetchSingleRecord,
        fetchAllRecord,
        handleAddRecord,
        createUser,
        handleUpdateRecord,
        handleDeleteRecord,
      }}
    >
      {children}
    </CheckinContext.Provider>
  )
}
