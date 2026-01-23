import { useCallback, useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { PerformanceContext } from '@src/contexts/performanceContext/PerformanceContext'
import { PerformanceDataType, PerformanceProviderProps } from '@src/contexts/performanceContext/perfoemanceContextType'

export const PerformanceProvider = ({ children }: PerformanceProviderProps) => {
  const [PerformanceRecord, setPerformanceRecord] = useState<PerformanceDataType | undefined>(undefined)
  const [singlePerformance, setSinglePerformanceMsi] = useState<PerformanceDataType | undefined>(undefined)

  const fetchAllPerformanceRecord = useCallback(async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.data) {
        setPerformanceRecord(res.data)
      }
    } catch (error) {
      // Don't show error toast if it's just missing data
      console.error('Performance fetch error:', error)
    }
  }, [])

  const fetchSinglePerformanceRecord = useCallback(async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.code === 200) {
        setSinglePerformanceMsi(res.result)
      }
    })
  }, [])

  const handleAddPerformanceRecord = async (endpoint: string, data?: any) => {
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

  const handleUpdatePerformanceRecord = async (endpoint: string, data?: any) => {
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
  const handleDeletePerformanceRecord = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <PerformanceContext.Provider
      value={{
        PerformanceRecord,
        singlePerformance,
        fetchSinglePerformanceRecord,
        fetchAllPerformanceRecord,
        handleAddPerformanceRecord,
        handleUpdatePerformanceRecord,
        handleDeletePerformanceRecord,
      }}
    >
      {children}
    </PerformanceContext.Provider>
  )
}
