import { AuthLayout } from '@src/layouts/authLayout/AuthLayout'
import { PageTransition } from '@src/components/animations'

export default function Layout() {
  return (
    <PageTransition>
      <AuthLayout />
    </PageTransition>
  )
}
