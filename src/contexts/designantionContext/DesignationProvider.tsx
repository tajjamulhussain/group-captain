import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { DesignationContext } from '@src/contexts/designantionContext/DesignationContext'
import { designationProviderProps, designationType } from '@src/contexts/designantionContext/designationContextType'

export const DesignationProvider = ({ children }: designationProviderProps) => {
  const [designations, setDesignation] = useState([])
  const [singleDesignation, setSingleDesignation] = useState<designationType | null>(null)

  const fetchAllDesignation = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.data) {
        setDesignation(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchDesignation = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      if (res.data) {
        setSingleDesignation(res.data)
      }
    })
  }

  const createDesignation = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 201) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateDesignation = async (endpoint: string, data?: any) => {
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
  const handleDeleteDesignation = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <DesignationContext.Provider
      value={{
        designations,
        singleDesignation,
        fetchDesignation,
        fetchAllDesignation,
        createDesignation,
        handleUpdateDesignation,
        handleDeleteDesignation,
      }}
    >
      {children}
    </DesignationContext.Provider>
  )
}
