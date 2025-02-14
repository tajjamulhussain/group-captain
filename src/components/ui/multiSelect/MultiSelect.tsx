import { useEffect, useState } from 'react'
import { user } from '@src/contexts/checkinContext/CheckinContextType'

interface MultiSelectProps {
  options: user[]
  teamStateUsers: number[]
  onChange: (selectedIds: number[]) => void
}

const MultiSelect: React.FC<MultiSelectProps> = ({ options, onChange, teamStateUsers }) => {
  const [selectedOptions, setSelectedOptions] = useState<number[]>(teamStateUsers || [])

  useEffect(() => {
    setSelectedOptions(teamStateUsers || [])
  }, [teamStateUsers])

  const handleCheckboxChange = (id: number) => {
    const updatedSelectedOptions =
      selectedOptions.includes(id) ? selectedOptions.filter((optionId) => optionId !== id) : [...selectedOptions, id]

    setSelectedOptions(updatedSelectedOptions)
    onChange(updatedSelectedOptions)
    console.log('Updated Selected Options:', updatedSelectedOptions)
  }

  return (
    <div className='w-full rounded-2xl bg-white p-4 shadow-md'>
      <h2 className='mb-4 text-lg font-semibold text-gray-800'>Select Team Members</h2>
      <div className='space-y-3'>
        {options.map((option) => (
          <div key={option.id} className='flex items-center rounded-lg bg-gray-50 p-3 transition-colors hover:bg-gray-100'>
            <input
              type='checkbox'
              id={`checkbox-${option.id}`}
              checked={selectedOptions.includes(option.id)}
              onChange={() => handleCheckboxChange(option.id)}
              className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
            />
            <label htmlFor={`checkbox-${option.id}`} className='ml-3 w-full text-sm font-medium text-gray-700'>
              {option.first_name} {option.last_name}
            </label>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MultiSelect

// import { useState } from 'react'
// import { user } from '@src/contexts/checkinContext/CheckinContextType'

// interface MultiSelectProps {
//   options: user[]
//   teamStateUsers: any
//   onChange: (selectedIds: number[]) => void
// }

// const MultiSelect: React.FC<MultiSelectProps> = ({ options, onChange, teamStateUsers }) => {
//   const [selectedOptions, setSelectedOptions] = useState<number[]>([])

//   const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
//     const selected = Array.from(event.target.selectedOptions, (option) => Number(option.value))
//     setSelectedOptions(selected)
//     onChange(selected)
//     console.log('e', event.target.selectedOptions)
//   }

//   return (
//     <div className='w-full space-y-2'>
//       <label
//         htmlFor='multi-select'
//         className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'
//       >
//         Select Team Members
//       </label>
//       <select
//         id='multi-select'
//         multiple
//         value={teamStateUsers}
//         onChange={handleChange}
//         className='w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
//       >
//         {options.map((option) => (
//           <option key={option.id} className='py-2' value={option.id}>
//             {option.first_name} {option.last_name}
//           </option>
//         ))}
//       </select>
//     </div>
//   )
// }

// export default MultiSelect
