import { ChangeEvent, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'

interface InputProps {
  id: string | number | any
  name: string
  inputHeight?: string
  type?: 'tel' | 'url' | 'text' | 'email' | 'number' | 'search' | 'password' | 'checkbox' | any
  state?: string
  label?: string
  forget?: boolean
  required?: boolean
  placeholder?: string
  // defaultValue?: string | null
  maxLength?: number
  value?: any
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  error?: { name: string; state: boolean; message: string }
  checked?: boolean
  borderb?: boolean
  disable?: boolean
  readonly?: boolean
}

export const Input: React.FC<InputProps> = ({
  id,
  name,
  label,
  state,
  onChange,
  readonly = false,
  maxLength,
  value,
  placeholder,
  // defaultValue,
  type = 'text',
  forget = true,
  required = false,
  borderb,
  checked,
  error = { name: '', state: false, message: '' },
  inputHeight,
  disable,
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
            htmlFor={id}
            className={`ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground ${
              error.name === name && error.state ? 'text-danger' : 'text-black'
            }`}
          >
            <span>
              {label} {required || type === 'password' ? '*' : ''}{' '}
            </span>
            {type === 'password' && forget && (
              <Link
                to='/forget-password'
                className='font-semibold text-accent transition-colors duration-200 ease-out hover:opacity-80'
              >
                Forget password?
              </Link>
            )}
          </label>
          <div className='relative space-y-1'>
            <input
              id={id}
              name={name}
              readOnly={readonly}
              onChange={onChange}
              required={required}
              placeholder={placeholder}
              // defaultValue={defaultValue ?? ''}
              disabled={disable}
              value={value}
              type={type === 'password' ? password : type}
              autoComplete={type === 'password' ? 'off' : 'new-password'}
              maxLength={maxLength}
              className={`placeholder:text-foreground-varient block border ${inputHeight} w-full rounded-md ${borderb ? 'border-b' : 'border'} bg-content1 px-2 py-1.5 pl-4 text-foreground outline-none sm:text-sm sm:leading-6 ${
                error.name === name && error.state ? 'border-danger' : 'border-divider'
              }`}
            />
            {error.name === name && error.state && (
              <p className='text-left text-xs capitalize text-danger transition-all duration-300 ease-out'>{error.message}</p>
            )}
            {type === 'password' && (
              <span
                className='absolute right-4 top-1 cursor-pointer select-none text-foreground'
                onClick={handleClickShowPassword}
              >
                {!showPassword ?
                  <EyeOff strokeWidth={1.5} width={18} />
                : <Eye strokeWidth={1.5} width={18} />}
              </span>
            )}
          </div>
        </div>
      : <div className='input flex items-center justify-center'>
          <input
            id={id}
            name={name}
            type={type}
            onChange={onChange}
            checked={checked || false}
            className={`h-4 w-4 cursor-pointer appearance-none rounded border-2 transition-all ${
              checked ? 'border-primary bg-primary' : 'border-slate-300 bg-white'
            }`}
            style={{
              backgroundImage: checked ? 'url("data:image/svg+xml,%3csvg viewBox=\'0 0 16 16\' fill=\'white\' xmlns=\'http://www.w3.org/2000/svg\'%3e%3cpath d=\'M12.207 4.793a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L4 12.586l7.793-7.793a1 1 0 011.414 0z\'/%3e%3c/svg%3e")' : 'none',
              backgroundSize: '75%',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          />
          <label
            htmlFor={id}
            className={`ms-2 cursor-pointer text-nowrap font-primary text-base font-medium text-slate-700 ${state ? 'text-foreground' : 'text-foreground/10'}`}
          >
            {label}
          </label>
        </div>
      }
    </>
  )
}
