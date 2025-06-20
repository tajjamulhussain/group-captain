import React, { useState } from 'react'

interface paginationDropdownPropsType {}
const PaginationDropdown: React.FC = ({}: paginationDropdownPropsType) => {
  const [itemsPerPage, setItemsPerPage] = useState<number>(7)
  const [currentPage, setCurrentPage] = useState<number>(1)

  const options = [25, 50, 100, 500, 1000]

  const handleOptionChange = (value: number) => {
    setItemsPerPage(value)
    setCurrentPage(1) // Reset to page 1 when items per page changes
  }

  return (
    <div className='flex items-center gap-4 rounded-md border bg-gray-50 p-4'>
      <button
        className='rounded-md bg-gray-200 px-2 py-1 text-sm text-gray-500 hover:bg-gray-300'
        disabled={currentPage === 1}
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
      >
        &lt;
      </button>

      <div className='relative'>
        <button className='rounded-md border bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200'>
          Page {currentPage} ({(currentPage - 1) * itemsPerPage + 1} - {currentPage * itemsPerPage})
        </button>
        <div className='absolute left-0 mt-1 rounded-md border bg-white shadow-md'>
          {options.map((option) => (
            <button
              key={option}
              className={`block w-full px-4 py-2 text-left text-sm ${
                option === itemsPerPage ? 'bg-gray-200' : 'hover:bg-gray-100'
              }`}
              onClick={() => handleOptionChange(option)}
            >
              {option} Per Page
            </button>
          ))}
        </div>
      </div>

      <button
        className='rounded-md bg-gray-200 px-2 py-1 text-sm text-gray-500 hover:bg-gray-300'
        onClick={() => setCurrentPage((prev) => prev + 1)}
      >
        &gt;
      </button>
      {/* <Button
        icon={'chevron-right'}
        size='xs'
        shadow='md'
        variant='flat'
        rounded='md'
        onClick={() => handlePageIncDec('inc')}
        // onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
        disabled={page === totalPages}
      /> */}
    </div>
  )
}

export default PaginationDropdown
