import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

// Import icons

interface HeadingPropsType {
  heading: string
  itemKey?: string
  handleArrowClick?: (key?: string) => void
}

export const Heading = ({ heading, itemKey, handleArrowClick }: HeadingPropsType) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded)
  }

  return (
    <div
      className='flex cursor-pointer items-center justify-between bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'
      onClick={toggleExpansion} // Handle click to toggle
    >
      <h3>{heading}</h3>
      <div className='flex items-center lg:hidden' onClick={() => handleArrowClick?.(itemKey)}>
        {isExpanded && itemKey ?
          <ChevronUp className='h-5 w-5' />
        : <ChevronDown className='h-5 w-5' />}
      </div>
    </div>
  )
}
