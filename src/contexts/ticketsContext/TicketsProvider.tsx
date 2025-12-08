import { useState } from 'react'
import { createRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { TicketsContext } from '@src/contexts/ticketsContext/TicketsContext'
import { TicketsProviderProps } from '@src/contexts/ticketsContext/TicketsContextType'

export const TicketsProvider = ({ children }: TicketsProviderProps) => {
  const [ticketsHistory, setTicketsHistory] = useState<any>([])
  const [userTicketsHistory, setuserTicketsHistory] = useState<any>({})
  const [singleUserTicketHistory, setSingleUserTicketHistory] = useState([])
  const [commentHistory, setComentHistory] = useState(null)
  const [ticketsRead, setticketsRead] = useState<any>([])

  const fetchAllTicketsRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setTicketsHistory(res.data)
      }
    } catch (error: any) {
      // Silently handle 401/403 errors to prevent logout on expected failures
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication errors
        return
      }
      // Silently handle errors
    }
  }
  const fetchAllTicketsRead = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('res??', res)
      if (res.data) {
        setticketsRead(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }
  const fetchAllCommentsRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setComentHistory(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }
  const fetchSingleUserTicketsRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setSingleUserTicketHistory(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }
  const fetchSingleTicketRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('res', res)
      if (res.data) {
        setuserTicketsHistory(res.data)
      }
    } catch (error) {
      setuserTicketsHistory({ time: '' })
      toast.success((error as Error)?.message)
    }
  }

  const handleAddTicketRecord = async (endpoint: string, data?: any, navigate?: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 200) {
          if (res.message === 'Comment created successfully') {
          } else if (res.data.id) {
            navigate(`/tickets/ticketdetails/${res?.data.id}`)
          }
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
        commentHistory,
        fetchAllCommentsRecord,
        ticketsHistory,
        ticketsRead,
        fetchAllTicketsRead,
        userTicketsHistory,
        setuserTicketsHistory,
        fetchSingleUserTicketsRecord,
        singleUserTicketHistory,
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
