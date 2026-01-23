import { useEffect } from 'react'
import '@src/index.css'
import { useTickets } from '@src/hooks/useTickets'
import { HomePagee } from '@src/components/homepage/HomePagee'
import { UserHomePage } from '@src/components/userHomePage/UserHomePage'

// import { useEffect, useRef } from 'react'
// import { Slide, toast } from 'react-toastify'
// import { useTickets } from '@src/hooks/useTickets'

export const meta = {
  roles: ['manager', 'admin', 'employee', 'team', 'hr', 'accounts', 'msi'],
}

export default function HomePage({ roles }: PageProps) {
  const { fetchAllTicketsRecord } = useTickets()
  const roleName = roles?.name || ''
  const isAdmin = roleName === 'admin'
  const isHr = roleName === 'hr'
  // const totalReadCount =
  //   ticketsHistory?.reduce((acc, ticket) => {
  //     const count = ticket.comments?.filter((comment: any) => comment.commentread === 0).length || 0
  //     return acc + count
  //   }, 0) || 0

  useEffect(() => {
    // Only fetch if user is authenticated
    if (!roles) {
      return
    }
    fetchAllTicketsRecord('tickets')
  }, [roles])
  console.log('roles', roles)

  // const hasRun = useRef(false)

  // useEffect(() => {
  //   if (!hasRun.current) {
  //     hasRun.current = true
  //     fetchAllTicketsRecord('tickets')
  //     toast.success(`${totalReadCount} comments unread`, {
  //       position: 'top-center',
  //       autoClose: false,
  //       hideProgressBar: true,
  //       closeOnClick: true,
  //       draggable: false,
  //       transition: Slide,
  //     })
  //   }
  // }, [fetchAllTicketsRecord, totalReadCount])
  return (
    <>
      {(isAdmin || isHr) && <HomePagee includeEmployeeWidgets={isHr} />}
      {!isAdmin && !isHr && <UserHomePage />}
    </>
  )
}
