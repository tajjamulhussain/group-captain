import { ResponseStatusCode } from '@src/utils/axios/statusCodes'
import { Code } from '@src/utils/axios/types'
import { storage } from '@src/utils/storage'
import { ACCESS_TOKEN } from '@src/utils/storage/variables'

export const handleStatusCodes = (code: Code): void => {
  switch (code.code) {
    case ResponseStatusCode.UNAUTHORIZED:
      // Only remove token if it actually exists (avoid removing on expected permission failures)
      // This prevents logout on slow internet when token is still being saved
      if (storage.isAuthenticated(ACCESS_TOKEN)) {
        storage.remove(ACCESS_TOKEN)
        // Reload page to clear state and redirect to login
        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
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
