import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'

export default function AdminPage() {
  const { fetchAllRecord } = useCheckin()
  const { authenticatedUser } = useAuth()
  useEffect(() => {
    if (authenticatedUser?.id) {
      fetchAllRecord(`/users`)
    }
  }, [authenticatedUser])
  return (
    <div>
      <h3>admin page</h3>
    </div>
  )
}
