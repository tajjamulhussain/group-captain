import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { CheckinContext } from '@src/contexts/checkinContext/CheckinContext'
import { CheckinProviderProps, user, userDataType } from '@src/contexts/checkinContext/CheckinContextType'

export const CheckinProvider = ({ children }: CheckinProviderProps) => {
  const [allUsers, setAllUsers] = useState<user[]>([])
  const [userData, setUserData] = useState<userDataType[]>([])

  const fetchAllRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      setAllUsers(res.result)
    } catch (error) {}
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      setUserData(res)
    })
  }

  const handleAddRecord = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint).then((res: any) => {
        console.log(res, 'handle add res >>>>>>>>>>>>')
        if (res.code === 200 && res.message === 'User checked in successfully') {
          toast.success(res.message)
        }
        if (res.code === 200 && res.message === 'User checked out successfully') {
          toast.success('User Checked Out')
        }
      })
    } catch (error: any) {
      if (error?.code === 400) {
        console.log('handle add error resss >>>>>>>>>>>>>>')
        toast.warning(error.message)
      }
    }
  }
  const createUser = async (endpoint: string, data: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        console.log('create user res ', res)
        toast.success(res.message)
        if (res.statusCode === 201) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error?.code) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateRecord = async (endpoint: string, data: any) => {
    await updateRecordApi(endpoint, data).then((res: any) => {
      console.log('res checkbox update record', res)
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
        userData,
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
