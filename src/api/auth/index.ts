import { REQ } from '@src/utils/axios';
import { AUTH_PREFIX } from '@src/constants/variables';
import { Login } from '@src/api/auth/types';

/*
 * login
 */

export const authApi = (endpoint: string, data: Login) => {
  return REQ.post(AUTH_PREFIX + endpoint, { ...data });
};

/*
 * authentication
 */

export const authenticationApi = (endpoint: string) => {
  return REQ.get(endpoint);
};

export const formDataApi = (endpoin: string, data: any) => {
  return REQ.post(endpoin, { data: data });
};
