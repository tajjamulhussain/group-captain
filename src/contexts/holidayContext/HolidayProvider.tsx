import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { HolidayContext } from '@src/contexts/holidayContext/HolidayContext'
import { holidayDataType, holidayProviderProps } from '@src/contexts/holidayContext/HolidayContextType'

export const HolidayProvider = ({ children }: holidayProviderProps) => {
  const [holidayHistory, setholidayHistory] = useState<holidayDataType[]>([])

  const fetchAllHolidayRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.result) {
        setholidayHistory(res.result)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.myleaves || res.result) {
      }
    })
  }

  const handleAddHoliday = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        // toast.success(res.message)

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

  const handleUpdateHoliday = async (endpoint: string, data?: any) => {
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
  const handleDeleteHoliday = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <HolidayContext.Provider
      value={{
        holidayHistory,
        fetchSingleRecord,
        fetchAllHolidayRecord,
        handleAddHoliday,
        handleUpdateHoliday,
        handleDeleteHoliday,
      }}
    >
      {children}
    </HolidayContext.Provider>
  )
}
