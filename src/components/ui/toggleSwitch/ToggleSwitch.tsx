import React from 'react'

interface ToggleSwitchProps {
  id: string
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  id,
  checked,
  onChange,
  label,
  disabled = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onChange(e.target.checked)
  }

  return (
    <div>
      <label htmlFor={id} className='flex cursor-pointer'>
        <input
          type='checkbox'
          id={id}
          checked={checked}
          className='peer sr-only'
          onChange={handleChange}
          disabled={disabled}
        />
        <div className="peer relative h-6 w-11 rounded-full bg-gray-200 after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-blue-600 peer-checked:after:translate-x-full peer-checked:after:border-white peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rtl:peer-checked:after:-translate-x-full dark:border-gray-600 dark:bg-gray-700 dark:peer-focus:ring-blue-800 peer-disabled:opacity-50 peer-disabled:cursor-not-allowed"></div>
        {label && <p className='ms-3 text-sm font-medium'>{label}</p>}
      </label>
    </div>
  )
}

