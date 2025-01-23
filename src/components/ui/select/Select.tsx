interface DynamicSelectPropsType {
  label?: string
  value: string | number | undefined
  options: { name: string; id: number; type?: string }[]
  name: string
  handleChange: (event: React.ChangeEvent<HTMLSelectElement>) => void
  required?: boolean
}

export const Select = ({ label, value, options, handleChange, name, required }: DynamicSelectPropsType) => (
  <div className='col-span-12 space-y-1.5 sm:col-span-6'>
    <label
      htmlFor={name}
      className='ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'
    >
      {label} {required ? '*' : ''}
    </label>
    <select
      id={name}
      name={name}
      value={value}
      onChange={handleChange}
      className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'
    >
      {options.map((option, index) => {
        return (
          <option
            key={`${name}-${index}`}
            disabled={option.id === 0}
            value={
              option.id === 0 ? ''
              : option.type === 'department' ?
                option.id
              : option.name
            }
          >
            {option.name === 'departmentId' ? 'Department' : option.name}
          </option>
        )
      })}
    </select>
  </div>
)
