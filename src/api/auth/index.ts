import { AUTH_PREFIX } from '@src/constants/variables'
import type { Login } from '@src/contexts/auth'
import { REQ } from '@src/utils/axios'

/*
 * login
 */

export const authApi = (endpoint: string, data: Login) => {
  return REQ.post(AUTH_PREFIX + endpoint, { ...data })
}

/*
 * authentication
 */

export const authenticationApi = (endpoint: string) => {
  return REQ.get(endpoint)
}

export const formDataApi = (endpoin: string, data: any) => {
  return REQ.post(endpoin, { data: data })
}
