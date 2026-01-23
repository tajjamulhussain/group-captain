import { useState, useCallback, useRef } from 'react'
import { createRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { TicketsContext } from '@src/contexts/ticketsContext/TicketsContext'
import { TicketsProviderProps } from '@src/contexts/ticketsContext/TicketsContextType'

// Simple cache with timestamp - cache data for 30 seconds
const CACHE_DURATION = 30 * 1000 // 30 seconds
const cache = new Map<string, { data: any; timestamp: number }>()

const getCachedData = (key: string) => {
  const cached = cache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data
  }
  return null
}

const setCachedData = (key: string, data: any) => {
  cache.set(key, { data, timestamp: Date.now() })
}

export const TicketsProvider = ({ children }: TicketsProviderProps) => {
  const [ticketsHistory, setTicketsHistory] = useState<any>([])
  const [userTicketsHistory, setuserTicketsHistory] = useState<any>({})
  const [singleUserTicketHistory, setSingleUserTicketHistory] = useState([])
  const [commentHistory, setComentHistory] = useState(null)
  const [ticketsRead, setticketsRead] = useState<any>([])
  
  // Track loading states to prevent duplicate requests
  const loadingRefs = useRef<{ [key: string]: boolean }>({})

  const fetchAllTicketsRecord = useCallback(async (endpoint: string) => {
    // Check cache first
    const cached = getCachedData(endpoint)
    if (cached) {
      setTicketsHistory(cached)
      return
    }

    // Prevent duplicate requests
    if (loadingRefs.current[endpoint]) {
      return
    }

    loadingRefs.current[endpoint] = true
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setTicketsHistory(res.data)
        setCachedData(endpoint, res.data) // Cache the data
      }
    } catch (error: any) {
      // Silently handle 401/403 errors to prevent logout on expected failures
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication errors
        return
      }
      // Silently handle errors
    } finally {
      loadingRefs.current[endpoint] = false
    }
  }, [])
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
    } catch (error: any) {
      // Handle 401/403 errors silently to prevent logout
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication/permission errors for tickets
        return
      }
      console.error('Comments fetch error:', error)
    }
  }
  const fetchSingleUserTicketsRecord = useCallback(async (endpoint: string) => {
    // Check cache first
    const cached = getCachedData(endpoint)
    if (cached) {
      setSingleUserTicketHistory(cached)
      return
    }

    // Prevent duplicate requests
    if (loadingRefs.current[endpoint]) {
      return
    }

    loadingRefs.current[endpoint] = true
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setSingleUserTicketHistory(res.data)
        setCachedData(endpoint, res.data) // Cache the data
      }
    } catch (error: any) {
      // Handle 401/403 errors silently to prevent logout
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        // Silently ignore authentication/permission errors for tickets
        return
      }
      // Only show error for other types of errors
      console.error('Tickets fetch error:', error)
    } finally {
      loadingRefs.current[endpoint] = false
    }
  }, [])
  const fetchSingleTicketRecord = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('res', res)
      if (res.data) {
        setuserTicketsHistory(res.data)
      }
    } catch (error: any) {
      // Handle 401/403 errors silently to prevent logout
      const errorCode = error?.code || error?.response?.status
      if (errorCode === 401 || errorCode === 403) {
        setuserTicketsHistory({ time: '' })
        // Silently ignore authentication/permission errors for tickets
        return
      }
      setuserTicketsHistory({ time: '' })
      console.error('Ticket fetch error:', error)
    }
  }

  const handleAddTicketRecord = async (endpoint: string, data?: any, navigate?: any) => {
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 200) {
          // Clear cache when new ticket is added to ensure fresh data
          cache.clear()
          loadingRefs.current = {}
          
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
          // Clear cache when ticket is updated to ensure fresh data
          cache.clear()
          loadingRefs.current = {}
          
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
