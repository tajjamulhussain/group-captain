import { useState } from 'react'
import { createRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { WorkFromHomeContext } from '@src/contexts/workFromHomeContext/WorkFromHomeContext'
import { WorkFromHomeDataType, WorkFromHomeProviderProps } from '@src/contexts/workFromHomeContext/WorkFromHomeContextType'

export const WorkFromHomeProvider = ({ children }: WorkFromHomeProviderProps) => {
  const [wfhHistory, setWfhHistory] = useState<WorkFromHomeDataType[]>([])
  const [workFromHome, setWorkFromHome] = useState<WorkFromHomeDataType[]>([])

  const fetchAllRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.wfhHistory) {
        setWfhHistory(res.wfhHistory)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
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
        wfhHistory,
        workFromHome,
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
