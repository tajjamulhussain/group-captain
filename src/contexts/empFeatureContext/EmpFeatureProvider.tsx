import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { EmpFeatureContext } from './EmpFeatureContext'
import { empFeatureProviderProps, singleEmpFeatureType } from './empFeatureContextType'

export const EmpFeatureProvider = ({ children }: empFeatureProviderProps) => {
  const [empFeature, setEmpFeature] = useState([])
  const [singlEmpFeature, setSingleEmpFeature] = useState<singleEmpFeatureType[] | null>(null)

  const fetchAllEmpFeature = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)
      if (res.data) {
        setEmpFeature(res.data)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchEmpFeature = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      console.log('res', res)
      if (res) {
        setSingleEmpFeature(res.data)
      } else {
        console.log('sasassa')
      }
    })
  }

  const createEmpFeature = async (endpoint: string, data?: any) => {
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

  const handleUpdateEmpFeature = async (endpoint: string, data?: any) => {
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
  const handleDeleteEmpFeature = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <EmpFeatureContext.Provider
      value={{
        empFeature,
        singlEmpFeature,
        fetchEmpFeature,
        fetchAllEmpFeature,
        createEmpFeature,
        handleUpdateEmpFeature,
        handleDeleteEmpFeature,
      }}
    >
      {children}
    </EmpFeatureContext.Provider>
  )
}
