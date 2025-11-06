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
      if (res) {
        setSingleEmpFeature(res.data)
      }
    })
  }

  const createEmpFeature = async (endpoint: string, data?: any) => {
    try {
      const res: any = await createRecordApi(endpoint, data)
      if (res.code === 200 || res.statusCode === 201) {
        toast.success(res.message || 'Employment history created successfully')
        return res
      } else {
        toast.warning(res.message || 'Failed to create employment history')
        return res
      }
    } catch (error: any) {
      toast.warning(error?.response?.data?.message || error?.message || 'Failed to create employment history')
      throw error
    }
  }

  const handleUpdateEmpFeature = async (endpoint: string, data?: any) => {
    try {
      const res: any = await updateRecordApi(endpoint, data)
      if (res.code === 200) {
        toast.success(res.message)
        return res
      } else {
        toast.warning(res.message)
        return res
      }
    } catch (error: any) {
      toast.warning(error?.response?.data?.message || error?.message || 'Failed to update the record. Please try again later.')
      throw error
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
