import { useState } from 'react'
import { useTeam } from '@src/hooks/useTeam'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'

const page = () => {
  const { team, handleDeleteTeam, fetchAllTeam } = useTeam()
  const [teamId, setteamId] = useState<{ id: string | number }>({ id: '' })

  const handleDepartmentId = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target
    const idd = team.find((nam) => nam.name === value)?.id
    if (idd) {
      setteamId({ id: idd })
    }
  }

  const handleDelete = async () => {
    await handleDeleteTeam(`teams/${teamId.id}`)
    await fetchAllTeam('teams')
  }

  return (
    <div>
      <div className='text-center font-primary font-semibold'>Delete Team</div>
      <Select
        label='Teams'
        name='id'
        value={team.find((tem) => tem.id === teamId.id)?.name ?? ''}
        options={team}
        handleChange={(e) => handleDepartmentId(e)}
        required={true}
        selectText='Select Team'
      />
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button className='mt-3 text-sm' fullWidth shadow='sm' onClick={handleDelete} size='xs'>
          Delete Team
        </Button>
      </div>
    </div>
  )
}
export default page
