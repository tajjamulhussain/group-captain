// import { FormEvent } from 'react'
// import { useMsi } from '@src/hooks/useMsi'
// import { booleanData, systemType } from '@src/pages/(root)/msi/msi-form/data'
// import { Button } from '@src/components/ui/button'
// import { Input } from '@src/components/ui/input/Input'
// import { Select } from '@src/components/ui/select/Select'

// export const MsiForm = () => {
//   const { msiForm, setMsiForm, handleAddMsiRecord } = useMsi()

//   // useEffect(() => {
//   //   if (id) fetchSingleMsiRecord(`/equipments/api/${id}`)
//   // }, [id])

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value, type } = e.target

//     let updatedValue: string | number | boolean = value

//     // Convert value to number if the input type is 'number'
//     if (type === 'number') {
//       updatedValue = parseFloat(value)
//     }
//     // Convert value to boolean if it is 'true' or 'false'
//     else if (value === 'true' || value === 'false') {
//       updatedValue = value === 'true'
//     }

//     setMsiForm((prevState) => ({
//       ...prevState,
//       [name]: updatedValue,
//     }))
//   }
//   console.log('msiForm', msiForm)
//   console.log('type', typeof msiForm?.keyboard)
//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault()
//     handleAddMsiRecord('/equipments/api', msiForm)
//   }
//   return (
//     <>
//       <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-x-1 gap-y-5'>
//         <div className='col-span-12 sm:col-span-6'>
//           <Input
//             id='employeeId'
//             name='employeeId'
//             type='number'
//             label='Employee id '
//             value={msiForm?.employee_id}
//             placeholder='Employee Id'
//             onChange={handleChange}
//           />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Select label='Status' name='type' value={msiForm?.type} options={systemType} handleChange={handleChange} />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Input
//             id='brand'
//             name='brand'
//             type='text'
//             label='Brand '
//             value={msiForm?.brand}
//             placeholder='Brand'
//             onChange={handleChange}
//           />
//         </div>

//         <div className='col-span-12 sm:col-span-6'>
//           <Input
//             id='serialNumber'
//             name='serialNumber'
//             type='text'
//             label='Serial Number '
//             value={msiForm?.serial_number}
//             placeholder='Serial Number'
//             onChange={handleChange}
//           />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Input id='ram' name='ram' type='text' label='Ram ' value={msiForm?.ram} placeholder='Ram' onChange={handleChange} />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Input
//             id='hard'
//             name='hard'
//             type='text'
//             label='Hard '
//             value={msiForm?.hard}
//             placeholder='Hard'
//             onChange={handleChange}
//           />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Select label='Lcd' name='lcd' value={msiForm?.lcd} options={booleanData} handleChange={handleChange} />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Input
//             id='LcdSerialNumber'
//             name='LcdSerialNumber'
//             type='text'
//             label='Lcd Serial Number '
//             value={msiForm?.lcd_serial_number}
//             placeholder='Lcd Serial Number'
//             onChange={handleChange}
//           />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Select label='Mouse' name='mouse' value={msiForm?.mouse} options={booleanData} handleChange={handleChange} />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Select label='Keyboard' name='keyboard' value={msiForm?.keyboard} options={booleanData} handleChange={handleChange} />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Select
//             label='Head Phone'
//             name='headPhone'
//             value={msiForm?.head_phone}
//             options={booleanData}
//             handleChange={handleChange}
//           />
//         </div>
//         <div className='col-span-12 sm:col-span-6'>
//           <Select label='Web Cam ' name='webCam' value={msiForm?.web_cam} options={booleanData} handleChange={handleChange} />
//         </div>
//         <div className='col-span-12'>
//           <Button className='' fullWidth shadow='sm' type='submit' size='xs'>
//             {/* {id === null ? 'Create user' : 'Update'} */}
//             Update Msi record
//           </Button>
//         </div>
//       </form>
//     </>
//   )
// }
