import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { CelebrationContext } from '@src/contexts/celebrationContext/CelebrationContext'
import { celebrationsProviderProps } from '@src/contexts/celebrationContext/CelebrationContextType'

export const CelebrationProvider = ({ children }: celebrationsProviderProps) => {
  const [celebrations, setCelebrations] = useState([])
  const [whosOut, setWhosOut] = useState({
    todayLeaves: [],
    tomorrowLeaves: [],
  })

  const fetchAllCelebrations = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('res', res)
      if (res.data) {
        setCelebrations(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchAllWhosOut = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('res', res)
      if (res.data) {
        setWhosOut(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const createCelebrations = async (endpoint: string, data?: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 200) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateCelebrations = async (endpoint: string, data?: any) => {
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
  const handleDeleteCelebrations = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <CelebrationContext.Provider
      value={{
        celebrations,
        whosOut,
        fetchAllWhosOut,
        fetchAllCelebrations,
        createCelebrations,
        handleUpdateCelebrations,
        handleDeleteCelebrations,
      }}
    >
      {children}
    </CelebrationContext.Provider>
  )
}
