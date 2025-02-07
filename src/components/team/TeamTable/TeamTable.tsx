import { useEffect } from 'react'
import { useTeam } from '@src/hooks/useTeam'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

// import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const TeamTable = () => {
  const { team, fetchAllTeam } = useTeam()

  useEffect(() => {
    fetchAllTeam('teams')
  }, [])
  console.log('team>>>', team)
  const tableHeadData: any = {
    Id: 0,
    Name: '',
    Description: '',
    Team_Lead: '',
    Department: '',
    Manger: '',
    'No Of Users': '',
  }
  const teamsData = team?.map(({ id, name, description, team_lead, department, manger, users }) => {
    return {
      id,
      name,
      description,
      team_lead,
      department,
      manger,
      users: users.length,
    }
  })

  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={teamsData} searchQuery={''} idColumn={true}></TableRow>
      </Table>{' '}
    </>
  )
}
