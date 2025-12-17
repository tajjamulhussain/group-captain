import { AxiosError } from 'axios'

export interface RetryConfig {
  maxRetries?: number
  retryDelay?: number
  retryCondition?: (error: AxiosError) => boolean
}

const DEFAULT_RETRY_CONFIG: Required<RetryConfig> = {
  maxRetries: 3,
  retryDelay: 1000, // 1 second
  retryCondition: (error: AxiosError) => {
    // Retry on network errors, timeouts, or 5xx errors
    if (!error.response) {
      // Network error or timeout
      return true
    }
    const status = error.response.status
    // Retry on server errors (5xx) or specific client errors
    return status >= 500 || status === 408 || status === 429
  },
}

/**
 * Retry a failed request with exponential backoff
 */
export const retryRequest = async <T>(
  requestFn: () => Promise<T>,
  config: RetryConfig = {}
): Promise<T> => {
  const { maxRetries, retryDelay, retryCondition } = { ...DEFAULT_RETRY_CONFIG, ...config }
  
  let lastError: AxiosError | Error | null = null
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await requestFn()
    } catch (error) {
      lastError = error as AxiosError | Error
      
      // Don't retry on last attempt
      if (attempt === maxRetries) {
        break
      }
      
      // Check if we should retry this error
      if (error instanceof Error && 'response' in error) {
        const axiosError = error as AxiosError
        if (!retryCondition(axiosError)) {
          // Don't retry for this type of error
          throw error
        }
      } else if (!(error instanceof Error)) {
        // Unknown error type, don't retry
        throw error
      }
      
      // Calculate delay with exponential backoff
      const delay = retryDelay * Math.pow(2, attempt)
      
      // Wait before retrying
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
  }
  
  // All retries failed, throw the last error
  throw lastError || new Error('Request failed after retries')
}

/**
 * Check if error is a network/timeout error
 */
export const isNetworkError = (error: any): boolean => {
  if (!error) return false
  
  // Network error (no response)
  if (error.code === 'ECONNABORTED' || error.message === 'Network Error' || !error.response) {
    return true
  }
  
  // Timeout error
  if (error.code === 'ETIMEDOUT' || error.message?.includes('timeout')) {
    return true
  }
  
  return false
}

/**
 * Get user-friendly error message
 */
export const getErrorMessage = (error: any): string => {
  if (!error) return 'An unknown error occurred'
  
  if (isNetworkError(error)) {
    return 'Network connection is slow or unavailable. Please check your internet connection and try again.'
  }
  
  if (error.response) {
    const status = error.response.status
    if (status === 408) {
      return 'Request timed out. Please try again.'
    }
    if (status === 429) {
      return 'Too many requests. Please wait a moment and try again.'
    }
    if (status >= 500) {
      return 'Server error. Please try again later.'
    }
    return error.response.data?.message || `Error: ${status}`
  }
  
  return error.message || 'An error occurred. Please try again.'
}

