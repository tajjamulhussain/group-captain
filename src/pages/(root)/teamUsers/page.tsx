import { useEffect } from 'react'
import { useTeam } from '@src/hooks/useTeam'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const Page = () => {
  const { team, fetchAllTeam } = useTeam()

  useEffect(() => {
    fetchAllTeam('teams')
  }, [])

  const tableHeadData = {
    Id: 0,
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
      {team.map(({ id, name, description, users }) => {
        const teamData = users.map(({ id, first_name, last_name, email, department, designation }) => ({
          id,
          first_name,
          last_name,
          email,
          department: department?.[0]?.name || '-',
          designation: designation || '-',
        }))

        return (
          <div key={id} className='mb-8'>
            <h2 className='mb-4 text-xl font-bold capitalize'>{name}</h2>
            <h5 className='mb-4 text-lg font-semibold capitalize'>{description}</h5>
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
