import { AuthProvider } from '@src/contexts/auth/AuthProvider'
import { BaseLayout } from '@src/layouts/BaseLayout'
import { ScrollToTop } from '@src/components/scrollToTop'

export default function layout() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <BaseLayout />
    </AuthProvider>
  )
}
