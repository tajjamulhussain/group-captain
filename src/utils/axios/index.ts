import axios, {
  AxiosError,
  AxiosResponse,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from 'axios';
import { storage } from '@src/utils/storage';
import { Code } from '@src/utils/axios/types';
import { axiosConfig } from '@src/utils/axios/config';
import { ACCESS_TOKEN } from '@src/utils/storage/variables';
import { handleStatusCodes } from '@src/utils/axios/handleStatusCodes';

const instance: AxiosInstance = axios.create(axiosConfig);

axios.defaults.headers['Content-Type'] = 'application/json;';

instance.interceptors.request.use(
  (req: InternalAxiosRequestConfig) => {
    if (storage.isAuthenticated(ACCESS_TOKEN)) {
      req.headers.Authorization = storage.getAuthorization(ACCESS_TOKEN);
    }
    return req;
  },
  (err: AxiosError) => Promise.reject(err),
);
instance.interceptors.response.use(
  (res: AxiosResponse) => {
    return res.data;
  },
  (err: AxiosError) => {
    const { response } = err;
    const { data } = response || {};
    if (response) {
      handleStatusCodes(data as Code);
    }
    return Promise.reject(data);
  },
);

export const request = (config: AxiosRequestConfig) => {
  return instance.request(config);
};

export const REQ = {
  get: (
    url: string,
    params?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ) => {
    return instance.get(url, { params, ...config });
  },

  post: (
    url: string,
    data?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ) => {
    return instance.post(url, data, config);
  },

  put: (
    url: string,
    data?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ) => {
    return instance.put(url, data, config);
  },

  destory: (
    url: string,
    params?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ) => {
    return instance.delete(url, { params, ...config });
  },
};
