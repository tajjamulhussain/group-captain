import PhoneInput from 'react-phone-input-2'
import { DatePick } from '../ui/datePick/DatePick'
import { Input } from '../ui/input/Input'
import { Select } from '../ui/select/Select'
 
interface CreateUserCompPropsType {
  userinput: any
  handleChange: (e: { name: string; value: any } | React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
  handleDateChange: (name: string, date: Date) => void
}
 
export const CreateUserComp = ({ userinput, handleChange, handleDateChange }: CreateUserCompPropsType) => {
  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  return (
    <>
      {userinput.inputType === 'input' ?
        <div
          key={userinput.id}
          className={`col-span-12 sm:col-span-6 ${!id && (userinput.name === 'annualLeaveBalance' || userinput.name === 'casualLeaveBalance') ? 'hidden' : ''} ${id && userinput.name === 'password' ? 'hidden' : ''}`}
        >
          <Input
            id={userinput.id}
            name={userinput.name}
            type={userinput.type}
            label={userinput.label}
            value={userinput.value}
            placeholder={userinput.placeholder}
            required={userinput.required}
            onChange={handleChange}
          />
        </div>
      : userinput.inputType === 'select' ?
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label={userinput.label}
            name={userinput.name}
            value={userinput.value}
            options={userinput.selectOptions}
            handleChange={handleChange}
            required={userinput.required}
            selectText={userinput.placeholder}
          />
        </div>
      : userinput.inputType === 'datePicker' ?
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={(date: Date) => handleDateChange(userinput.name, date)}
            label={userinput.label}
            placeholder={userinput.placeholder as string}
            selectedDate={userinput.selectedDate}
            name={userinput.name}
          />
        </div>
      : <div className='col-span-12 sm:col-span-6'>
          <h4 className='mb-1 ml-1 flex items-center justify-between text-nowrap font-sans text-sm tracking-wide text-foreground'>
            Enter Your Phone Number
          </h4>
          <PhoneInput
            country={'Pakistan'}
            value={userinput.value}
            onChange={(value) => handleChange({ name: 'phone', value })}
            inputStyle={{
              width: '100%',
              // height: '40px',
              borderRadius: '6px',
            }}
            containerStyle={{
              width: '100%',
            }}
            enableSearch={true}
          />
        </div>
      }
    </>
  )
}
 