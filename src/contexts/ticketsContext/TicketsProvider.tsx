import { useState } from 'react'
import { createRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { TicketsContext } from '@src/contexts/ticketsContext/TicketsContext'
import { TicketsProviderProps } from '@src/contexts/ticketsContext/TicketsContextType'

export const TicketsProvider = ({ children }: TicketsProviderProps) => {
  const [ticketsHistory, setTicketsHistory] = useState<any>([])
  const [userTicketsHistory, setuserTicketsHistory] = useState<any>([])

  const fetchAllTicketsRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.WorkFromHomeHistory) {
        setTicketsHistory(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }
  const fetchSingleTicketRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.WorkFromHomeHistory) {
        setuserTicketsHistory(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const handleAddTicketRecord = async (endpoint: string, data?: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 201) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error?.code) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateTicketRecord = async (endpoint: string, data?: any) => {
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

  return (
    <TicketsContext.Provider
      value={{
        ticketsHistory,
        userTicketsHistory,
        fetchSingleTicketRecord,
        fetchAllTicketsRecord,
        handleAddTicketRecord,
        handleUpdateTicketRecord,
      }}
    >
      {children}
    </TicketsContext.Provider>
  )
}
