import React, { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useTheme } from '@src/hooks'
import { notResolveStatusSearchData, resolveStatusSearchData } from '@src/pages/(root)/ticketsManagement/data'

// export const statusSearchData = [
//   { id: 1, name: 'Pending', placeholder: 'search Pending' },
//   { id: 2, name: 'New', placeholder: 'search New' },
//   { id: 3, name: 'On Hold', placeholder: 'search On Hold' },
//   { id: 4, name: 'Closed', placeholder: 'search Closed' },
//   { id: 5, name: 'Resolved', placeholder: 'search Resolved' },
//   { id: 6, name: 'In progress', placeholder: 'search In progress' },
//   { id: 7, name: 'Cancelled', placeholder: 'search Cancelled' },
//   { id: 8, name: 'Awaiting Employee Response', placeholder: 'search Awaiting Employee Response' },
// ]

interface StatusSearchProps {
  onStatusSelect: (status: string | null) => void
  className?: string
}

const TicketsSearch: React.FC<StatusSearchProps> = ({ onStatusSelect, className = '' }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { theme } = useTheme()
  const { pathname } = useLocation()
  console.log('pathname', pathname)

  let statusSearchData =
    pathname === '/ticketsresolved' ? resolveStatusSearchData
    : pathname === '/ticketsmanagement' ? notResolveStatusSearchData
    : []

  const allStatuses = [{ id: 0, name: 'All', placeholder: 'Select all statuses' }, ...statusSearchData]

  const filteredStatuses =
    searchTerm ? allStatuses.filter((status) => status.name.toLowerCase().includes(searchTerm.toLowerCase())) : allStatuses

  const handleSelect = (name: string) => {
    let newStatus: string | null = name

    if (name === 'All') {
      newStatus = selectedStatus === 'All' ? null : 'All'
    } else {
      // Deselect 'All' if a specific status is selected
      newStatus = selectedStatus === name ? null : name
    }

    setSelectedStatus(newStatus)
    onStatusSelect(newStatus === 'All' ? null : newStatus)
    setIsOpen(false)
    setSearchTerm('')
  }

  // const clearSelection = (e: React.MouseEvent) => {
  //   e.stopPropagation()
  //   setSelectedStatus(null)
  //   onStatusSelect(null)
  // }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <div
        role='button'
        aria-haspopup='listbox'
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex cursor-pointer items-center justify-between rounded-lg border px-4 py-2 transition-all duration-200 ${
          isOpen ? '' : ''
        }`}
      >
        <div className='flex items-center truncate'>
          {selectedStatus ?
            <>
              <span className='truncate'>{selectedStatus === 'All' ? 'All' : selectedStatus}</span>
              {/* <button
                onClick={clearSelection}
                className='ml-2 flex h-5 w-5 items-center justify-center rounded-full'
                aria-label='Clear selection'
              >
                ×
              </button> */}
            </>
          : <span className='font-primary text-sm italic text-gray-500'>Select Status to search</span>}
        </div>
        <span className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>▼</span>
      </div>

      {isOpen && (
        <div
          className={`absolute z-10 mt-1 w-full rounded-lg border ${theme === 'light-theme' ? 'bg-white' : 'bg-black'} shadow-lg`}
        >
          {/* <div className='p-2'>
            <input
              ref={inputRef}
              type='text'
              placeholder='Search statuses...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='w-full rounded-md border px-3 py-2 outline-none'
            />
          </div> */}
          <ul className='max-h-60 overflow-auto py-1' role='listbox'>
            {filteredStatuses.length > 0 ?
              filteredStatuses.map((status) => (
                <li
                  key={status.id}
                  role='option'
                  aria-selected={selectedStatus === status.name}
                  onClick={() => handleSelect(status.name)}
                  className={`cursor-pointer px-4 py-2 ${selectedStatus === status.name ? '' : ''}`}
                >
                  {status.name}
                </li>
              ))
            : <li className='px-4 py-2'>No statuses found</li>}
          </ul>
        </div>
      )}
    </div>
  )
}

export default TicketsSearch
