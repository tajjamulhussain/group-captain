import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { useTeam } from '@src/hooks/useTeam'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const TeamTable = () => {
  const { team, fetchAllTeam } = useTeam()
  const { allUsers, fetchAllRecord } = useCheckin()

  useEffect(() => {
    fetchAllTeam('teams')
    fetchAllRecord('users')
  }, [])

  const tableHeadData = {
    // id: 0,
    'First Name': '',
    'Last Name': '',
    Email: '',
    Department: '',
    Designation: '',
  }

  if (!team) {
    return <div>Loading...</div>
  }

  return (
    <div>
      {team.map(({ id, name, users, team_lead }) => {
        const teamData = users.map(({ id, first_name, last_name, email, department, designation }) => ({
          id,
          first_name,
          last_name,
          email,
          department: department?.[0]?.name || '-',
          designation: designation || '-',
        }))

        const allMangers = allUsers.filter((user) => user.roles[0].name === 'manager')
        const departmentManger = allMangers.find((use) => use.department?.name === teamData[0].department)

        return (
          <div key={id} className='mb-7 space-y-5'>
            <div className='grid grid-cols-12'>
              <div className='col-span-4 flex items-center gap-3'>
                <h4 className='text-lg font-bold'>Team Name :</h4>
                <p className='font-semibold capitalize'>{name}</p>
              </div>

              <div className='col-span-4 flex items-center gap-3'>
                <h4 className='text-lg font-bold'>Team Lead :</h4>
                <p className='font-semibold capitalize'>{team_lead}</p>
              </div>
              <div className='col-span-4 flex items-center gap-3'>
                <h4 className='text-lg font-bold'>Manger :</h4>
                <p className='font-semibold capitalize'> {departmentManger?.first_name} </p>
              </div>
            </div>

            <Table>
              <TableHead data={tableHeadData} />
              <TableRow data={teamData} searchQuery={''} idColumn={true} />
            </Table>
          </div>
        )
      })}
    </div>
  )
}

{
  /* <div className='col-span-12 flex items-center gap-3'>
                <h4 className='text-lg font-semibold'>Description :</h4>
                <p className='font-bold capitalize'> {description} </p>
              </div> */
}

// import { useEffect } from 'react'
// import { useTeam } from '@src/hooks/useTeam'
// import { Table, TableHead, TableRow } from '@src/components/ui/table'

// const page = () => {
//   const { team, fetchAllTeam } = useTeam()

//   useEffect(() => {
//     fetchAllTeam('teams')
//   }, [])

//   const tableHeadData = {
//     Id: 0,
//     'First Name': '',
//     'Last Name': '',
//     Email: '',
//     Department: '',
//     Designation: '',
//   }

//   if (!team) {
//     return <div>Loading...</div>
//   }
//   const employeeUserFilteredData =
//     team.users &&
//     team.users.map(({ id, first_name, last_name, email, department, designation }) => {
//       return {
//         id,
//         first_name,
//         last_name,
//         email,
//         department,
//         designation,
//       }
//     })
//   return (
//     <div className='mb-8'>
//       {/* <h2 className='mb-4 text-xl font-bold capitalize'>{name}</h2>
//       <h5 className='mb-4 text-lg font-semibold capitalize'>{description}</h5> */}
//       <Table>
//         <TableHead data={tableHeadData} />
//         <TableRow data={employeeUserFilteredData} searchQuery={''} idColumn={true} />
//       </Table>
//     </div>
//   )
// }

// export default page
