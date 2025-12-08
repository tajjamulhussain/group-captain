import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { axiosConfig } from '@src/utils/axios/config'
import { handleStatusCodes } from '@src/utils/axios/handleStatusCodes'
import { Code } from '@src/utils/axios/types'
import { storage } from '@src/utils/storage'
import { ACCESS_TOKEN } from '@src/utils/storage/variables'

const instance: AxiosInstance = axios.create(axiosConfig)

axios.defaults.headers['Content-Type'] = 'application/json;'

instance.interceptors.request.use(
  (req: InternalAxiosRequestConfig) => {
    // Always try to get token, even if isAuthenticated check fails (for slow internet scenarios)
    try {
      const token = storage.get<string>(ACCESS_TOKEN)
      if (token) {
        req.headers.Authorization = `Bearer ${token}`
      }
    } catch (error) {
      // Silently fail if token retrieval fails
    }
    return req
  },
  (err: AxiosError) => Promise.reject(err),
)
instance.interceptors.response.use(
  (res: AxiosResponse) => {
    return res.data
  },
  (err: AxiosError) => {
    const { response } = err
    const { data } = response || {}
    if (response) {
      handleStatusCodes(data as Code)
    }
    return Promise.reject(data)
  },
)

export const request = (config: AxiosRequestConfig) => {
  return instance.request(config)
}

export const REQ = {
  get: (url: string, params: Record<string, unknown> = { page: 1, perPage: 1 }, config?: AxiosRequestConfig) => {
    return instance.get(url, { params, ...config })
  },

  post: (url: string, data?: Record<string, unknown>, config?: AxiosRequestConfig) => {
    return instance.post(url, data, config)
  },

  put: (url: string, data?: Record<string, unknown>, config?: AxiosRequestConfig) => {
    return instance.put(url, data, config)
  },
  patch: (url: string, data?: Record<string, unknown>, config?: AxiosRequestConfig) => {
    return instance.patch(url, data, config)
  },

  destory: (url: string, params?: Record<string, unknown>, config?: AxiosRequestConfig) => {
    return instance.delete(url, { params, ...config })
  },
}
