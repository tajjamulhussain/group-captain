import { useTeam } from '@src/hooks/useTeam'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const TeamTable = () => {
  const { team } = useTeam()
  const tableHeadData: any = {
    Id: 0,
    Name: '',
    Description: '',
  }
  const teamLeadsData = team?.map(({ id, name, description }) => {
    return { id, name, description }
  })
  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={teamLeadsData} searchQuery={''} id={true}></TableRow>
      </Table>
    </>
  )
}
