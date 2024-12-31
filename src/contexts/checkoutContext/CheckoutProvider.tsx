import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { CheckoutContext } from '@src/contexts/checkoutContext/CheckoutContext'
import { CheckoutProviderProps } from '@src/contexts/checkoutContext/CheckoutContextType'

export const CheckoutProvider = ({ children }: CheckoutProviderProps) => {
  const [id, setid] = useState<number | null>(null)

  const fetchAllRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.code === 200) {
        setid(res.result)
      }
    })
  }

  const fetchSingleRecord = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.code === 200) {
      }
    })
  }
  const handleAddRecords = async (endpoint: string, data: any) => {
    await createRecordApi(endpoint, data).then((res: any) => {
      if (res.code === 200) {
        setid(res.result)
      }
    })
  }

  const handleUpdateRecord = async (endpoint: string, data: any) => {
    await updateRecordApi(endpoint, data).then((res: any) => {
      if (res.code === 200) {
        setid(res.result)
      }
    })
  }

  const handleDeleteRecord = async (id: number) => {
    await deleteRecordApi(`/credit/${id}`).then((res: any) => {
      if (res.code === 200) {
      }
    })
  }

  return (
    <CheckoutContext.Provider
      value={{
        id,
        fetchSingleRecord,
        fetchAllRecord,
        handleAddRecords,
        handleUpdateRecord,
        handleDeleteRecord,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  )
}
