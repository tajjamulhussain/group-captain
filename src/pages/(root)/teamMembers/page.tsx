import { useEffect } from 'react'
import { useTeam } from '@src/hooks/useTeam'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const Page = () => {
  const { team, fetchAllTeam } = useTeam()

  useEffect(() => {
    fetchAllTeam('teams')
  }, [])

  const tableHeadData = {
    // Id: 0,
    'First Name': '',
    'Last Name': '',
    Email: '',
    Department: '',
    Designation: '',
  }
  console.log('teamData', team)
  return (
    <div>
      {team.map(({ id, name, users, team_lead }) => {
        const teamData = users
          ?.filter((user) => user.employee_status === 'Probation' || user.employee_status === 'Permanent')
          .map(({ id, first_name, last_name, email, department, designation, roles }) => ({
            id,
            first_name,
            last_name,
            email,
            department: department?.[0]?.name || '-',
            designation: designation || '-',
            roles: roles?.[0]?.name,
          }))
        console.log('teamData', teamData)
        return (
          <div key={id} className='mb-7 space-y-5'>
            <div className='grid grid-cols-12 gap-2 px-3'>
              <div className='col-span-12 flex items-center gap-3 sm:col-span-4'>
                <h4 className='text-lg font-bold'>Team Name :</h4>
                <p className='font-semibold capitalize'>{name}</p>
              </div>

              <div className='col-span-12 flex items-center gap-3 sm:col-span-4'>
                <h4 className='text-lg font-bold'>Team Lead :</h4>
                <p className='font-semibold capitalize'>{team_lead}</p>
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

export default Page
