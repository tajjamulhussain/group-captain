import { useCallback, useState } from 'react'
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

  const fetchAllCelebrations = useCallback(async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setCelebrations(res.data)
      }
    } catch (error: any) {
      // Silently handle 401/403 errors to prevent logout on expected permission failures
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication/permission errors
        return
      }
      // Only show toast for other errors
      if (error?.message) {
        toast.error(error.message)
      }
    }
  }, [])

  const fetchAllWhosOut = useCallback(async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setWhosOut(res.data)
      }
    } catch (error: any) {
      // Silently handle 401/403 errors to prevent logout on expected permission failures
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication/permission errors
        return
      }
      // Only show toast for other errors
      if (error?.message) {
        toast.error(error.message)
      }
    }
  }, [])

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
