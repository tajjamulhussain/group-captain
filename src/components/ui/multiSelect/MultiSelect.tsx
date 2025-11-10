import { useEffect, useState } from 'react'
import { user } from '@src/contexts/checkinContext/CheckinContextType'

interface MultiSelectProps {
  options: user[]
  teamStateUsers: number[]
  onChange: (selectedIds: number[]) => void
}

const MultiSelect: React.FC<MultiSelectProps> = ({ options, onChange, teamStateUsers }) => {
  const [selectedOptions, setSelectedOptions] = useState<number[]>(teamStateUsers || [])
  const [searchQuery, setSearchQuery] = useState<string>('')

  useEffect(() => {
    setSelectedOptions(teamStateUsers || [])
  }, [teamStateUsers])

  const handleCheckboxChange = (id: number) => {
    const updatedSelectedOptions =
      selectedOptions.includes(id) ? selectedOptions.filter((optionId) => optionId !== id) : [...selectedOptions, id]

    setSelectedOptions(updatedSelectedOptions)
    onChange(updatedSelectedOptions)
  }

  const filteredOptions = options.filter((option) =>
    `${option.first_name} ${option.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className='w-full select-none rounded-2xl py-2 shadow-md'>
      <h2 className='mb-4 text-lg font-semibold'>Select Team Members</h2>
      <input
        type='text'
        placeholder='Search team members...'
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className='placeholder:text-foreground-varient block w-full rounded-md border bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'
      />
      <div className='mt-2 max-h-64 space-y-3 overflow-y-auto pr-1'>
        {filteredOptions.length > 0 ?
          filteredOptions.map((option) => (
            <div
              key={option.id}
              className='flex items-center rounded-lg bg-gray-50 p-3 hover:bg-gray-100 dark-theme:bg-[#18181B]'
            >
              <input
                type='checkbox'
                id={`checkbox-${option.id}`}
                checked={selectedOptions.includes(option.id)}
                onChange={() => handleCheckboxChange(option.id)}
                className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
              />
              <label htmlFor={`checkbox-${option.id}`} className='ml-3 w-full text-sm font-medium capitalize text-gray-700'>
                {option.first_name} {option.last_name}
              </label>
            </div>
          ))
        : <p className='text-sm text-gray-500'>No team members found.</p>}
      </div>
    </div>
  )
}

export default MultiSelect
