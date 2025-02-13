import { user } from '@src/contexts/checkinContext/CheckinContextType'

interface MultiSelectProps {
  options: user[]
  teamStateUsers: any
  onChange: (selectedIds: number[]) => void
}

const MultiSelect: React.FC<MultiSelectProps> = ({ options, onChange, teamStateUsers }) => {
  // const [selectedOptions, setSelectedOptions] = useState<number[]>([])

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(event.target.selectedOptions, (option) => Number(option.value))
    onChange(selected)
    console.log('e', event.target.selectedOptions)
  }

  return (
    <div className='w-full space-y-2'>
      <label
        htmlFor='multi-select'
        className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'
      >
        Select Team Members
      </label>
      <select
        id='multi-select'
        multiple
        value={teamStateUsers}
        onChange={handleChange}
        className='w-full rounded-lg border border-gray-300 p-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500'
      >
        {options.map((option) => (
          <option key={option.id} className='py-2' value={option.id}>
            {option.first_name} {option.last_name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default MultiSelect
