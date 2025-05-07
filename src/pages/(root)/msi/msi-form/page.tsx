import { FormEvent, useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useMsi } from '@src/hooks/useMsi'
import { booleanData, systemType } from '@src/pages/(root)/msi/msi-form/data'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { user } = useAuth()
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
    if (userMsiRec) {
      await handleUpdateMsiRecord(`/equipments/${id}`, msiForm)
    } else {
      await handleAddMsiRecord('/equipments', msiForm)
    }
  }

  const empName = allUsers.find((user) => user.employee_id === Number(id))

  return (
    <>
      {MsiTableAcess && (
        <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-x-1 gap-y-5'>
          <div className='col-span-12'>
            <h3 className='text-center font-primary text-lg font-bold uppercase'>
              {empName?.first_name} {empName?.last_name}
              {/* {singleMsi?.employee?.first_name} {singleMsi?.employee?.last_name} */}
            </h3>
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Input
              id='employeeId'
              name='employeeId'
              type='text'
              label='Employee Id '
              value={msiForm?.employeeId || id || ''}
              placeholder='Employee Id'
              onChange={handleChange}
            />
          </div>

          <div className='col-span-12 sm:col-span-6'>
            <Select label='Type' name='type' value={msiForm?.type || ''} options={systemType} handleChange={handleChange} />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Input
              id='brand'
              name='brand'
              type='text'
              label='Brand '
              value={msiForm?.brand || ''}
              placeholder='Brand'
              onChange={handleChange}
            />
          </div>

          <div className='col-span-12 sm:col-span-6'>
            <Input
              id='serialNumber'
              name='serialNumber'
              type='text'
              label='Serial Number '
              value={msiForm?.serialNumber || ''}
              placeholder='Serial Number'
              onChange={handleChange}
            />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Input
              id='ram'
              name='ram'
              type='text'
              label='Ram '
              value={msiForm?.ram || ''}
              placeholder='Ram'
              onChange={handleChange}
            />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Input
              id='hard'
              name='hard'
              type='text'
              label='Hard '
              value={msiForm?.hard || ''}
              placeholder='Hard'
              onChange={handleChange}
            />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Select label='Lcd' name='lcd' value={msiForm?.lcd} options={booleanData} handleChange={handleChange} />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Input
              id='lcdSerialNumber'
              name='lcdSerialNumber'
              type='text'
              label='Lcd Serial Number '
              value={msiForm?.lcdSerialNumber || ''}
              placeholder='Lcd Serial Number'
              onChange={handleChange}
            />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Select label='Mouse' name='mouse' value={msiForm?.mouse} options={booleanData} handleChange={handleChange} />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Select
              label='Keyboard'
              name='keyboard'
              value={msiForm?.keyboard}
              options={booleanData}
              handleChange={handleChange}
            />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Select
              label='Head Phone'
              name='headPhone'
              value={msiForm?.headPhone}
              options={booleanData}
              handleChange={handleChange}
            />
          </div>
          <div className='col-span-12 sm:col-span-6'>
            <Select label='Web Cam ' name='webCam' value={msiForm?.webCam} options={booleanData} handleChange={handleChange} />
          </div>

          <div className='col-span-12 space-y-1.5 sm:col-span-6'>
            <label className='ml-1 text-nowrap font-sans text-sm capitalize tracking-wide text-foreground'>Extra Equipment</label>
            <textarea
              name='other'
              className='placeholder:text-foreground-vaextrarient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 text-foreground outline-none sm:text-sm sm:leading-6'
              id={msiForm?.other}
              value={msiForm?.other || ''}
              onChange={handleChange}
            />
          </div>
          <div className='col-span-12'>
            <Button className='' fullWidth shadow='sm' type='submit' size='xs'>
              {id === null ? 'Create' : 'Update'}
            </Button>
          </div>
        </form>
      )}
    </>
  )
}
export default page
