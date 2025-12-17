import { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useRoles } from '@src/hooks/useRoles'
import { useTickets } from '@src/hooks/useTickets'
import { Button } from '@src/components/ui/button'
import { ToggleSwitch } from '@src/components/ui/toggleSwitch/ToggleSwitch'

interface TableRowProps {
  data: any[]
  searchQuery: string
  handleCheckboxChange?: (id: number, event: boolean) => void
  handleDisableCheckboxChange?: (id: number, event: boolean) => void
  handleLeavesData?: () => void
  idColumn?: boolean
  employeeIdLink?: boolean
  tdPaddingSmall?: boolean
  rowClickNavigatePath?: string
  maxwidth?: boolean
}

export const TableRow: React.FC<TableRowProps> = ({
  data,
  searchQuery,
  handleCheckboxChange,
  handleDisableCheckboxChange,
  handleLeavesData,
  tdPaddingSmall = false,
  idColumn = true,
  rowClickNavigatePath,
  maxwidth,
}) => {
  const { fetchAllRoles, roles } = useRoles()
  const { user } = useAuth()
  const { handleUpdateRecord } = useCheckin()
  const { handleUpdateTicketRecord, fetchAllTicketsRecord } = useTickets()
  const { pathname } = useLocation()
  const normalizedPath = pathname.toLowerCase()
  const navigate = useNavigate()

  useEffect(() => {
    fetchAllRoles('roles')
  }, [])

  const highlightText = (text: any) => {
    if (!searchQuery) return text

    const textStr = text ? text.toString() : ''
    const regex = new RegExp(`(${searchQuery})`, 'gi')
    const parts = textStr.split(regex)

    return parts.map((part: string, index: number) =>
      part.toLowerCase() === searchQuery.toLowerCase() ?
        <span key={index} style={{ backgroundColor: 'yellow' }}>
          {part}
        </span>
      : part,
    )
  }

  // Handle approval and rejection of statuses
  const handleStatusApprove = async (id: any, status: string) => {
    try {
      if (normalizedPath === '/leavesapproval') {
        const endpoint = status === 'approve' ? `leaves/approve/${id}` : `leaves/reject/${id}`
        await handleUpdateRecord(endpoint)
      } else if (normalizedPath === '/wfhapproval') {
        const endpoint = status === 'approve' ? `work-from-home/approve/${id}` : `work-from-home/reject/${id}`
        await handleUpdateRecord(endpoint)
      } else if (normalizedPath === '/ticketsmanagement') {
        const endpoint = status === 'approve' ? `approved` : `rejected`
        await handleUpdateTicketRecord(`tickets/${id}/resolve`, { status: endpoint })
        await fetchAllTicketsRecord('tickets')
      }
      handleLeavesData?.()
    } catch (error) {
      console.error('Error handling status update:', error)
    }
  }

  const isWorkedHoursGreaterThan9 = (workedHours: any) => {
    const hours = parseFloat(workedHours)
    return hours >= 9
  }
  const teamRole = user?.roles[0].name === 'team'
  const roleCheck = (role: string): boolean => {
    const mangerInTeam = role === 'manager' && teamRole

    return mangerInTeam
  }

  return (
    <tbody>
      {data.map((item, idx) => (
        <tr
          key={`table-row-${idx}`}
          className={`group/tr bg-bg-variant text-forground hover:bg-background-accent-400 border-b border-divider`}
        >
            {Object.entries(item).map(([key, value], i) => {
            if (key === 'id' || key === 'user_id' || key === 'roles') return null

            if (i === 0 && !idColumn) return null

            // Always use lowercase for email column, otherwise no text transform
            const isEmail = key.toLowerCase() === 'email'
            const isLastColumn = i === Object.keys(item).length - 1
            const isStatusButton = key === 'Status Button' || key === 'status_button'
            
            return (
              <td
                key={`table-data-${key}-${i}`}
                className={`whitespace-nowrap ${maxwidth ? 'lg:max-w-36 lg:text-wrap' : ''} px-3 ${rowClickNavigatePath && roles[0]?.id === user?.id ? 'cursor-pointer' : ''} ${
                  item.status === 'checked-out-missing' || item.status === 'checked-out' ?
                    isWorkedHoursGreaterThan9(item?.WorkedHrs) ? 'bg-success-400'
                    : 'bg-danger-100'
                  : item?.status === 'Holiday' || item.status === 'holiday' ? 'bg-red-500'
                  : item?.status === 'on-leave' ? 'bg-yellow-200'
                  : item?.status === 'check-in-missing' ? 'bg-red-400'
                  : ''
                } ${tdPaddingSmall ? 'py-1' : 'py-3'} ${isEmail ? 'lowercase' : ''} ${
                  isStatusButton ? 'sticky right-0 z-10 bg-white group-hover/tr:bg-slate-50 shadow-[inset_1px_0_0_0_rgb(226,232,240)]' : ''
                } ${
                  !isLastColumn ?
                    'cs-transition border-divider-200 hover:border-forground-100 group-hover/tr:border-forground-100 border-r-2 border-double'
                  : ''
                }`}
                onClick={() => {
                  if (rowClickNavigatePath && roles[0]?.id === user?.id) {
                    navigate(`${rowClickNavigatePath}?id=${item.id}`)
                  }
                }}
              >
                {(() => {
                  switch (key) {
                    case 'file':
                      if (value && typeof value === 'string' && value.startsWith('http')) {
                        // If it's an image, open in new tab
                        const isImage = /\.(jpg|jpeg|png|gif|bmp|webp)$/i.test(value)
                        if (isImage) {
                          return (
                            <a href={value} target='_blank' rel='noopener noreferrer'>
                              <Button size='xs' className='font-primary'>
                                View
                              </Button>
                            </a>
                          )
                        }
                      }
                      return value ? highlightText(value) : '-'
                    case 'usernamee': {
                      const baseTicketPath =
                        normalizedPath.startsWith('/ticketsresolved') ? '/ticketsResolved' : '/ticketsManagement'
                      const link9 = key === 'usernamee' ? `${baseTicketPath}/ticketdetails/${item.id}` : ''
                      return <Link to={link9}>{highlightText(value) ?? '-'}</Link>
                    }
                    case 'name':
                      const link2 = key === 'name' ? `ticketdetails/${item.id}` : ''

                      return <Link to={link2}>{highlightText(value) ?? '-'}</Link>
                    case 'Employee Id':
                      const link3 = key === 'Employee Id' ? `/users/user-data/?id=${item.id}` : ''
                      return <Link to={link3}>{highlightText(value) ?? '-'}</Link>
                    case 'First Name':
                    case 'Last Name':
                      const linkName = `/users/user-data/?id=${item?.user_id ?? item?.id}`
                      return (
                        <Link
                          onClick={(e) => {
                            if (roleCheck(item.roles)) {
                              e.preventDefault()
                            }
                          }}
                          to={linkName}
                        >
                          {highlightText(value) ?? '-'}
                        </Link>
                      )
                    case 'mame':
                    case 'employeescount':
                      const link = key === 'mame' || key === 'employeescount' ? `users/?dept=${highlightText(item.mame)}` : ''

                      return <Link to={link}>{highlightText(value) ?? '-'}</Link>

                    case 'employeeId':
                    case 'first_name':
                      const linkl =
                        key === 'employeeId' && pathname !== '/msi' ? `/users/user-data/?id=${item?.user_id ?? item?.id}`
                        : key === 'employeeId' && pathname === '/msi' ? `msi-form/?id=${item.employeeId}`
                        : `/users/user-data/?id=${item?.id}`

                      return (
                        <Link
                          onClick={(e) => {
                            if (roleCheck(item.roles)) {
                              e.preventDefault() // Prevent the link from navigating
                            }
                          }}
                          to={linkl}
                        >
                          {highlightText(value) ?? '-'}
                        </Link>
                      )
                    case `employees`:
                      return (
                        <Link to='users' state={{ department: item.name }}>
                          {' '}
                          {highlightText(value) ?? '-'}{' '}
                        </Link>
                      )
                    case 'isCheckInEnabled':
                    case 'Enable Check In':
                      const checkInValue = item.isCheckInEnabled !== undefined ? item.isCheckInEnabled : item['Enable Check In']
                      // Ensure boolean value for toggle switch
                      const checkInBool = Boolean(checkInValue)
                      return (
                        <ToggleSwitch
                          key={`toggle-checkin-${item?.id}-${checkInBool}`}
                          id={`checkbox-checkin-${item?.id}`}
                          checked={checkInBool}
                          onChange={(checked) => handleCheckboxChange?.(item.id, checked)}
                        />
                      )

                    case 'disableIp':
                    case 'Disable IP':
                      const disableIpValue = item.disableIp !== undefined ? item.disableIp : item['Disable IP']
                      // Properly handle boolean value - only true, 1, 'true', '1' should be true
                      // Everything else (0, false, null, undefined, '0', 'false') should be false
                      const disableIpBool = disableIpValue === true || disableIpValue === 1 || disableIpValue === 'true' || disableIpValue === '1'
                      return (
                        <ToggleSwitch
                          key={`toggle-disableip-${item?.id}-${disableIpBool}`}
                          id={`checkbox-disableip-${item?.id}`}
                          checked={disableIpBool}
                          onChange={(checked) => handleDisableCheckboxChange?.(item.id, checked)}
                        />
                      )

                    case 'status_button':
                      return (
                        <div className='flex space-x-1'>
                          <Button className='font-primary' onClick={() => handleStatusApprove(item?.id, 'approve')} size='xs'>
                            Accept
                          </Button>
                          <Button className='font-primary' onClick={() => handleStatusApprove(item?.id, 'reject')} size='xs'>
                            Reject
                          </Button>
                        </div>
                      )

                    case 'Status':
                    case 'status':
                      const statusValue = String(value || '').toLowerCase()
                      const getStatusBadgeClass = () => {
                        if (statusValue === 'approved' || statusValue === 'accept') {
                          return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200'
                        }
                        if (statusValue === 'rejected' || statusValue === 'reject') {
                          return 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200'
                        }
                        if (statusValue === 'pending' || statusValue === 'new') {
                          return 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-200'
                        }
                        return 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-200'
                      }
                      return (
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusBadgeClass()}`}
                        >
                          {String(value || '-')}
                        </span>
                      )

                    default:
                      return highlightText(value) ?? '-'
                  }
                })()}
              </td>
            )
          })}
        </tr>
      ))}
    </tbody>
  )
}
