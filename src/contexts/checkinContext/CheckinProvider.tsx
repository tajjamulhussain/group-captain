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
      setAllUsers(res.users)
    } catch (error) {}
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      setUserData(res)
      console.log('single api res', res)
      console.log(userData, 'singleRecordApi data')
    })
  }
  const handleAddRecord = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint).then((res: any) => {
        if (res.statusCode === 200 && res.message === 'User checked in successfully') {
          toast.success('User Checked in')
        }
        if (res.statusCode === 200 && res.message === 'User checked out successfully') {
          toast.success('User Checked Out')
        }
      })
    } catch (error: any) {
      if (error?.statusCode === 400) {
        toast.warning(error.message)
      }
    }
  }
  const createUser = async (endpoint: string, data: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        console.log('res create api', res)
        toast.success(res.message)
        if (res.statusCode === 201) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error?.statusCode === 400) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateRecord = async (endpoint: string, data: any) => {
    console.log('update api res')
    await updateRecordApi(endpoint, data).then((res: any) => {
      console.log('update apiressss', res)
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
