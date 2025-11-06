import { X } from 'lucide-react'
import { DatePick } from '../ui/datePick/DatePick'
import { Select } from '../ui/select/Select'
import { Button } from '../ui/button'

interface EmploymentHistoryItemProps {
  index: number // Display number (for label)
  arrayIndex: number // Actual array index (for state updates)
  history: {
    designation: string
    employmentType: string
    employeeStatus: string
    startDate: Date | null
    endDate: Date | null
    workFrom: string
    workTo: string
  }
  designations: any[]
  employmentTypes: any[]
  employeeStatuses: any[]
  weekdays: any[]
  onRemove: (index: number) => void
  onChange: (index: number, field: string, value: any) => void
}

export const EmploymentHistoryItem = ({
  index,
  arrayIndex,
  history,
  designations,
  employmentTypes,
  employeeStatuses,
  weekdays,
  onRemove,
  onChange,
}: EmploymentHistoryItemProps) => {
  const handleSelectChange = (name: string, e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value
    if (name === 'designation' || name === 'employmentType') {
      const options = name === 'designation' ? designations : employmentTypes
      const selected = options?.find((item: any) => item?.name === value)
      onChange(arrayIndex, name, selected?.id || value)
    } else if (name === 'employeeStatus') {
      onChange(arrayIndex, name, value)
    } else {
      onChange(arrayIndex, name, value)
    }
  }

  const handleDateChange = (name: string, date: Date) => {
    onChange(arrayIndex, name, date)
  }

  return (
    <div className='col-span-12 rounded-lg border border-divider bg-content1 p-4'>
      <div className='mb-4 flex items-center justify-between'>
        <h4 className='font-primary text-lg font-semibold'>Employment #{index + 1}</h4>
        <Button
          type='button'
          onClick={() => onRemove(arrayIndex)}
          className='h-8 w-8 rounded-full p-0'
          variant='flat'
          size='xs'
        >
          <X size={16} />
        </Button>
      </div>
      <div className='grid grid-cols-12 gap-4'>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Designation'
            name='designation'
            value={
              (() => {
                // Convert history.designation to string for comparison
                const designationId = String(history.designation || '')
                // Find designation by matching ID (handle both string and number)
                const foundDesignation = designations?.find((desig: any) => 
                  String(desig?.id) === designationId || 
                  desig?.id === Number(designationId) ||
                  desig?.id === history.designation
                )
                return foundDesignation?.name || ''
              })()
            }
            options={designations}
            handleChange={(e) => handleSelectChange('designation', e)}
            selectText='Select Designation'
            required
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Employment Type'
            name='employmentType'
            value={
              employmentTypes?.find((type: any) => type?.id === history.employmentType)?.name ||
              (typeof history.employmentType === 'string' ? history.employmentType : '')
            }
            options={employmentTypes}
            handleChange={(e) => handleSelectChange('employmentType', e)}
            selectText='Select Employment Type'
            required
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Employee Status'
            name='employeeStatus'
            value={history.employeeStatus || ''}
            options={employeeStatuses}
            handleChange={(e) => handleSelectChange('employeeStatus', e)}
            selectText='Select Employee Status'
            required={false}
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={(date: Date) => handleDateChange('startDate', date)}
            label='Start Date'
            placeholder='Enter Start Date'
            selectedDate={history.startDate ? history.startDate.toISOString() : null}
            name='startDate'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={(date: Date) => handleDateChange('endDate', date)}
            label='End Date (Optional)'
            placeholder='Enter End Date'
            selectedDate={history.endDate ? history.endDate.toISOString() : null}
            name='endDate'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Work From'
            name='workFrom'
            value={history.workFrom || ''}
            options={weekdays}
            handleChange={(e) => onChange(arrayIndex, 'workFrom', e.target.value)}
            selectText='Select Day'
            required={false}
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Work To'
            name='workTo'
            value={history.workTo || ''}
            options={weekdays}
            handleChange={(e) => onChange(arrayIndex, 'workTo', e.target.value)}
            selectText='Select Day'
            required={false}
          />
        </div>
      </div>
    </div>
  )
}

