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
        const teamData = users
          ?.filter((user) => user.employee_status === 'Probation' || user.employee_status === 'Permanent')
          .map(({ id, first_name, last_name, email, department, designation }) => ({
            id,
            first_name,
            last_name,
            email,
            department: department?.[0]?.name || '-',
            designation: designation || '-',
          }))

        const allMangers = allUsers.filter((user) => user.roles[0].name === 'manager')
        const departmentManger = allMangers.find((use) => use?.department?.name === teamData[0]?.department)

        return (
          <div key={id} className='mb-10 space-y-5'>
            <div className='grid grid-cols-12 gap-2 sm:gap-0'>
              <div className='col-span-6 flex flex-nowrap items-center gap-2 sm:col-span-4'>
                <h4 className='whitespace-nowrap text-medium font-bold sm:text-lg'>Team Name :</h4>
                <p className='whitespace-nowrap font-semibold capitalize'>{name}</p>
              </div>

              <div className='col-span-6 flex items-center gap-3 sm:col-span-4'>
                <h4 className='whitespace-nowrap text-medium font-bold sm:text-lg'>Team Lead :</h4>
                <p className='whitespace-nowrap font-semibold capitalize'>{team_lead}</p>
              </div>
              <div className='col-span-12 flex items-center gap-3 sm:col-span-4'>
                <h4 className='whitespace-nowrap text-medium font-bold sm:text-lg'>Manager :</h4>
                <p className='whitespace-nowrap font-semibold capitalize'> {departmentManger?.first_name} </p>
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
