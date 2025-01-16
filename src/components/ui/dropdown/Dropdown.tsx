// import { useState } from 'react'

// export const Dropdown = () => {
//   const [selectedOption, setSelectedOption] = useState('')

//   const handleChange = (event: any) => {
//     setSelectedOption(event.target.value)
//   }

//   return (
//     <div className='w-full'>
//       <label htmlFor='dropdown' className='block text-sm font-medium text-gray-700'>
//         Choose an option
//       </label>
//       <select
//         id='dropdown'
//         value={selectedOption}
//         onChange={handleChange}
//         className='mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm'
//       >
//         <option value=''>Select...</option>
//         <option value='option1'>Option 1</option>
//         <option value='option2'>Option 2</option>
//         <option value='option3'>Option 3</option>
//       </select>
//       {selectedOption && <p className='mt-2 text-gray-600'>You selected: {selectedOption}</p>}
//     </div>
//   )
// }
