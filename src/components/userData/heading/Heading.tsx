import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

interface HeadingPropsType {
  heading: string
  itemKey?: string
  handleArrowClick?: (key?: string) => void
}

const headingThemeClasses: Record<string, string> = {
  'Personal Information': 'border-sky-200 bg-sky-50 text-sky-900',
  'Leaves Balance': 'border-emerald-200 bg-emerald-50 text-emerald-900',
  'Employment History': 'border-amber-200 bg-amber-50 text-amber-900',
  'Work Information': 'border-indigo-200 bg-indigo-50 text-indigo-900',
  'Equipment Information': 'border-violet-200 bg-violet-50 text-violet-900',
  'Check in Check out History': 'border-rose-200 bg-rose-50 text-rose-900',
  'Leaves History': 'border-cyan-200 bg-cyan-50 text-cyan-900',
  'Work From Home History': 'border-slate-200 bg-slate-50 text-slate-900',
}

export const Heading = ({ heading, itemKey, handleArrowClick }: HeadingPropsType) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded)
  }

  const themeClasses = headingThemeClasses[heading] || 'border-slate-200/70 bg-white/80 text-slate-900'

  return (
    <div
      className={`flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 font-primary text-lg font-semibold shadow-sm backdrop-blur transition-colors duration-300 hover:border-slate-300 ${themeClasses}`}
      onClick={toggleExpansion}
    >
      <h3 className='tracking-tight'>{heading}</h3>
      <div className='flex items-center lg:hidden' onClick={() => handleArrowClick?.(itemKey)}>
        {isExpanded && itemKey ?
          <ChevronUp className='h-5 w-5 text-current' />
        : <ChevronDown className='h-5 w-5 text-current' />}
      </div>
    </div>
  )
}
