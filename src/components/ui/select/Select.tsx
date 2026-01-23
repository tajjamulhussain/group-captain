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
  leaveduration?: any
}
const formatName = (str: string) => str.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (char) => char.toUpperCase())
export const Select = ({
  label,
  value,
  options,
  handleChange,
  name,
  required,
  className,
  selectText,
  leaveduration,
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
        'text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 !capitalize text-foreground outline-none sm:text-sm sm:leading-6',
        className,
      )}
    >
      {selectText && <option value=''>{selectText}</option>}
      {options
        ?.filter((option: any, index: number, self: any[]) => {
          // Remove duplicates based on id or name
          if (option.id !== undefined) {
            return index === self.findIndex((o: any) => o.id === option.id)
          }
          if (option.name !== undefined) {
            return index === self.findIndex((o: any) => o.name === option.name)
          }
          return true
        })
        ?.map((option: any, index: any) => {
          return (
            <option
              key={`${name}-${option.id || option.name || index}`}
              className='!capitalize'
              value={
                id ? option.employee_id
                : (leaveduration || option.value !== undefined) ?
                  option.value
                : option.name
              }
            >
              {id && option.employee_id} &nbsp;
              {formatName(option.name)}
            </option>
          )
        })}
    </select>
  </div>
)
