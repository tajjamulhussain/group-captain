import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { CheckinContext } from '@src/contexts/checkinContext/CheckinContext'
import {
  CheckinProviderProps,
  formDataType, // roleDataType,
  // teamLeadType,
  user,
  userDataType,
} from '@src/contexts/checkinContext/CheckinContextType'
import { initialFormData } from '@src/contexts/checkinContext/initialData'

export const CheckinProvider = ({ children }: CheckinProviderProps) => {
  const [allUsers, setAllUsers] = useState<user[]>([])
  const [userData, setUserData] = useState<userDataType | null>(null)
  const [formData, setFormData] = useState<formDataType>(initialFormData)
  const [userResponse, setUserResponse] = useState({})
  const [teamLeadState, setTeamLeadState] = useState<{ teamLeadId: number | null }>({ teamLeadId: null })

  // const [roles, setRoles] = useState<roleDataType[]>([])
  // const [teamLeads, setTeamLeads] = useState<teamLeadType[]>([])
  // const [userCheckHistory,setUserCheckHistory]=useState()

  const fetchAllRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('all users res<>><<><><><><', res)
      if (res.users || res.result) {
        setAllUsers(res.users || res.result)
      }
      // if (res.result) {
      //   setAllUsers(res.result)
      // }
    } catch (error) {
      toast.success((error as Error)?.message)
      setAllUsers([])
    }
  }
  console.log('all users', allUsers)
  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      setUserData(res.result)
      console.log(res, 'fetch single rec')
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

        if (res.code === 200) {
          setFormData(initialFormData)
          setTeamLeadState({ teamLeadId: null })
          setUserResponse(res.result)
          console.log('user create ress >>>>>>', res)
        }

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
        console.log('update record>>> ', res)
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
        formData,
        setFormData,
        userResponse,
        teamLeadState,
        setTeamLeadState,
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
