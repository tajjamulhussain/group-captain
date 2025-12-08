import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { LeaveContext } from '@src/contexts/leaveContext/LeaveContext'
import { LeaveProviderProps, leaveDataType, leaveHistoryPagination } from '@src/contexts/leaveContext/LeaveContextType'

export const LeaveProvider = ({ children }: LeaveProviderProps) => {
  const [leaveHistory, setleaveHistory] = useState<leaveDataType[]>([])
  const [approvedLeaves, setApprovedLeaves] = useState<any[]>([])
  const [allLeaveHistory, setAllLeaveHistory] = useState<leaveDataType[]>([])
  const [userHistory, setUserHistory] = useState<leaveDataType[]>([])
  const [myLeaves, setMyLeaves] = useState<leaveDataType[]>([])
  const [pagination, setPagination] = useState<leaveHistoryPagination | null>(null)
  const [singleLeave, setSingleLeave] = useState<leaveDataType | null>(null)

  const fetchAllLeaveRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.leaveHistory) {
        setleaveHistory(res.leaveHistory)
      } else if (res.allLeaveHistory) {
        setAllLeaveHistory(res.allLeaveHistory)
      } else if (res.myLeaves || res.result || res.myleaves) {
        setMyLeaves(res.myLeaves || res.result || res.myleaves)
      } else if (res.data) {
        setApprovedLeaves(res.data)
        setPagination(res.meta)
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
  }
  const fetchUsersLeaveRecords = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.leaveHistory) {
        setUserHistory(res.leaveHistory)
        setPagination(res.meta)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }
  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.myleaves || res.result) {
        setMyLeaves(res.myleaves || res.result)
      }
      if (res.data.attendanceHistory) {
        setSingleLeave(res.data.attendanceHistory[0])
      }
    })
  }
  const handleAddRecord = async (endpoint: string, data?: any) => {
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
  const handleUpdateRecord = async (endpoint: string, data?: any) => {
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
  const handleDeleteRecord = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <LeaveContext.Provider
      value={{
        leaveHistory,
        myLeaves,
        pagination,
        userHistory,
        singleLeave,
        allLeaveHistory,
        approvedLeaves,
        fetchUsersLeaveRecords,
        fetchSingleRecord,
        fetchAllLeaveRecord,
        handleAddRecord,
        handleUpdateRecord,
        handleDeleteRecord,
      }}
    >
      {children}
    </LeaveContext.Provider>
  )
}
