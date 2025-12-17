import { FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useMsi } from '@src/hooks/useMsi'
import { booleanData, systemType } from '@src/pages/(root)/msi/msi-form/data'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { allUsers, fetchAllRecord } = useCheckin()
  const {
    msiForm,
    MsiRecord,
    setMsiForm,
    handleAddMsiRecord,
    fetchSingleMsiRecord,
    singleMsi,
    handleUpdateMsiRecord,
    fetchAllMsiIds,
    fetchAllMsiRecord,
  } = useMsi()

  const [isSubmitting, setIsSubmitting] = useState(false)

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const MsiTableAcess =
    user?.roles[0]?.name === 'admin' ||
    user?.roles[0]?.name === 'hr' ||
    (user?.roles[0]?.name === 'manager' && user.department?.name === 'MSI')

  useEffect(() => {
    fetchAllRecord('users')
    fetchAllMsiIds('equipments/get-all-emplyee-id')
    fetchAllMsiRecord('equipments')
  }, [])

  const numericId = Number(id)
  const userMsiRec = MsiRecord.find((user) => user.employee_id === numericId)
  useEffect(() => {
    if (userMsiRec) fetchSingleMsiRecord(`/equipments/${id}`)
  }, [id, allUsers])

  useEffect(() => {
    if (userMsiRec && singleMsi && id !== null) {
      setMsiForm((prevFormData: any) => ({
        ...prevFormData,
        // employeeId: singleMsi.employee_id,
        brand: singleMsi.brand,
        type: singleMsi.type,
        hard: singleMsi.hard,
        lcdSerialNumber: singleMsi.lcd_serial_number,
        ram: singleMsi.ram,
        headPhone: singleMsi.head_phone ? true : false,
        keyboard: singleMsi.keyboard ? true : false,
        mouse: singleMsi.mouse ? true : false,
        lcd: singleMsi.lcd ? true : false,
        serialNumber: singleMsi.serial_number,
        webCam: singleMsi.web_cam ? true : false,
        other: singleMsi.other,
      }))
    } else if (!userMsiRec) {
      setMsiForm({ employeeId: id })
    }
  }, [singleMsi, id])

  // const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  //   const { name, value, type } = e.target
  //   let updatedValue: string | number | boolean = value

  //   if (type === 'number') {
  //     updatedValue = parseFloat(value)
  //   } else if (value === 'true' || value === 'false') {
  //     updatedValue = value === 'true'
  //   }

  //   setMsiForm((prevState: any) => ({
  //     ...prevState,
  //     [name]: updatedValue,
  //   }))
  // }
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    let updatedValue: string | number | boolean = value

    if (type === 'number') {
      updatedValue = parseFloat(value)
    } else if (value === 'true' || value === 'false') {
      updatedValue = value === 'true'
    }

    setMsiForm((prevState: any) => ({
      ...prevState,
      [name]: updatedValue,
    }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      if (userMsiRec) {
        await handleUpdateMsiRecord(`/equipments/${id}`, msiForm)
      } else {
        await handleAddMsiRecord('/equipments', msiForm)
      }
      // Navigate back after successful submission
      setTimeout(() => {
        navigate('/msi')
      }, 1000)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const empName = allUsers.find((user) => user.employee_id === Number(id))
  const isUpdateMode = userMsiRec && id !== null

  // Get current equipment summary for display
  const getEquipmentSummary = () => {
    if (!singleMsi) return null

    const peripherals = []
    if (singleMsi.mouse) peripherals.push('Mouse')
    if (singleMsi.keyboard) peripherals.push('Keyboard')
    if (singleMsi.head_phone) peripherals.push('Headphone')
    if (singleMsi.web_cam) peripherals.push('Webcam')

    return {
      type: singleMsi.type || 'N/A',
      brand: singleMsi.brand || 'N/A',
      serialNumber: singleMsi.serial_number || 'N/A',
      ram: singleMsi.ram || 'N/A',
      storage: singleMsi.hard || 'N/A',
      hasLcd: singleMsi.lcd || false,
      lcdSerialNumber: singleMsi.lcd_serial_number || 'N/A',
      peripherals,
      other: singleMsi.other || null,
    }
  }

  const equipmentSummary = getEquipmentSummary()

  return (
    <div className='min-h-screen bg-slate-100'>
      {MsiTableAcess && (
        <div className='mx-auto flex max-w-5xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
          {/* Header Section */}
          <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
            <div className='flex flex-col gap-6 text-white'>
              <Button
                variant='flat'
                size='sm'
                className='w-fit bg-white/10 text-white hover:bg-white/20'
                onClick={() => navigate('/msi')}
                icon='arrow-left'
              >
                Back to Equipment List
              </Button>
              
              <div className='flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between'>
                <div className='flex flex-col gap-6 flex-1'>
                  <div className='space-y-3'>
                    <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Equipment Management</p>
                    <h1 className='text-3xl font-semibold sm:text-4xl'>
                      {isUpdateMode ? 'Update Equipment' : 'Assign Equipment'}
                    </h1>
                    <p className='max-w-2xl text-sm text-slate-100/80'>
                      {isUpdateMode 
                        ? `Update equipment details for ${empName?.first_name || ''} ${empName?.last_name || ''}.`
                        : `Assign new equipment to employee ID ${id || 'N/A'}. Fill in all hardware specifications and accessories.`}
                    </p>
                  </div>
                  {empName && (
                    <div className='rounded-2xl border border-white/10 bg-white/10 px-6 py-4 backdrop-blur'>
                      <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/70'>Employee</p>
                      <p className='mt-2 text-xl font-semibold capitalize'>
                        {empName.first_name} {empName.last_name}
                      </p>
                      <p className='mt-1 text-sm text-slate-200/70'>Employee ID: {id}</p>
                    </div>
                  )}
                </div>

                {/* Current Equipment Summary - Only show in Update Mode */}
                {isUpdateMode && equipmentSummary && (
                  <div className='rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur lg:min-w-[340px] lg:max-w-[380px]'>
                    <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-200/70 mb-4'>Current Equipment</p>
                    <div className='space-y-3'>
                      <div>
                        <p className='text-xs text-slate-200/70'>System Type</p>
                        <p className='text-sm font-semibold text-white'>{equipmentSummary.type}</p>
                      </div>
                      <div>
                        <p className='text-xs text-slate-200/70'>Brand</p>
                        <p className='text-sm font-semibold text-white'>{equipmentSummary.brand}</p>
                      </div>
                      <div>
                        <p className='text-xs text-slate-200/70'>Serial Number</p>
                        <p className='text-sm font-semibold text-white break-all'>{equipmentSummary.serialNumber}</p>
                      </div>
                      <div className='grid grid-cols-2 gap-3'>
                        <div>
                          <p className='text-xs text-slate-200/70'>RAM</p>
                          <p className='text-sm font-semibold text-white'>{equipmentSummary.ram}</p>
                        </div>
                        <div>
                          <p className='text-xs text-slate-200/70'>Storage</p>
                          <p className='text-sm font-semibold text-white'>{equipmentSummary.storage}</p>
                        </div>
                      </div>
                      <div>
                        <p className='text-xs text-slate-200/70'>LCD Monitor</p>
                        <p className='text-sm font-semibold text-white'>
                          {equipmentSummary.hasLcd ? (
                            <span className='text-green-300'>Yes {equipmentSummary.lcdSerialNumber !== 'N/A' ? `(${equipmentSummary.lcdSerialNumber})` : ''}</span>
                          ) : (
                            <span className='text-slate-400'>No</span>
                          )}
                        </p>
                      </div>
                      {equipmentSummary.peripherals.length > 0 && (
                        <div>
                          <p className='text-xs text-slate-200/70 mb-2'>Peripherals</p>
                          <div className='flex flex-wrap gap-1.5'>
                            {equipmentSummary.peripherals.map((peripheral, index) => (
                              <span
                                key={index}
                                className='rounded-full bg-white/20 px-2 py-0.5 text-xs font-semibold text-white'
                              >
                                {peripheral}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      {equipmentSummary.other && (
                        <div>
                          <p className='text-xs text-slate-200/70 mb-1'>Additional Equipment</p>
                          <p className='text-xs text-slate-100/90 line-clamp-2'>{equipmentSummary.other}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Form Section */}
          <form onSubmit={handleSubmit} className='space-y-6'>
            <section className='rounded-3xl border border-slate-200/60 bg-white/90 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
              <div className='mb-6 space-y-1'>
                <h2 className='text-lg font-semibold text-slate-900'>Basic Information</h2>
                <p className='text-sm text-slate-500'>Enter the primary equipment details and specifications.</p>
              </div>
              <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
                <Input
                  id='employeeId'
                  name='employeeId'
                  type='text'
                  label='Employee ID'
                  value={msiForm?.employeeId || id || ''}
                  placeholder='Employee ID'
                  onChange={handleChange}
                  required
                />

                <Select 
                  label='System Type' 
                  name='type' 
                  value={msiForm?.type || ''} 
                  options={systemType} 
                  handleChange={handleChange}
                />
                
                <Input
                  id='brand'
                  name='brand'
                  type='text'
                  label='Brand'
                  value={msiForm?.brand || ''}
                  placeholder='e.g. Dell, HP, Lenovo'
                  onChange={handleChange}
                />

                <Input
                  id='serialNumber'
                  name='serialNumber'
                  type='text'
                  label='Serial Number'
                  value={msiForm?.serialNumber || ''}
                  placeholder='Equipment Serial Number'
                  onChange={handleChange}
                />
                
                <Input
                  id='ram'
                  name='ram'
                  type='text'
                  label='RAM'
                  value={msiForm?.ram || ''}
                  placeholder='e.g. 8GB, 16GB'
                  onChange={handleChange}
                />
                
                <Input
                  id='hard'
                  name='hard'
                  type='text'
                  label='Storage'
                  value={msiForm?.hard || ''}
                  placeholder='e.g. 256GB SSD, 512GB SSD'
                  onChange={handleChange}
                />
              </div>
            </section>

            <section className='rounded-3xl border border-slate-200/60 bg-white/90 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
              <div className='mb-6 space-y-1'>
                <h2 className='text-lg font-semibold text-slate-900'>Display & Peripherals</h2>
                <p className='text-sm text-slate-500'>Configure display settings and peripheral accessories.</p>
              </div>
              <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
                <Select 
                  label='LCD Monitor' 
                  name='lcd' 
                  value={msiForm?.lcd} 
                  options={booleanData} 
                  handleChange={handleChange}
                />
                
                <Input
                  id='lcdSerialNumber'
                  name='lcdSerialNumber'
                  type='text'
                  label='LCD Serial Number'
                  value={msiForm?.lcdSerialNumber || ''}
                  placeholder='LCD Monitor Serial Number'
                  onChange={handleChange}
                />
                
                <Select 
                  label='Mouse' 
                  name='mouse' 
                  value={msiForm?.mouse} 
                  options={booleanData} 
                  handleChange={handleChange}
                />
                
                <Select
                  label='Keyboard'
                  name='keyboard'
                  value={msiForm?.keyboard}
                  options={booleanData}
                  handleChange={handleChange}
                />
                
                <Select
                  label='Headphone'
                  name='headPhone'
                  value={msiForm?.headPhone}
                  options={booleanData}
                  handleChange={handleChange}
                />
                
                <Select 
                  label='Webcam' 
                  name='webCam' 
                  value={msiForm?.webCam} 
                  options={booleanData} 
                  handleChange={handleChange}
                />
              </div>
            </section>

            <section className='rounded-3xl border border-slate-200/60 bg-white/90 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
              <div className='mb-6 space-y-1'>
                <h2 className='text-lg font-semibold text-slate-900'>Additional Information</h2>
                <p className='text-sm text-slate-500'>Add any additional equipment or notes.</p>
              </div>
              <div className='space-y-1.5'>
                <label htmlFor='other' className='ml-1 text-sm font-semibold text-slate-700'>
                  Extra Equipment / Notes
                </label>
                <textarea
                  id='other'
                  name='other'
                  rows={4}
                  className='block w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200'
                  placeholder='Enter any additional equipment or notes here...'
                  value={msiForm?.other || ''}
                  onChange={handleChange}
                />
              </div>
            </section>

            <div className='flex flex-col gap-4 sm:flex-row sm:justify-end'>
              <Button
                variant='outline'
                size='sm'
                type='button'
                onClick={() => navigate('/msi')}
                className='sm:min-w-[140px]'
              >
                Cancel
              </Button>
              <Button
                size='sm'
                type='submit'
                isLoading={isSubmitting}
                disabled={isSubmitting}
                className='sm:min-w-[140px]'
              >
                {isSubmitting ? 'Saving...' : isUpdateMode ? 'Update Equipment' : 'Assign Equipment'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
export default page
