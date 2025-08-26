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
      }
      if (res.data) {
        setWfhHistory(res.data)
        setPagination(res.meta)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }
  const fetchSingleUsersRecords = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.WorkFromHomeHistory) {
        setUserHistory(res.WorkFromHomeHistory)
        setPagination(res.meta)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      console.log('res', res)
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
