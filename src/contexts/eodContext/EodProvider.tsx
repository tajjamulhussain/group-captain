import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { EodContext } from '@src/contexts/eodContext/EodContext'
import { eodProviderProps, eodType } from '@src/contexts/eodContext/eodContextType'
import { useAuth } from '@src/hooks'
import { generateInitialData } from './initialData'

export const EodProvider = ({ children }: eodProviderProps) => {
  const { user } = useAuth()
  const [allEod, setAllEod] = useState([])
  const [singleEod, setSingleEod] = useState<eodType | null>(null)
  const [eodForm, setEodForm] = useState<eodType>(
    generateInitialData(user?.firstName, user?.lastName, user?.designation, user?.email),
  )

  const fetchAllEod = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.data) {
        setAllEod(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchSingleEod = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      console.log('res eod', res)
      if (res?.result) {
        setSingleEod(res.result)
      } else {
        setSingleEod(generateInitialData(user?.firstName, user?.lastName, user?.designation, user?.email))
      }
    } catch (error) {
      console.error('Error fetching EOD:', error)
      setSingleEod(generateInitialData(user?.firstName, user?.lastName, user?.designation, user?.email))
    }
  }
  const createEod = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        console.log('res create', res)
        if (res.code === 200) toast.success(res.message)
        else toast.warning(res.message)
      })
    } catch (error: any) {
      if (error) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateEod = async (endpoint: string, data?: any) => {
    try {
      await updateRecordApi(endpoint, data).then((res: any) => {
        console.log('res update', res)
        if (!data?.report || !data?.plan_for_tomorrow || !data?.notes) {
          toast.success(res.message)
        }
        // toast.success(res.message)
      })
    } catch (error) {
      toast.warning('Failed to update the record. Please try again later.')
    }
  }
  const handleDeleteEod = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <EodContext.Provider
      value={{
        allEod,
        singleEod,
        eodForm,
        setEodForm,
        fetchSingleEod,
        fetchAllEod,
        createEod,
        handleUpdateEod,
        handleDeleteEod,
      }}
    >
      {children}
    </EodContext.Provider>
  )
}
