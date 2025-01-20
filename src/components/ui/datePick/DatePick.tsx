import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

interface datePickPropsType {
  label: string
  selectedDate: string | null
  handleChange: (date: Date | null) => void
  name: string
  placeholder: string
}

export const DatePick = ({ selectedDate, handleChange, label, name, placeholder }: datePickPropsType) => {
  return (
    <div className='space-y-1.5'>
      <label className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
        {label}
      </label>
      <DatePicker
        selected={selectedDate ? new Date(selectedDate) : null} // Can be null
        className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'
        onChange={handleChange}
        name={name}
        // dateFormat='yyyy/MM/dd'
        dateFormat='dd/MMM/yyyy' // Format for 04/Sept/2023
        placeholderText={placeholder}
      />
    </div>
  )
}
