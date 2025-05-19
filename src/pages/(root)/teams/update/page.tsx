import { useEffect, useState } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { useTeam } from '@src/hooks/useTeam'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import MultiSelect from '@src/components/ui/multiSelect/MultiSelect'

const Page = () => {
  const { handleUpdateTeam, team, fetchAllTeam, fetchTeam, teamMembers } = useTeam()
  const { fetchAllRecord, allUsers } = useCheckin()
  const options = allUsers?.filter((user) => user.employee_status === 'Probation' || user.employee_status === 'Permanent') || []
  const [teamId, setTeamId] = useState<number | string>('')
  const [teamState, setTeamState] = useState({
    name: '',
    description: '',
    users: [] as number[],
  })

  useEffect(() => {
    fetchAllTeam('teams')
    fetchAllRecord('users')
  }, [])

  useEffect(() => {
    if (teamId) {
      fetchTeam(`teams/${teamId}`)
    }
  }, [teamId])

  useEffect(() => {
    if (teamMembers && teamId !== '') {
      setTeamState({
        name: teamMembers.name || '',
        description: teamMembers.description || '',
        users: teamMembers.users?.map((user) => user.id) || [],
      })
    }
  }, [teamMembers])

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setTeamState((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleTeamId = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedTeam = team.find((t) => t.name === e.target.value || '')
    if (selectedTeam?.id) {
      setTeamId(selectedTeam.id)
    } else {
      setTeamId('')
    }
  }

  const handleSelectionChange = (selectedValues: number[]) => {
    setTeamState((prevState) => ({
      ...prevState,
      users: selectedValues,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await handleUpdateTeam(`teams/${teamId}`, teamState)
    await setTeamState({ name: '', description: '', users: [] })
    setTeamId('')
  }

  return (
    <form className='grid grid-cols-12 gap-3' onSubmit={handleSubmit}>
      <div className='col-span-12 text-center font-primary font-semibold'>Update Team</div>

      {/* Team Selection */}
      <div className='col-span-12 sm:col-span-12'>
        <div className='space-y-1.5'>
          <label className='ml-1 font-sans text-sm tracking-wide text-foreground'>Select Team</label>
          <select
            value={team.find((t) => t.id === teamId)?.name || ''}
            onChange={handleTeamId}
            className='block w-full rounded-md border bg-content1 px-2 py-1.5 text-sm capitalize text-foreground sm:leading-6'
          >
            <option value=''>Select Team</option>
            {team.map((option) => (
              <option key={option.id} value={option.name}>
                {option.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Team Name */}
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='name'
          name='name'
          type='text'
          label='Name'
          value={teamState.name}
          placeholder='Name'
          required
          onChange={handleChange}
        />
      </div>

      {/* Team Description */}
      <div className='col-span-12 sm:col-span-12'>
        <Input
          id='description'
          name='description'
          type='text'
          label='Description'
          value={teamState.description}
          placeholder='Description'
          required
          onChange={handleChange}
        />
      </div>

      {/* MultiSelect */}
      <div className='col-span-12'>
        <MultiSelect teamStateUsers={teamState.users} options={options} onChange={handleSelectionChange} />
      </div>

      {/* Selected Members */}
      <div className='col-span-12'>
        <p className='text-sm'>
          Selected Members:{' '}
          {teamState.users
            .map((userId) => allUsers.find((user) => user.id === userId)?.first_name)
            .filter(Boolean)
            .join(', ')}
        </p>
      </div>

      {/* Submit Button */}
      <div className='col-span-12 mx-auto w-full sm:max-w-[50%] md:max-w-[40%] lg:max-w-[30%]'>
        <Button type='submit' fullWidth shadow='sm' size='xs'>
          Update Team
        </Button>
      </div>
    </form>
  )
}

export default Page
