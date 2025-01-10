interface DynamicSelectPropsType {
  label: string
  value: string | number
  options: Array<string | number>
  name: string
  handleChange: (event: React.ChangeEvent<HTMLSelectElement>) => void
}

export const Select = ({ label, value, options, handleChange, name }: DynamicSelectPropsType) => (
  <div className='col-span-12 space-y-1.5 sm:col-span-6'>
    <label
      htmlFor={name}
      className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'
    >
      {label} :
    </label>
    <select
      id={name}
      name={name}
      value={value}
      onChange={handleChange}
      className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 text-foreground outline-none sm:text-sm sm:leading-6'
    >
      {options.map((option, index) => (
        <option
          key={`${name}-${index}`}
          disabled={option === 'Select Designation'}
          value={option === 'Select Designation' ? '' : option}
        >
          {option}
        </option>
      ))}
    </select>
  </div>
)
