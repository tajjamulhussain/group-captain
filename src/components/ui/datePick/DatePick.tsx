import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

interface datePickPropsType {
  label: string
  selectedDate: string | null
  handleChange: any
  name: string
  placeholder: string
  showTime?: boolean
  required?: boolean
  datef?: any
}

export const DatePick = ({
  selectedDate,
  handleChange,
  label,
  name,
  placeholder,
  showTime = false,
  required = false,
}: datePickPropsType) => {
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
        showTimeSelect={showTime}
        timeIntervals={5}
        timeCaption='Time'
        // dateFormat='yyyy/MM/dd'
        autoComplete='off'
        dateFormat={showTime ? 'dd/MMM/yyyy h:mm' : 'dd/MMM/yyyy'}
        placeholderText={placeholder}
        required={required}
      />
    </div>
  )
}
