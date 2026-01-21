import { ResponseStatusCode } from '@src/utils/axios/statusCodes'
import { Code } from '@src/utils/axios/types'
import { storage } from '@src/utils/storage'
import { ACCESS_TOKEN } from '@src/utils/storage/variables'

export const handleStatusCodes = (code: Code): void => {
  switch (code.code) {
    case ResponseStatusCode.UNAUTHORIZED:
      const currentPath = typeof window !== 'undefined' ? window.location.pathname : ''
      
      // Don't logout on tickets pages - 401 errors there are likely permission-based, not auth failures
      // This prevents repeated logouts when users don't have permission to access certain ticket endpoints
      if (currentPath.includes('/tickets')) {
        // Silently handle 401 on tickets pages - don't logout
        return
      }
      
      // Only logout if token exists and we're not on login page
      if (storage.isAuthenticated(ACCESS_TOKEN) && currentPath !== '/login') {
        storage.remove(ACCESS_TOKEN)
        // Reload page to clear state and redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/login'
        }
      }
      break
    case ResponseStatusCode.FORBIDDEN:
      // window.showToast(code.message, 'error');
      break
    case ResponseStatusCode.INTERNAL_SERVER_ERROR:
      // window.showToast(code.message, 'error');
      break
    case ResponseStatusCode.BAD_GATEWAY:
      // window.showToast(code.message, 'error');
      break
    case ResponseStatusCode.BAD_REQUEST:
      // window.showToast(code.message, 'error');
      break
    case ResponseStatusCode.NOT_FOUND:
      // window.showToast(code.message, 'error');
      break
    case ResponseStatusCode.METHOD_NOT_ALLOWED:
      // window.showToast(code.message, 'error');
      break
    case ResponseStatusCode.CONFLICT:
      // window.showToast(code.message, 'error');
      break
    case ResponseStatusCode.TOO_MANY_REQUESTS:
      // window.showToast(code.message, 'error');
      break
    default:
    // window.showToast(code.message, 'error');
  }
}
