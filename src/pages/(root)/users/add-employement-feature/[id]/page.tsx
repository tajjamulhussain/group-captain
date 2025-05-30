import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDesignation } from '@src/hooks/useDesignation'
import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Select } from '@src/components/ui/select/Select'
import { employmentType } from '../../data'

const Page = () => {
  const { id } = useParams()
  const numericId = Number(id)
  const { designations, fetchAllDesignation } = useDesignation()
  const { createEmpFeature, singlEmpFeature, fetchEmpFeature } = useEmpFeature()

  useEffect(() => {
    fetchAllDesignation('designations')
    fetchEmpFeature(`employment-history/${id}`)
  }, [])
  console.log('singlEmpFeature', singlEmpFeature)
  const [formData, setFormData] = useState({
    startDate: null,
    endDate: null,
    designation: '',
    employmentType: '',
  })
  // useEffect(() => {
  //   if (singlEmpFeature) {
  //     setFormData({
  //       startDate: singlEmpFeature.startDate || null,
  //       endDate: singlEmpFeature.endDate || null,
  //       designation: singlEmpFeature.designation || '',
  //       employmentType: singlEmpFeature.employmentType || '',
  //     })
  //   }
  // }, [singlEmpFeature])
  const handleChange = (name: string, value: any) => {
    // If `value` is an event, extract the value from the target
    const actualValue = value?.target ? value.target.value : value.toISOString().split('T')[0]
    setFormData({ ...formData, [name]: actualValue })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Construct the payload
    const payload = {
      ...formData,
      userId: Number(numericId),
    }

    await createEmpFeature(`employment-history`, payload)
  }
  console.log('formData', formData)
  return (
    <>
      <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-3'>
        <h3 className='col-span-12 text-center font-primary text-xl font-bold'> Add Employement History </h3>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Designation'
            name='designation'
            value={formData.designation}
            options={designations}
            handleChange={(value) => handleChange('designation', value)}
            selectText='Select Designation'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <Select
            label='Employment Type'
            name='employmentType'
            value={formData.employmentType}
            options={employmentType}
            handleChange={(value) => handleChange('employmentType', value)}
            selectText='Select Employment Type'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={(date: Date) => handleChange('startDate', date)}
            label='Start Date'
            placeholder='Enter Start Date'
            selectedDate={formData.startDate}
            name='startDate'
          />
        </div>
        <div className='col-span-12 sm:col-span-6'>
          <DatePick
            handleChange={(date: Date) => handleChange('endDate', date)}
            label='End Date'
            placeholder='Enter End Date'
            selectedDate={formData.endDate}
            name='endDate'
          />
        </div>
        <Button className={`col-span-12 mx-auto max-w-max px-5 text-sm`} shadow='sm' type='submit' size='xs'>
          Update
        </Button>
      </form>
    </>
  )
}

export default Page
