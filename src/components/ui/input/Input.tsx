import { ChangeEvent, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'

interface InputProps {
  name: string
  inputHeight?: string
  type?: 'tel' | 'url' | 'text' | 'email' | 'number' | 'search' | 'password' | 'checkbox'
  state?: string
  label?: string
  forget?: boolean
  required?: boolean
  placeholder?: string
  defaultValue?: string | null
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  error?: { name: string; state: boolean; message: string }
}

export const Input: React.FC<InputProps> = ({
  name,
  label,
  state,
  onChange,
  placeholder,
  defaultValue,
  type = 'text',
  forget = true,
  required = false,
  error = { name: '', state: false, message: '' },
  inputHeight,
}) => {
  const [showPassword, setShowPassword] = useState(false)
  const [password, setPassword] = useState('password')
  const handleClickShowPassword = () => {
    setShowPassword(!showPassword)
    setPassword(showPassword ? 'password' : 'text')
  }

  return (
    <>
      {type !== 'checkbox' ?
        <div className='flex w-full flex-col gap-1.5'>
          <label
            htmlFor={name}
            className={`text-foreground ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide ${
              error.name === name && error.state ? 'text-danger' : 'text-black'
            }`}
          >
            <span>{label}</span>
            {type === 'password' && forget && (
              <Link to='/' className='font-semibold text-primary transition-colors duration-200 ease-out hover:text-primary-100'>
                Forget password?
              </Link>
            )}
          </label>
          <div className='relative space-y-1'>
            <input
              id={name}
              name={name}
              onChange={onChange}
              required={required}
              placeholder={placeholder}
              defaultValue={defaultValue ?? ''}
              type={type === 'password' ? password : type}
              autoComplete={type === 'password' ? 'new-password' : 'off'}
              className={`placeholder:text-foreground-varient block ${inputHeight} text-foreground w-full rounded-md border bg-transparent px-2 py-1.5 pl-4 shadow-sm outline-none sm:text-sm sm:leading-6 ${
                error.name === name && error.state ? 'border-danger' : 'border-foreground'
              }`}
            />
            {error.name === name && error.state && (
              <p className='text-left text-xs capitalize text-danger transition-all duration-300 ease-out'>{error.message}</p>
            )}
            {type === 'password' && (
              <span
                className='text-foreground absolute right-4 top-1 cursor-pointer select-none'
                onClick={handleClickShowPassword}
              >
                {!showPassword ?
                  <EyeOff strokeWidth={1.5} width={18} />
                : <Eye strokeWidth={1.5} width={18} />}
              </span>
            )}
          </div>
        </div>
      : <div className='input flex items-center'>
          <input
            id={name}
            name={name}
            type={type}
            onChange={onChange}
            defaultChecked={false}
            className='h-4 w-4 appearance-none border border-primary'
          />
          <label htmlFor={name} className={`ms-2 text-nowrap ${state ? 'text-foreground' : 'text-foreground/10'} text-sm`}>
            {label}
          </label>
        </div>
      }
    </>
  )
}
// <div>
//   {inputs.map((input, index) => (
//     <input
//       key={index}
//       value={input}
//       onChange={(event) => handleChange(index, event)}
//     />
//   ))}
//   <button onClick={handleAddInput}>Add Input</button>
// </div>;
