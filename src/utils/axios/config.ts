import { Env } from '@src/constants/environments'

const { apiUrl, apiPrefix } = Env

export const axiosConfig = {
  baseURL: apiUrl + apiPrefix,
  timeout: 60000, // Increased to 60 seconds for slow internet connections
  withCredentials: true,
}
