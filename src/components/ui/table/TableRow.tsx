import { Link } from 'react-router-dom'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

interface TableRowProps {
  data: any[]
  searchQuery: string
  handleCheckboxChange?: (id: number, event: boolean) => void
  handleLeavesData?: () => void
  idColumn?: boolean
  employeeIdLink?: boolean
  // trBgColor?: boolean
  tdPaddingSmall?: boolean
}

export const TableRow: React.FC<TableRowProps> = ({
  data,
  searchQuery,
  handleCheckboxChange,
  handleLeavesData,
  tdPaddingSmall = false,
  // trBgColor = false,
  idColumn = true,
}) => {
  const { handleUpdateRecord } = useCheckin()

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
      const endpoint = status === 'approve' ? `leaves/approve/${id}` : `leaves/reject/${id}`
      await handleUpdateRecord(endpoint)
      handleLeavesData?.()
    } catch (error) {
      console.error('Error handling status update:', error)
    }
  }

  const isWorkedHoursGreaterThan9 = (workedHours: any) => {
    const hours = parseFloat(workedHours)
    return hours >= 9
  }

  return (
    <tbody>
      {data.map((item, idx) => (
        <tr
          key={`table-row-${idx}`}
          className={`group/tr bg-bg-variant text-forground hover:bg-background-accent-400 border-b border-divider capitalize`}
        >
          {Object.entries(item).map(([key, value], i) => {
            if (key === 'id' || key === 'user_id') return null

            if (i === 0 && !idColumn) return null

            return (
              <td
                key={`table-data-${key}-${i}`}
                className={`whitespace-nowrap px-3 ${
                  item.status === 'checked-out-missing' || item.status === 'checked-out' || item.status === 'holiday' ?
                    isWorkedHoursGreaterThan9(item?.WorkedHrs) ? 'bg-success-400'
                    : 'bg-danger-100'
                  : ''
                  // bg-[#ff000057]
                } ${tdPaddingSmall ? 'py-1' : 'py-3'} ${key === 'email' ? 'lowercase' : ''} ${
                  i !== Object.keys(item).length - 1 ?
                    'cs-transition border-divider-200 hover:border-forground-100 group-hover/tr:border-forground-100 border-r-2 border-double'
                  : ''
                }`}
              >
                {(() => {
                  switch (key) {
                    case 'employeeId':
                    case 'first_name':
                      // case 'status':
                      // case 'name':
                      const link =
                        // key === 'name' ? `users/?id=${item.id}`
                        // :
                        key === 'employeeId' ?
                          `/users/user-data/?id=${item.user_id ?? item.id}`
                        : `/users/user-data/?id=${item.id}`
                      return <Link to={link}>{highlightText(value) ?? '-'}</Link>

                    case 'isCheckInEnabled':
                      return (
                        <div>
                          <label htmlFor={`checkbox-${item?.id}`} className='flex cursor-pointer'>
                            <input
                              type='checkbox'
                              id={`checkbox-${item?.id}`}
                              checked={item.isCheckInEnabled}
                              className='peer sr-only'
                              onChange={(e) => handleCheckboxChange?.(item.id, e.target.checked)}
                            />
                            <div className="peer relative h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rtl:peer-checked:after:-translate-x-full dark:border-gray-600 dark:bg-gray-700 dark:peer-focus:ring-blue-800"></div>
                            <p className='ms-3 text-sm font-medium'>{item.isCheckInEnabled ? 'Enable' : 'Disable'}</p>
                          </label>
                        </div>
                      )

                    case 'status_button':
                      return (
                        <div className='space-x-1'>
                          <Button className='font-primary' onClick={() => handleStatusApprove(item?.id, 'approve')} size='xs'>
                            Accept
                          </Button>
                          <Button className='font-primary' onClick={() => handleStatusApprove(item?.id, 'reject')} size='xs'>
                            Reject
                          </Button>
                        </div>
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
// import { Link } from 'react-router-dom'
// import { useCheckin } from '@src/hooks/useCheckin'
// import { Button } from '@src/components/ui/button'

// interface TableRowProps {
//   data: any
//   searchQuery: string
//   handleCheckboxChange?: (id: number, event: boolean) => void
//   handleLeavesData?: () => void
//   idColumn?: Boolean
//   employeeIdLink?: boolean
//   trBgColor?: boolean
//   tdPaddingSmall?: boolean
// }

// export const TableRow: React.FC<TableRowProps> = ({
//   data,
//   searchQuery,
//   handleCheckboxChange,
//   handleLeavesData,
//   tdPaddingSmall = false,
//   trBgColor = false,
//   idColumn = true,
// }) => {
//   const { handleUpdateRecord } = useCheckin()

//   const highlightText = (text: any) => {
//     if (!searchQuery) return text

//     const textStr = text ? text.toString() : ''
//     const regex = new RegExp(`(${searchQuery})`, 'gi')
//     const parts = textStr.split(regex)

//     return parts.map((part: any, index: any) =>
//       part.toLowerCase() === searchQuery ?
//         <span key={index} style={{ backgroundColor: 'yellow' }}>
//           {part}
//         </span>
//       : part,
//     )
//   }

//   const handleStatusApprove = async (id: any, status: string) => {
//     try {
//       if (status === 'approve') {
//         await handleUpdateRecord(`leaves/approve/${id}`)
//         handleLeavesData?.()
//       } else if (status === 'reject') {
//         await handleUpdateRecord(`leaves/reject/${id}`)
//         handleLeavesData?.()
//       } else {
//         console.log('Invalid status')
//       }
//     } catch (error) {
//       console.error('Error handling status update:', error)
//     }
//   }
//   function isWorkedHoursGreaterThan9(workedHours: any) {
//     const hours = parseFloat(workedHours)
//     return hours >= 9
//   }

//   return (
//     <tbody>
//       {data?.map((item: any, idx: any) => (
//         <tr
//           key={'table-row' + idx}
//           className={`group/tr bg-bg-variant text-forground hover:bg-background-accent-400 border-b border-divider capitalize`}
//         >
//           {Object.entries(item)?.map(([key, value], i) => {
//             if (key === 'id') return null
//             if (i === 0 && idColumn !== idColumn) return null

//             return (
//               <td
//                 key={'table-data' + key + i}
//                 className={`whitespace-nowrap px-3 ${
//                   trBgColor ?
//                     isWorkedHoursGreaterThan9(item?.WorkedHrs) ? 'bg-[#99ff99]'
//                     : 'bg-[#ff000057]'
//                   : ''
//                 } ${tdPaddingSmall ? 'py-1' : 'py-3'} ${key === 'email' ? 'lowercase' : ''} ${
//                   i !== Object.keys(item).length - 1 ?
//                     'cs-transition border-divider-200 hover:border-forground-100 group-hover/tr:border-forground-100 border-r-2 border-double'
//                   : ''
//                 }`}
//               >
//                 {key !== 'isCheckInEnabled' &&
//                   key !== 'employeeId' &&
//                   key !== 'status_button' &&
//                   key !== 'name' &&
//                   key !== 'first_name' &&
//                   (highlightText(value) ?? '-')}
//                 {key === 'employeeId' && <Link to={`/users/user-data/?id=${item?.id}`}>{highlightText(value) ?? '-'} </Link>}
//                 {key === 'first_name' && <Link to={`/users/user-data/?id=${item.id}`}>{highlightText(value) ?? '-'} </Link>}
//                 {key === 'name' && <Link to={`users/?id=${item.id}`}>{highlightText(value) ?? '-'} </Link>}
//                 {key === 'isCheckInEnabled' && (
//                   <div>
//                     <label htmlFor={`checkbox-${item?.id}`} className='flex cursor-pointer'>
//                       <input
//                         type='checkbox'
//                         value=''
//                         id={`checkbox-${item?.id}`}
//                         // defaultChecked={item.isCheckInEnabled}
//                         checked={item.isCheckInEnabled}
//                         className='peer sr-only'
//                         onChange={(e) => handleCheckboxChange?.(item.id, e.target.checked)}
//                       />
//                       <div className="peer relative h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rtl:peer-checked:after:-translate-x-full dark:border-gray-600 dark:bg-gray-700 dark:peer-focus:ring-blue-800"></div>
//                       <p className='ms-3 text-sm font-medium'> {item.isCheckInEnabled ? 'Enable' : 'Disable'} </p>
//                     </label>
//                   </div>
//                 )}
//                 {key === 'status_button' && (
//                   <div className='space-x-1'>
//                     <Button className='font-primary' onClick={() => handleStatusApprove(item?.id, 'approve')} size='xs'>
//                       Accept
//                     </Button>
//                     <Button className='font-primary' onClick={() => handleStatusApprove(item?.id, 'reject')} size='xs'>
//                       Reject
//                     </Button>
//                   </div>
//                 )}
//               </td>
//             )
//           })}
//         </tr>
//       ))}
//     </tbody>
//   )
// }
