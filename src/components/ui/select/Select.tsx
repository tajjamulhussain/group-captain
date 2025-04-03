import { cn } from '@src/utils/styles'

interface DynamicSelectPropsType {
  label?: string
  value: string | number | undefined | any
  options: { name?: string; id: number; type?: string }[] | any
  name: string
  handleChange: (event: React.ChangeEvent<HTMLSelectElement>) => void
  required?: boolean
  className?: string
  id?: boolean
  selectText?: string
  disabled?: boolean
}

export const Select = ({
  label,
  value,
  options,
  handleChange,
  name,
  required,
  className,
  selectText,
  id,
  disabled = false,
}: DynamicSelectPropsType) => (
  <div className='space-y-1.5'>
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
      disabled={disabled}
      onChange={handleChange}
      className={cn(
        'text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6',
        className,
      )}
    >
      {selectText && <option value=''>{selectText}</option>}
      {options?.map((option: any, index: any) => {
        return (
          <option key={`${name}-${index}`} value={id ? option.employee_id : option.name}>
            {id && option.employee_id} &nbsp; {option.name}
          </option>
        )
      })}
    </select>
  </div>
)
//  {id ? option.employee_id : ''}
