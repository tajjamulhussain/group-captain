import { AxiosRequestConfig } from 'axios'
import { REQ } from '@src/utils/axios'

export const getRecordsApi = (endpoint: string, params?: Record<string, unknown>) => {
  return REQ.get(endpoint, { ...params })
}

export const getRecordApi = (endpoint: string) => {
  return REQ.get(endpoint)
}

export const createRecordApi = (endpoint: string, data?: any, config?: AxiosRequestConfig) => {
  return REQ.post(endpoint, { ...data }, config)
}

export const updateRecordApi = (endpoint: string, data: any) => {
  return REQ.patch(endpoint, {
    ...data,
  })
}

export const deleteRecordApi = (endpoint: string) => {
  return REQ.destory(endpoint)
}
