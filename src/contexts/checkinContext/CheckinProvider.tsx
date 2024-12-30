import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { CheckinContext } from '@src/contexts/checkinContext/CheckinContext'
import { CheckinProviderProps } from '@src/contexts/checkinContext/CheckinContextType'

interface user {
  email: string
  firstName: string
  lastName: string
  role: string
  isCheckInEnabled: boolean
  id: number
}
export const CheckinProvider = ({ children }: CheckinProviderProps) => {
  const [id, setid] = useState<any>()
  const [allUsers, setAllUsers] = useState<user[]>([])

  const fetchAllRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      setAllUsers(res.users)
      console.log('getRecordsApi state response', allUsers)
      console.log('getRecordsApi response', res)
      if (res.code === 200) {
      }
    })
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.code === 200) {
      }
    })
  }
  const handleAddRecord = async (endpoint: string, data?: any) => {
    await createRecordApi(endpoint).then((res: any) => {
      console.log('Check-in successful:', data)
      if (res.code === 200) {
        console.log('Check-in successful:', data)
      }
    })
  }

  const handleUpdateRecord = async (endpoint: string, data: any) => {
    await updateRecordApi(endpoint, data).then((res: any) => {
      if (res.code === 200) {
        setid(res.result)
      }
      fetchSingleRecord(endpoint)
    })
  }

  const handleDeleteRecord = async (id: number) => {
    await deleteRecordApi(`/credit/${id}`).then((res: any) => {
      if (res.code === 200) {
      }
    })
  }

  return (
    <CheckinContext.Provider
      value={{
        id,
        fetchSingleRecord,
        fetchAllRecord,
        handleAddRecord,
        handleUpdateRecord,
        handleDeleteRecord,
      }}
    >
      {children}
    </CheckinContext.Provider>
  )
}
