// import { Editor } from 'primereact/editor'
// import { eodType } from '@src/contexts/eodContext/eodContextType'
// import { useEod } from '@src/hooks/useEod'
// import { Button } from '@src/components/ui/button'
// import { Input } from '@src/components/ui/input/Input'

// export const PlanTomorrow = () => {
//   const { eodForm, setEodForm } = useEod()
//   const handleChange = () => {}
//   // const handleEmail = () => {
//   //   createEod('eod-config/send-email')
//   // }
//   return (
//     <>
//       <div className='space-y-6 px-3 py-5 shadow-lg'>
//         <div className='flex flex-col gap-4'>
//           <h3 className='text-lg font-semibold'> Report of 04,March,2025</h3>
//           <label htmlFor='project' className='font-semibold'>
//             Plan for tomorrow
//           </label>
//           <div className='rounded-md border-2 px-3 py-5'>
//             <Input id='project' type='text' name='' value='' onChange={handleChange} placeholder='Select Project' borderb />
//           </div>
//           <div className='flex'>
//             <Button> Add More</Button>
//           </div>
//         </div>
//         <div>
//           <h3 className='text-lg font-semibold'>Notes</h3>
//           <div className='overflow-hidden'>
//             <Editor
//               value={eodForm?.general_worklogs}
//               name='eod-report'
//               onTextChange={(e) => setEodForm({ ...eodForm, general_worklogs: e.htmlValue || '' } as eodType)}
//               className='h-[400px] resize border-b'
//               aria-label='End of Day Report Editor'
//             />
//           </div>
//         </div>
//       </div>
//       {/* <Button className='mt-4' onClick={handleEmail}>
//         Send EOD
//       </Button> */}
//     </>
//   )
// }
