import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { CheckinContext } from '@src/contexts/checkinContext/CheckinContext'
import { CheckinProviderProps, user } from '@src/contexts/checkinContext/CheckinContextType'

export const CheckinProvider = ({ children }: CheckinProviderProps) => {
  const [id, setid] = useState<any>()
  // const [idData, setIdData] = useState([])
  const [allUsers, setAllUsers] = useState<user[]>([])

  const fetchAllRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      setAllUsers(res.users)
      console.log('getRecordsApi response', res)
    } catch (error) {
      console.error('Error fetching records:', error)
    }
  }

  //   const fetchAllRecord = async (endpoint: string) => {
  //   await getRecordsApi(endpoint).then((res: any) => {
  //     setAllUsers(res.users)
  //     console.log('getRecordsApi state response', allUsers)
  //     console.log('getRecordsApi response', res)
  //     if (res.code === 200) {
  //     }
  //   })
  // }
  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      // setIdData(res)
      console.log(res, 'singleRecordApi data')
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
        allUsers,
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
