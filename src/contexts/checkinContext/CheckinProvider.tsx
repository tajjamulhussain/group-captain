import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { CheckinContext } from '@src/contexts/checkinContext/CheckinContext'
import { CheckinProviderProps, leaveDataType, user, userDataType } from '@src/contexts/checkinContext/CheckinContextType'

export const CheckinProvider = ({ children }: CheckinProviderProps) => {
  const [allUsers, setAllUsers] = useState<user[]>([])
  const [leaveData, setLeaveData] = useState<leaveDataType[]>([])
  const [userData, setUserData] = useState<userDataType | null>(null)

  const fetchAllRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.result) {
        setAllUsers(res.result)
        console.log(res, 'res >>> leaves')
      } else if (res.leaveRequests || res.leavesRequests || res.leavesRequest) {
        setLeaveData(res.leaveRequests || res.leavesRequests || res.leavesRequest)
        console.log(res, 'res >>> leaves')
      }
      console.log('res>>>> leave>>>> res>>>>>>', res)
      console.log(leaveData, 'leave data>>>>>>>>>>>>>>leave data')
      // setAllUsers(res.result || res.leaves)
    } catch (error) {}
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      setUserData(res.result)
      console.log(res.result, 'user data res >>>>>>')
    })
  }

  const handleAddRecord = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint).then((res: any) => {
        if (res.code === 200 && res.message === 'User checked in successfully') {
          toast.success(res.message)
        }
        if (res.code === 200 && res.message === 'User checked out successfully') {
          toast.success('User Checked Out')
        }
      })
    } catch (error: any) {
      if (error?.code === 400) {
        toast.warning(error.message)
      }
    }
  }
  const createUser = async (endpoint: string, data: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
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

  const handleUpdateRecord = async (endpoint: string, data?: any) => {
    try {
      await updateRecordApi(endpoint, data).then((res: any) => {
        console.log('res checkbox update record', res)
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
  const handleDeleteRecord = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <CheckinContext.Provider
      value={{
        allUsers,
        userData,
        leaveData,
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
