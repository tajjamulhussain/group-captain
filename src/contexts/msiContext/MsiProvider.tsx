import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { MsiContext } from '@src/contexts/msiContext/MsiContext'
import { msiDataType, msiProviderProps } from '@src/contexts/msiContext/MsiContextType'

export const MsiProvider = ({ children }: msiProviderProps) => {
  const [MsiRecord, setMsiRecord] = useState<msiDataType[]>([])
  const [singleMsi, setSingleMsi] = useState<msiDataType | undefined>(undefined)
  const [msiForm, setMsiForm] = useState<msiDataType | null | any>(null)
  const [allEmployeesId, setAllEmployeesId] = useState([])

  const fetchAllMsiRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.data) {
        setMsiRecord(res.data)
      }
      // if (res.result) {
      //   setAllEmployeesId(res.result)
      // }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }
  const fetchAllMsiIds = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.result) {
        setAllEmployeesId(res.result)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchSingleMsiRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      console.log('res', res)
      if (res.code === 200) {
        setSingleMsi(res.result)
      }
    })
  }

  const handleAddMsiRecord = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        toast.success(res.message)
        if (res.code === 200) {
          toast.success(res.message)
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

  const handleUpdateMsiRecord = async (endpoint: string, data?: any) => {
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
  const handleDeleteMsiRecord = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <MsiContext.Provider
      value={{
        MsiRecord,
        singleMsi,
        msiForm,
        fetchAllMsiIds,
        allEmployeesId,
        setMsiForm,
        fetchSingleMsiRecord,
        fetchAllMsiRecord,
        handleAddMsiRecord,
        handleUpdateMsiRecord,
        handleDeleteMsiRecord,
      }}
    >
      {children}
    </MsiContext.Provider>
  )
}
