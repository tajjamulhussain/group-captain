import { useState } from 'react'
import { createRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { WorkFromHomeContext } from '@src/contexts/workFromHomeContext/WorkFromHomeContext'
import { WorkFromHomeDataType, WorkFromHomeProviderProps } from '@src/contexts/workFromHomeContext/WorkFromHomeContextType'

export const WorkFromHomeProvider = ({ children }: WorkFromHomeProviderProps) => {
  const [leaveHistory, setleaveHistory] = useState<WorkFromHomeDataType[]>([])
  const [workFromHome, setWorkFromHome] = useState<WorkFromHomeDataType[]>([])

  const fetchAllLeaveRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.leaveHistory) {
        setleaveHistory(res.leaveHistory)
      } else if (res.myLeaves || res.result || res.myleaves) {
        setWorkFromHome(res.myLeaves || res.result || res.myleaves)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const handleAddRecord = async (endpoint: string, data?: any) => {
    console.log('data', data)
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
        leaveHistory,
        workFromHome,
        fetchAllLeaveRecord,
        handleAddRecord,
        handleUpdateRecord,
      }}
    >
      {children}
    </WorkFromHomeContext.Provider>
  )
}
