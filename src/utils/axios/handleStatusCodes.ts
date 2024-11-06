import { ResponseStatusCode } from '@src/utils/axios/statusCodes'
import { Code } from '@src/utils/axios/types'
import { storage } from '@src/utils/storage'
import { ACCESS_TOKEN } from '@src/utils/storage/variables'

export const handleStatusCodes = (code: Code): void => {
  switch (code.code) {
    case ResponseStatusCode.UNAUTHORIZED:
      storage.remove(ACCESS_TOKEN)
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
