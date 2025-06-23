import { useCheckin } from '@src/hooks/useCheckin'

interface LimitFilterType {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  selectedOption: any
  isOpen: any
  handleshowRecord: (a: any) => void
}

interface Option {
  label: string
  value: string
}
export const LimitFilter = ({ setIsOpen, selectedOption, isOpen, handleshowRecord }: LimitFilterType) => {
  const { pagination } = useCheckin()
  const toggleDropdown = () => {
    setIsOpen((prev) => !prev)
  }

  const options: Option[] = [
    { label: `15 per page `, value: '15' },
    { label: `30 per page `, value: '30' },
    { label: `60 per page `, value: '60' },
    { label: `100 per page `, value: '100' },
  ]
  return (
    <div className='relative font-primary'>
      <button
        onClick={toggleDropdown}
        className='flex w-full items-center justify-between rounded-lg border px-4 py-2 text-left shadow-sm focus:outline-none'
      >
        <span className=''>
          {selectedOption ? options.find((option) => option.value === selectedOption)?.label : `7 per page  `}
        </span>
        <span>&nbsp; | Total {pagination?.total}</span>
        <span className='ml-2'>
          {isOpen ?
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              strokeWidth={2}
              stroke='currentColor'
              className='h-4 w-4'
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M5 15l7-7 7 7' />
            </svg>
          : <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              strokeWidth={2}
              stroke='currentColor'
              className='h-4 w-4'
            >
              <path strokeLinecap='round' strokeLinejoin='round' d='M19 9l-7 7-7-7' />
            </svg>
          }
        </span>
      </button>
      {isOpen && (
        <ul className='absolute left-0 z-50 mt-2 w-full rounded-lg border bg-white shadow-lg'>
          {options.map((option) => (
            <li
              key={option.value}
              className='cursor-pointer px-4 py-2 hover:bg-gray-100'
              onClick={() => handleshowRecord(option.value)} // Pass value directly
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
