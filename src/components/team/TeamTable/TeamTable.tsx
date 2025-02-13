import { useEffect } from 'react'
import { useTeam } from '@src/hooks/useTeam'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

// import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const TeamTable = () => {
  const { team, fetchAllTeam } = useTeam()

  useEffect(() => {
    fetchAllTeam('teams')
  }, [])

  const tableHeadData: any = {
    Id: 0,
    Name: '',
    Description: '',
    Team_Lead: '',
    Department: '',
    Manger: '',
    'No Of Users': '',
  }
  const teamsData = team?.map(({ id, name, description, team_lead, department, users }) => {
    return {
      id,
      name,
      description,
      team_lead,
      department,
      manager: users.find((user) => user.designation === 'Team Lead')?.first_name,
      users: users.length,
    }
  })
  console.log('teams data', teamsData)
  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={teamsData} searchQuery={''} idColumn={true}></TableRow>
      </Table>
    </>
  )
}
