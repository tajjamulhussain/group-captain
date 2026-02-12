import { useState } from 'react'
import { createRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { WorkFromHomeContext } from '@src/contexts/workFromHomeContext/WorkFromHomeContext'
import {
  WorkFromHomeDataType,
  WorkFromHomeProviderProps,
  wfhHistoryPagination,
} from '@src/contexts/workFromHomeContext/WorkFromHomeContextType'

export const WorkFromHomeProvider = ({ children }: WorkFromHomeProviderProps) => {
  const [wfhHistory, setWfhHistory] = useState<WorkFromHomeDataType[]>([])
  const [userHistory, setUserHistory] = useState<WorkFromHomeDataType[]>([])
  const [workFromHome, setWorkFromHome] = useState<WorkFromHomeDataType[]>([])
  const [pagination, setPagination] = useState<wfhHistoryPagination | null>(null)

  const fetchAllRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.WorkFromHomeHistory) {
        setWfhHistory(res.WorkFromHomeHistory)
        // Set pagination from meta if available
        if (res.meta) {
          setPagination(res.meta)
        }
      } else if (res.data) {
        setWfhHistory(res.data)
        if (res.meta) {
          setPagination(res.meta)
        }
      }
    } catch (error: any) {
      // Silently handle 401/403 errors to prevent logout on expected permission failures
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication/permission errors
        return
      }
      // Only show toast for other errors
      if (error?.message) {
        toast.error(error.message)
      }
    }
  }
  const fetchSingleUsersRecords = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.WorkFromHomeHistory) {
        setUserHistory(res.WorkFromHomeHistory)
        // Set pagination from meta if available
        if (res.meta) {
          setPagination(res.meta)
        }
      } else if (res.data) {
        setUserHistory(res.data)
        if (res.meta) {
          setPagination(res.meta)
        }
      }
    } catch (error: any) {
      // Silently handle 401/403 errors to prevent logout on expected permission failures
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication/permission errors
        return
      }
      // Only show toast for other errors
      if (error?.message) {
        toast.error(error.message)
      }
    }
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.myWorkFromHomeRequests || res.result) {
        setWorkFromHome(res.myWorkFromHomeRequests || res.result)
      }
    })
  }

  const handleAddRecord = async (endpoint: string, data?: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 201) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error?.code) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateRecord = async (endpoint: string, data?: any) => {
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

  return (
    <WorkFromHomeContext.Provider
      value={{
        wfhHistory,
        workFromHome,
        pagination,
        userHistory,
        fetchSingleUsersRecords,
        fetchAllRecord,
        fetchSingleRecord,
        handleAddRecord,
        handleUpdateRecord,
      }}
    >
      {children}
    </WorkFromHomeContext.Provider>
  )
}
