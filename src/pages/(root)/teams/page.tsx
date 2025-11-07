import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { TeamTable } from '@src/components/team/TeamTable/TeamTable'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { hasPermission } from '@src/utils/validations/hasPermission'
import MultiSelect from '@src/components/ui/multiSelect/MultiSelect'
import { useTeam } from '@src/hooks/useTeam'
import { useCheckin } from '@src/hooks/useCheckin'
import type { teamType, teamMembersType } from '@src/contexts/teamsContext/teamContextType'

export const meta = {
  roles: ['admin', 'manager', 'team', 'hr', 'employee', 'accounts'],
}

const Teams = ({ permissions }: PageProps) => {
  const {
    team,
    teamMembers,
    fetchAllTeam,
    fetchTeam,
    createTeamApi,
    handleUpdateTeam,
    handleDeleteTeam,
  } = useTeam()
  const { fetchAllRecord, allUsers } = useCheckin()

  const createTeamAccess = hasPermission(permissions, 'create:team')
  const viewTeamAccess = hasPermission(permissions, 'view:team')
  const updateTeamAccess = hasPermission(permissions, 'update:team')
  const deleteTeamAccess = hasPermission(permissions, 'delete:team')

  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null)
  const [formState, setFormState] = useState({
    name: '',
    description: '',
    users: [] as number[],
  })
  const [pendingAction, setPendingAction] = useState<'create' | 'update' | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    fetchAllTeam('teams')
    fetchAllRecord('users')
  }, [])

  useEffect(() => {
    if (!selectedTeamId) {
      setFormState({ name: '', description: '', users: [] })
      return
    }
    fetchTeam(`teams/${selectedTeamId}`)
  }, [selectedTeamId])

  useEffect(() => {
    if (!selectedTeamId || !teamMembers) return

    setFormState({
      name: teamMembers.name ?? '',
      description: teamMembers.description ?? '',
      users: teamMembers.users?.map((user) => user.id) ?? [],
    })
  }, [teamMembers, selectedTeamId])

  useEffect(() => {
    if (!selectedTeamId) return

    const refreshed = team.find((item) => item.id === selectedTeamId)
    if (!refreshed) {
      setSelectedTeamId(null)
      setFormState({ name: '', description: '', users: [] })
      return
    }
  }, [team])

  const activeMembersOptions = useMemo(() => {
    const eligibleStatuses = ['Probation', 'Permanent']
    const baseUsers = (allUsers ?? []).filter((user) => eligibleStatuses.includes(user.employee_status))
    const teamUsers =
      teamMembers?.users?.filter((user) => eligibleStatuses.includes(user.employee_status ?? user.employee_status)) ?? []

    const merged = new Map<number, any>()
    baseUsers.forEach((user) => {
      merged.set(user.id, user)
    })
    teamUsers.forEach((user) => {
      merged.set(user.id, user)
    })

    return Array.from(merged.values())
  }, [allUsers, teamMembers])

  const resetForm = () => {
    setSelectedTeamId(null)
    setFormState({ name: '', description: '', users: [] })
  }

  const handleCreate = async () => {
    const payload = {
      name: formState.name.trim(),
      description: formState.description.trim(),
      users: formState.users,
    }
    if (!payload.name || !payload.description) return
    setPendingAction('create')
    try {
      await createTeamApi('teams', payload)
      await fetchAllTeam('teams')
      resetForm()
    } finally {
      setPendingAction(null)
    }
  }

  const handleUpdate = async () => {
    if (!selectedTeamId) return
    const payload = {
      name: formState.name.trim(),
      description: formState.description.trim(),
      users: formState.users,
    }
    if (!payload.name || !payload.description) return
    setPendingAction('update')
    try {
      await handleUpdateTeam(`teams/${selectedTeamId}`, payload)
      await fetchAllTeam('teams')
    } finally {
      setPendingAction(null)
    }
  }

  const handleDelete = async () => {
    if (!selectedTeamId) return
    const selectedTeam = team.find((item) => item.id === selectedTeamId)
    const confirmed = window.confirm(
      `Delete team “${selectedTeam?.name}”? This action cannot be undone.`,
    )
    if (!confirmed) return
    setIsDeleting(true)
    try {
      await handleDeleteTeam(`teams/${selectedTeamId}`)
      await fetchAllTeam('teams')
      resetForm()
    } finally {
      setIsDeleting(false)
    }
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleUserSelection = (selectedValues: number[]) => {
    setFormState((prev) => ({
      ...prev,
      users: selectedValues,
    }))
  }

  const selectedTeamMeta = useMemo(() => {
    if (!selectedTeamId) return null
    const currentTeam = team.find((t) => t.id === selectedTeamId)
    if (!currentTeam) return null
    const members = currentTeam.users?.filter((user) => ['Probation', 'Permanent'].includes(user.employee_status)) ?? []
    const totalMembers = members.length
    const teamLead = currentTeam.team_lead
    const departmentName = members[0]?.department?.[0]?.name ?? '-'
    return {
      totalMembers,
      teamLead,
      departmentName,
    }
  }, [selectedTeamId, team])

  const isCreateDisabled =
    !formState.name.trim() ||
    !formState.description.trim() ||
    formState.users.length === 0 ||
    pendingAction !== null
  const isUpdateDisabled =
    !selectedTeamId ||
    !formState.name.trim() ||
    !formState.description.trim() ||
    formState.users.length === 0 ||
    pendingAction !== null
  const isDeleteDisabled = !selectedTeamId || isDeleting

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Collaboration</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Team Directory</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>Review every team’s roster, update charter details, and shape staffing from a single dashboard.</p>
            </div>
            <div className='grid w-full gap-4 sm:grid-cols-2 lg:w-auto'>
              <div className='flex min-w-[180px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Active Teams</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{team.length.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[180px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Rostered Members</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{
                  team
                    .reduce((acc, current) => {
                      const members = current.users?.filter((user) => ['Probation', 'Permanent'].includes(user.employee_status)) ?? []
                      return acc + members.length
                    }, 0)
                    .toString()
                    .padStart(2, '0')
                }</p>
              </div>
            </div>
          </div>
        </section>

        <div className='grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]'>
          <section className='flex flex-col rounded-3xl border border-slate-200/60 bg-white/90 shadow-lg shadow-slate-900/10 backdrop-blur-sm'>
            <header className='flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/60 px-6 py-5'>
              <div>
                <h2 className='text-base font-semibold text-slate-900'>Current teams</h2>
                <p className='text-sm text-slate-500'>Select a team to view members or edit its charter.</p>
              </div>
              <span className='rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600'>
                {team.length} total
              </span>
            </header>

            <div className='px-2 py-4 sm:px-3'>
              {viewTeamAccess ? (
                <div className='space-y-6'>
                  {team.map(({ id, name, users, team_lead, description }) => {
                    const isActive = selectedTeamId === id
                    const activeMembers = users?.filter((user) => ['Probation', 'Permanent'].includes(user.employee_status)) ?? []
                    const departmentName = activeMembers[0]?.department?.[0]?.name ?? '—'
                    const teamMembersLink = `/teams/users?team=${encodeURIComponent(name)}`

                    return (
                      <article
                        key={id}
                        className={`rounded-3xl border px-5 py-5 transition-all duration-150 ${
                          isActive ? 'border-slate-900 bg-slate-900/5 shadow-md shadow-slate-900/10' : 'border-transparent bg-white/85 hover:border-slate-200 hover:bg-white'
                        }`}
                      >
                        <div className='flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
                          <div className='space-y-1'>
                            <h3 className='text-lg font-semibold text-slate-900'>{name}</h3>
                            <p className='text-sm text-slate-500'>{description || 'No description provided.'}</p>
                            <div className='flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>
                              <span className='rounded-full bg-slate-900/10 px-3 py-1 text-slate-600'>Dept: {departmentName}</span>
                              <span className='rounded-full bg-slate-900/10 px-3 py-1 text-slate-600'>Lead: {team_lead || '—'}</span>
                              <Link
                                to={teamMembersLink}
                                className='rounded-full bg-slate-900/10 px-3 py-1 text-slate-600 transition hover:bg-slate-900 hover:text-white'
                              >
                                {activeMembers.length} members
                              </Link>
                            </div>
                          </div>
                          <div className='flex flex-wrap items-center gap-3'>
                            <Button
                              size='sm'
                              variant={isActive ? 'solid' : 'outline'}
                              color={isActive ? 'secondary' : 'primary'}
                              className='rounded-full px-5'
                              onClick={() => setSelectedTeamId(isActive ? null : id)}
                            >
                              {isActive ? 'Selected' : 'Manage'}
                            </Button>
                          </div>
                        </div>

                        {isActive && (
                          <div className='mt-6 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm'>
                            <TeamTable
                              team={team}
                              allUsers={allUsers ?? []}
                              selectedTeamId={selectedTeamId}
                              showMeta={false}
                            />
                          </div>
                        )}
                      </article>
                    )
                  })}
                </div>
              ) : (
                <div className='mx-3 rounded-2xl border border-dashed border-slate-200/80 bg-white px-6 py-8 text-center text-sm text-slate-500'>
                  You do not have permission to view teams.
                </div>
              )}
            </div>
          </section>

          <div className='flex flex-col gap-6'>
            {(createTeamAccess || updateTeamAccess) && (
              <section className='rounded-3xl border border-slate-200/60 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
                <div className='flex flex-wrap items-start justify-between gap-3'>
                  <div className='space-y-1'>
                    <h2 className='text-lg font-semibold text-slate-900'>
                      {selectedTeamId ? 'Update team' : 'Create team'}
                    </h2>
                    <p className='text-sm text-slate-500'>
                      {selectedTeamId ? 'Adjust the roster, rename the team, or refine the mission statement.' : 'Launch a new team and assign members right away.'}
                    </p>
                  </div>
                  {selectedTeamId && (
                    <Button
                      variant='flat'
                      size='sm'
                      className='rounded-full bg-slate-100 text-sm font-semibold text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                      onClick={resetForm}
                    >
                      Clear selection
                    </Button>
                  )}
                </div>

                {selectedTeamMeta && (
                  <div className='mt-4 grid gap-3 rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 sm:grid-cols-3'>
                    <span>Total Members: {selectedTeamMeta.totalMembers}</span>
                    <span>Department: {selectedTeamMeta.departmentName}</span>
                    <span>Team Lead: {selectedTeamMeta.teamLead || '—'}</span>
                  </div>
                )}

                <form className='mt-6 space-y-4' onSubmit={(event) => event.preventDefault()}>
                  <Input
                    id='team-name'
                    name='name'
                    label='Team name'
                    placeholder='e.g. Platform Enablement'
                    value={formState.name}
                    onChange={handleInputChange}
                    required
                  />

                  <div className='flex flex-col gap-1.5'>
                    <label htmlFor='team-description' className='ml-1 text-sm font-semibold text-slate-700'>
                      Description
                    </label>
                    <textarea
                      id='team-description'
                      name='description'
                      rows={4}
                      className='w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200'
                      placeholder="Capture this team's mission or service scope"
                      value={formState.description}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className='space-y-3 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-4 shadow-sm'>
                    <h3 className='text-sm font-semibold text-slate-900'>Assign members</h3>
                    <p className='text-xs text-slate-500'>Only employees currently on Probation or Permanent status are eligible for assignment.</p>
                    <MultiSelect
                      options={activeMembersOptions}
                      teamStateUsers={formState.users}
                      onChange={handleUserSelection}
                    />
                  </div>

                  <div className='flex flex-wrap gap-3'>
                    {createTeamAccess && (
                      <Button
                        size='sm'
                        color='secondary'
                        className='flex-1 min-w-[140px] rounded-full shadow-sm shadow-secondary/30'
                        onClick={handleCreate}
                        disabled={isCreateDisabled}
                        isLoading={pendingAction === 'create'}
                      >
                        Add team
                      </Button>
                    )}
                    {updateTeamAccess && (
                      <Button
                        size='sm'
                        variant='outline'
                        className='flex-1 min-w-[140px] rounded-full border-slate-300 text-slate-700 hover:border-slate-500'
                        onClick={handleUpdate}
                        disabled={isUpdateDisabled}
                        isLoading={pendingAction === 'update'}
                      >
                        Save changes
                      </Button>
                    )}
                  </div>
                </form>
              </section>
            )}

            {deleteTeamAccess && (
              <section className='rounded-3xl border border-slate-200/60 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
                <h2 className='text-lg font-semibold text-slate-900'>Delete team</h2>
                <p className='mt-1 text-sm text-slate-500'>Select a team and confirm to archive it.</p>
                <Button
                  size='sm'
                  color='danger'
                  className='mt-6 w-full rounded-full shadow-sm shadow-red-500/20'
                  onClick={handleDelete}
                  disabled={isDeleteDisabled}
                  isLoading={isDeleting}
                >
                  Remove selected team
                </Button>
                <p className='mt-3 text-xs text-slate-400'>Deleting a team does not remove the associated employees.</p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Teams
