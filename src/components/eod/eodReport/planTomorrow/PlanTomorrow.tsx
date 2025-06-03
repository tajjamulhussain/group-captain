import { Dispatch, SetStateAction, useEffect } from 'react'
import { Editor } from 'primereact/editor'
import { FaTrash } from 'react-icons/fa'
import { v4 as uuidv4 } from 'uuid'
import { useEod } from '@src/hooks/useEod'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'

// import { useNavigate } from 'react-router-dom'

interface Field {
  id: string
  value: string
}
interface handleReportType {
  fields: Field[] // An array of objects with `id` and `value`
  setFields: Dispatch<SetStateAction<Field[]>> // Function to update the state
}

export const PlanTomorrow: React.FC<handleReportType> = ({ fields, setFields }) => {
  const { eodForm, setEodForm } = useEod()

  useEffect(() => {
    const updatedPlanForTomorrow = fields.map((field) => field.value)
    setEodForm((prevForm) => ({
      ...prevForm,
      plan_for_tomorrow: updatedPlanForTomorrow,
    }))
  }, [fields, setEodForm])

  const handleAddField = () => {
    setFields([...fields, { id: uuidv4(), value: '' }])
  }

  const handleFieldChange = (id: string, value: string) => {
    setFields((prevFields) => prevFields.map((field) => (field.id === id ? { ...field, value } : field)))
  }

  const handleRemoveField = (id: string) => {
    setFields((prevFields) => prevFields.filter((field) => field.id !== id))
  }

  const formattedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <>
      <div className='space-y-6 border px-3 py-5 shadow-lg'>
        <div className='flex flex-col gap-4'>
          <h3 className='text-lg font-semibold'>Report of {formattedDate}</h3>
          <label htmlFor='project' className='font-semibold'>
            Plan for tomorrow
          </label>

          {fields.map((field) => (
            <div key={field.id} className='flex items-center gap-2 rounded-md border-2 px-3 py-5'>
              <Input
                id={`project-${field.id}`}
                type='text'
                name={`plan_for_tomorrow_${field.id}`}
                value={field.value}
                onChange={(e) => handleFieldChange(field.id, e.target.value)}
                placeholder={`Enter Plan`}
              />
              <FaTrash onClick={() => handleRemoveField(field.id)} className='cursor-pointer' size={20} />
            </div>
          ))}

          <div className='flex'>
            <Button onClick={handleAddField}>Add More</Button>
          </div>
        </div>
        <div className='space-y-3'>
          <h3 className='text-lg font-semibold'>Notes</h3>
          <div className='h-[400px]'>
            <Editor
              value={eodForm?.notes || ''}
              name='eod-report'
              onTextChange={(e) => setEodForm({ ...eodForm, notes: e.htmlValue || '' })}
              className='h-[83%] resize'
              aria-label='End of Day Report Editor'
            />
          </div>
        </div>
      </div>
    </>
  )
}
