import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTheme } from '@src/hooks'
import { notResolveStatusSearchData, resolveStatusSearchData } from '@src/pages/(root)/ticketsManagement/data'
import { Button } from '../ui/button'

interface StatusSearchProps {
  onStatusSelect: (status: string | null) => void
  onDepartmentSelect: (dept: string | null) => void
  onTicketSelect?: (ticketId: number | null) => void
  hrTickets?: any[]
  className?: string
}

const departmentOptions = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Admin' },
  { id: 2, name: 'HR' },
  { id: 3, name: 'MSI' },
]

const TicketsSearch: React.FC<StatusSearchProps> = ({
  onStatusSelect,
  onDepartmentSelect,
  onTicketSelect,
  hrTickets = [],
  className = '',
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null)
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null)

  const [isStatusOpen, setIsStatusOpen] = useState(false)
  const [isDeptOpen, setIsDeptOpen] = useState(false)
  const [isTicketOpen, setIsTicketOpen] = useState(false)

  const statusDropdownRef = useRef<HTMLDivElement>(null)
  const deptDropdownRef = useRef<HTMLDivElement>(null)
  const ticketDropdownRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { theme } = useTheme()
  const { pathname } = useLocation()

  const statusSearchData =
    pathname === '/ticketsresolved' ? resolveStatusSearchData
    : pathname === '/ticketsmanagement' ? notResolveStatusSearchData
    : []

  const allStatuses = [{ id: 0, name: 'All' }, ...statusSearchData]
  const filteredStatuses =
    searchTerm ? allStatuses.filter((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase())) : allStatuses

  const handleStatusSelect = (name: string) => {
    setSelectedStatus(name === 'All' ? null : name)
    setIsStatusOpen(false)
    setSearchTerm('')
  }

  const handleDepartmentSelect = (name: string) => {
    setSelectedDepartment(name === 'All' ? null : name)
    setIsDeptOpen(false)
    // Reset ticket selection when department changes
    if (name !== 'HR') {
      setSelectedTicket(null)
      onTicketSelect?.(null)
    }
  }

  const handleTicketSelect = (ticketId: number | null) => {
    setSelectedTicket(ticketId)
    setIsTicketOpen(false)
  }

  const handleSearchClick = () => {
    onStatusSelect(selectedStatus)
    onDepartmentSelect(selectedDepartment)
    onTicketSelect?.(selectedTicket)
  }

  // Get HR ticket options
  const hrTicketOptions = [
    { id: 0, ticketId: null, title: 'All Tickets' },
    ...hrTickets.map((ticket) => ({
      id: ticket.id,
      ticketId: ticket.id,
      title: ticket.title,
    })),
  ]

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        statusDropdownRef.current &&
        !statusDropdownRef.current.contains(event.target as Node) &&
        deptDropdownRef.current &&
        !deptDropdownRef.current.contains(event.target as Node) &&
        ticketDropdownRef.current &&
        !ticketDropdownRef.current.contains(event.target as Node)
      ) {
        setIsStatusOpen(false)
        setIsDeptOpen(false)
        setIsTicketOpen(false)
        setSearchTerm('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (isStatusOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isStatusOpen])

  return (
    <div className={`flex w-full flex-col gap-4 md:flex-row md:items-center ${className}`}>
      {/* Status Filter */}
      <div className='relative w-full' ref={statusDropdownRef}>
        <div
          role='button'
          onClick={() => setIsStatusOpen((prev) => !prev)}
          className='flex cursor-pointer items-center justify-between rounded-lg border px-4 py-2'
        >
          <span className='truncate'>{selectedStatus || <span className='italic text-gray-500'>Select Status</span>}</span>
          <span className={`text-gray-500 ${isStatusOpen ? 'rotate-180' : ''}`}>▼</span>
        </div>

        {isStatusOpen && (
          <div
            className={`absolute z-10 mt-1 w-full rounded-lg border ${
              theme === 'light-theme' ? 'bg-white' : 'bg-black'
            } shadow-lg`}
          >
            <ul className='max-h-60 overflow-auto py-1'>
              {filteredStatuses.map((status) => (
                <li
                  key={status.id}
                  onClick={() => handleStatusSelect(status.name)}
                  className='cursor-pointer px-4 py-2 hover:bg-gray-100'
                >
                  {status.name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Department Filter */}
      <div className='relative w-full' ref={deptDropdownRef}>
        <div
          role='button'
          onClick={() => setIsDeptOpen((prev) => !prev)}
          className='flex cursor-pointer items-center justify-between rounded-lg border px-4 py-2'
        >
          <span className='truncate'>
            {selectedDepartment || <span className='italic text-gray-500'>Select Department</span>}
          </span>
          <span className={`text-gray-500 ${isDeptOpen ? 'rotate-180' : ''}`}>▼</span>
        </div>

        {isDeptOpen && (
          <div
            className={`absolute z-10 mt-1 w-full rounded-lg border ${theme === 'light-theme' ? 'bg-white' : 'bg-black'} shadow-lg`}
          >
            <ul className='max-h-60 overflow-auto py-1'>
              {departmentOptions.map((dept) => (
                <li
                  key={dept.id}
                  onClick={() => handleDepartmentSelect(dept.name)}
                  className='cursor-pointer px-4 py-2 hover:bg-gray-100'
                >
                  {dept.name}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* HR Tickets Filter - Only shown when HR department is selected AND on tickets resolved page */}
      {selectedDepartment === 'HR' && pathname === '/ticketsresolved' && (
        <div className='relative w-full' ref={ticketDropdownRef}>
          <div
            role='button'
            onClick={() => setIsTicketOpen((prev) => !prev)}
            className='flex cursor-pointer items-center justify-between rounded-lg border px-4 py-2'
          >
            <span className='truncate'>
              {selectedTicket ?
                hrTicketOptions.find((t) => t.ticketId === selectedTicket)?.title
              : <span className='italic text-gray-500'>Select Ticket</span>}
            </span>
            <span className={`text-gray-500 ${isTicketOpen ? 'rotate-180' : ''}`}>▼</span>
          </div>

          {isTicketOpen && (
            <div
              className={`absolute z-10 mt-1 w-full rounded-lg border ${theme === 'light-theme' ? 'bg-white' : 'bg-black'} shadow-lg`}
            >
              <ul className='max-h-60 overflow-auto py-1'>
                {hrTicketOptions.map((ticket) => (
                  <li
                    key={ticket.id}
                    onClick={() => handleTicketSelect(ticket.ticketId)}
                    className='cursor-pointer px-4 py-2 hover:bg-gray-100'
                  >
                    {ticket.title}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Search Button */}
      <Button onClick={handleSearchClick} icon='search' className='md:w-auto'></Button>
    </div>
  )
}

export default TicketsSearch
