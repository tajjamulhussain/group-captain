import { useState } from 'react'
import { Keyboard } from 'lucide-react'
import { Button } from '@src/components/ui/button/Button'

export const CsrDropdown = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  const options = ['Laptop', 'Desktop', 'Headphone', 'Keyboard', ' Mouse', 'Web Cam ', 'LCD']

  const toggleDropdown = () => {
    setIsOpen(!isOpen)
  }

  const handleCheckboxChange = (option: string) => {
    setSelectedOptions((prev) => (prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]))
  }

  return (
    <div className='relative w-full'>
      {/* Dropdown Button */}
      <Button onClick={toggleDropdown} fullWidth className='bg-white font-medium text-foreground'>
        {selectedOptions.length > 0 ? `${selectedOptions.length} Selected` : 'Select Options'}
        <svg
          xmlns='http://www.w3.org/2000/svg'
          className={`h-5 w-5 transform transition-transform ${isOpen ? 'rotate-180' : 'rotate-0'}`}
          viewBox='0 0 20 20'
          fill='currentColor'
        >
          <path
            fillRule='evenodd'
            d='M5.293 9.293a1 1 0 011.414 0L10 12.586l3.293-3.293a1 1 0 011.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z'
            clipRule='evenodd'
          />
        </svg>
      </Button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className='absolute z-40 mt-2 max-h-60 w-full overflow-y-auto rounded-lg border border-gray-300 bg-white font-primary tracking-wide shadow-lg'>
          {options.map((option) => (
            <label key={option} className='flex cursor-pointer items-center gap-2 p-3 hover:bg-gray-100'>
              <input
                type='checkbox'
                checked={selectedOptions.includes(option)}
                onChange={() => handleCheckboxChange(option)}
                className='text-foreground-varient block rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'
              />
              <Keyboard />
              {option}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
