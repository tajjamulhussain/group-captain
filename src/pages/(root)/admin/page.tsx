// import { useEffect } from 'react'
// import { useAuth } from '@src/hooks'
// import { useCheckin } from '@src/hooks/useCheckin'
// import { Button } from '@src/components/ui/button'

// export default function AdminPage() {
//   const { handleLogout } = useAuth()
//   const { fetchAllRecord, allUsers } = useCheckin()

//   useEffect(() => {
//     fetchAllRecord('/users')
//   }, [])

//   useEffect(() => {
//     console.log('Updated allUsers state:', allUsers)
//   }, [allUsers])

//   return (
//     <div className='font-primary'>
//       <Button size='sm' onClick={handleLogout} className='ml-auto flex justify-end'>
//         Log out
//       </Button>
//       <h6 className='text-center font-bold'>Users Data</h6>
//       <div className='mt-3 gap-3 space-y-3 md:flex md:space-y-0'>
//         {allUsers.map((user) => (
//           <div key={user.id} className='flex-grow rounded-lg border border-blue-100 p-3 md:w-1/2'>
//             <p>
//               <span className='font-medium'> Id : </span> {user.id}
//             </p>
//             <p>
//               <span className='font-medium'> Name :</span> <span className='capitalize'> {user.firstName} </span> {user.lastName}
//             </p>
//             <p>
//               <span className='font-medium'> Email :</span> {user.email}
//             </p>
//             <p>
//               <span className='font-medium'> Role :</span> <span className='capitalize'> {user.role} </span>{' '}
//             </p>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }
