import { ChangeEvent, FormEvent, useState } from 'react'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'

interface Field {
  label: string
  value: keyof FormData
  type?: 'checkbox'
  component?: React.ComponentType<any>
}

interface FormData {
  checkinDate: string
  checkoutDate: string
  mouse: boolean
  lcd: boolean
  offerLetter: boolean
  employmentProof: boolean
  chair: boolean
  table: boolean
}

const departments: Record<string, Field[]> = {
  MSI: [
    { label: 'Check-in Date', value: 'checkinDate', component: DatePick },
    { label: 'Checkout Date', value: 'checkoutDate', component: DatePick },
    { label: 'Request for Mouse', value: 'mouse', type: 'checkbox' },
    { label: 'Request for LCD', value: 'lcd', type: 'checkbox' },
  ],
  HR: [
    { label: 'Request for Offer Letter', value: 'offerLetter', type: 'checkbox' },
    { label: 'Request for Employment Proof Letter', value: 'employmentProof', type: 'checkbox' },
  ],
  Admin: [
    { label: 'Request for Chair', value: 'chair', type: 'checkbox' },
    { label: 'Request for Table', value: 'table', type: 'checkbox' },
  ],
}

const Page = () => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('')
  const [selectedField, setSelectedField] = useState<string>('')
  const [formData, setFormData] = useState<FormData>({
    checkinDate: '',
    checkoutDate: '',
    mouse: false,
    lcd: false,
    offerLetter: false,
    employmentProof: false,
    chair: false,
    table: false,
  })

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    alert('Your request has been submitted successfully!')
    setFormData({
      checkinDate: '',
      checkoutDate: '',
      mouse: false,
      lcd: false,
      offerLetter: false,
      employmentProof: false,
      chair: false,
      table: false,
    })
  }

  const renderField = () => {
    const field = departments[selectedDepartment]?.find((f) => f.value === selectedField)
    if (!field) return null

    if (field.type === 'checkbox') {
      return (
        <div className='mb-2'>
          <label className='flex items-center gap-3'>
            {field.label}
            <input
              className=''
              type='checkbox'
              name={field.value}
              checked={formData[field.value] as boolean}
              onChange={handleInputChange}
            />
          </label>
        </div>
      )
    }

    if (field.component) {
      const Component = field.component
      return (
        <Component
          handleChange={handleInputChange}
          label={field.label}
          placeholder={field.label}
          selectedDate={formData[field.value] as string}
          name={field.value}
        />
      )
    }
  }
  console.log('formData', formData)
  return (
    <div className='p-6'>
      <h1 className='mb-4 text-center text-2xl font-bold'>Ticket System</h1>
      {!selectedDepartment && (
        <div className='mb-4'>
          <label className='mb-2 block text-lg font-medium'>Select Department:</label>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
            className='w-full rounded border px-3 py-2'
          >
            <option value=''>Select Department</option>
            {Object.keys(departments).map((dept) => (
              <option key={dept} value={dept}>
                {dept} Department
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedDepartment && (
        <form onSubmit={handleSubmit}>
          <div className='mb-4'>
            <label className='mb-2 block text-lg font-medium'>Select Request Name:</label>
            <select
              value={selectedField}
              onChange={(e) => setSelectedField(e.target.value)}
              className='w-full rounded border px-3 py-2'
            >
              <option value=''>Select Request</option>
              {departments[selectedDepartment].map((field) => (
                <option key={field.value} value={field.value}>
                  {field.label}
                </option>
              ))}
            </select>
          </div>

          {renderField()}

          <div className='flex justify-center'>
            <Button type='button' onClick={() => setSelectedDepartment('')} className='mt-4'>
              Back
            </Button>
            <Button type='submit' className='ml-4 mt-4'>
              Submit
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

export default Page

// import { useState } from 'react'
// import { Button } from '@src/components/ui/button'
// import { DatePick } from '@src/components/ui/datePick/DatePick'
// import { Input } from '@src/components/ui/input/Input'

// const page = () => {
//   const [selectedDepartment, setSelectedDepartment] = useState('')
//   const [departmentFields, setDepartmentFields] = useState('')
//   const [formData, setFormData] = useState({
//     checkinDate: '',
//     checkoutDate: '',
//     mouse: false,
//     lcd: false,
//     offerLetter: false,
//     employmentProof: false,
//     chair: false,
//     table: false,
//   })

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value, type, checked } = e.target
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: type === 'checkbox' ? checked : value,
//     }))
//   }

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault()
//     console.log('Form submitted with data:', formData)
//     alert('Your request has been submitted successfully!')
//     // Reset form
//     setFormData({
//       checkinDate: '',
//       checkoutDate: '',
//       mouse: false,
//       lcd: false,
//       offerLetter: false,
//       employmentProof: false,
//       chair: false,
//       table: false,
//     })
//   }

//   return (
//     <div className='p-6'>
//       <h1 className='mb-4 text-center text-2xl font-bold'>Ticket System</h1>
//       {selectedDepartment === '' && (
//         <div className='mb-4'>
//           <label className='mb-2 block text-lg font-medium'>Select Department:</label>
//           <select
//             value={selectedDepartment}
//             onChange={(e) => setSelectedDepartment(e.target.value)}
//             className='w-full rounded border px-3 py-2'
//           >
//             <option value='MSI'>Select Department</option>
//             <option value='MSI'>MSI Department</option>
//             <option value='HR'>HR Department</option>
//             <option value='Admin'>Admin Department</option>
//           </select>
//         </div>
//       )}

//       <form onSubmit={handleSubmit}>
//         {selectedDepartment === 'MSI' && (
//           <div className=''>
//             <h2 className='mb-2 text-xl font-semibold'>MSI Department</h2>
//             <div className='mb-4'>
//               <label className='mb-2 block text-lg font-medium'>Select Request Name:</label>
//               <select
//                 value={selectedDepartment}
//                 onChange={(e) => setDepartmentFields(e.target.value)}
//                 className='w-full rounded border px-3 py-2'
//               >
//                 <option value=''>Select Rewuest</option>
//                 <option value='checkinDate'>Check-in Date</option>
//                 <option value='checkoutDate'>Checkout Date</option>
//                 <option value='mouse'>Mouse</option>
//                 <option value='lcd'>Lcd</option>
//               </select>
//             </div>
//             {departmentFields === 'checkinDate' && (
//               <div className='mb-2'>
//                 <DatePick
//                   handleChange={handleInputChange}
//                   label='Check-in Date'
//                   placeholder='Check-in Date '
//                   selectedDate={formData.checkinDate}
//                   name='checkinDate'
//                 />
//               </div>
//             )}

//             {departmentFields === 'checkoutDate' && (
//               <div className='mb-2'>
//                 <DatePick
//                   handleChange={handleInputChange}
//                   label='Checkout Date'
//                   placeholder='Checkout Date '
//                   selectedDate={formData.checkoutDate}
//                   name='checkoutDate'
//                 />
//               </div>
//             )}
//             {departmentFields === 'mouse' && (
//               <div className='space-x-3'>
//                 <label>Request for Mouse</label>
//                 <input type='checkbox' name='mouse' checked={formData.mouse} onChange={handleInputChange} />
//               </div>
//             )}
//             {departmentFields === 'lcd' && (
//               <div className='space-x-3'>
//                 <label>Request for LCD</label>
//                 <input type='checkbox' name='lcd' checked={formData.lcd} onChange={handleInputChange} />
//               </div>
//             )}
//           </div>
//         )}

//         {selectedDepartment === 'HR' && (
//           <div className='mb-4'>
//             <h2 className='mb-2 text-xl font-semibold'>HR Department</h2>
//             <div className='mb-4'>
//               <label className='mb-2 block text-lg font-medium'>Select Request Name:</label>
//               <select
//                 value={selectedDepartment}
//                 onChange={(e) => setDepartmentFields(e.target.value)}
//                 className='w-full rounded border px-3 py-2'
//               >
//                 <option value=''>Select Rewuest</option>
//                 <option value='offerLetter'>Offer Letter</option>
//                 <option value='employementLetter'> Employment Proof Letter</option>
//               </select>
//             </div>
//             {departmentFields === 'offerLetter' && (
//               <div className='mb-2'>
//                 <label>
//                   <input type='checkbox' name='offerLetter' checked={formData.offerLetter} onChange={handleInputChange} />
//                   Request for Offer Letter
//                 </label>
//               </div>
//             )}
//             {departmentFields === 'employementLetter' && (
//               <div className='mb-2'>
//                 <label>
//                   <input type='checkbox' name='employmentProof' checked={formData.employmentProof} onChange={handleInputChange} />
//                   Request for Employment Proof Letter
//                 </label>
//               </div>
//             )}
//           </div>
//         )}

//         {selectedDepartment === 'Admin' && (
//           <div className='mb-4'>
//             <h2 className='mb-2 text-xl font-semibold'>Admin Department</h2>
//             <div className='mb-4'>
//               <label className='mb-2 block text-lg font-medium'>Select Request Name:</label>
//               <select
//                 value={selectedDepartment}
//                 onChange={(e) => setDepartmentFields(e.target.value)}
//                 className='w-full rounded border px-3 py-2'
//               >
//                 <option value=''>Select Rewuest</option>
//                 <option value='chair'>Chair</option>
//                 <option value='table'> Table </option>
//               </select>
//             </div>
//             {departmentFields === 'chair' && (
//               <div className='mb-2'>
//                 <label>
//                   <input type='checkbox' name='chair' checked={formData.chair} onChange={handleInputChange} />
//                   Request for Chair
//                 </label>
//               </div>
//             )}
//             {departmentFields === 'table' && (
//               <div className='mb-2'>
//                 <label>
//                   <input type='checkbox' name='table' checked={formData.table} onChange={handleInputChange} />
//                   Request for Table
//                 </label>
//               </div>
//             )}
//           </div>
//         )}

//         {(selectedDepartment === 'MSI' || selectedDepartment === 'HR' || selectedDepartment === 'Admin') && (
//           <>
//             <div className='flex justify-center'>
//               <Button type='button' onClick={() => setSelectedDepartment('')} className='mt-4'>
//                 Back
//               </Button>
//             </div>
//             <div className='flex justify-center'>
//               <Button type='submit' className='mt-4'>
//                 Submit
//               </Button>
//             </div>
//           </>
//         )}
//       </form>
//     </div>
//   )
// }

// export default page
