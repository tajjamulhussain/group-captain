// useState removed as it's not used
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'
import { Button } from '@src/components/ui/button/Button'

interface AdvanceFiltersProps {
  filters: {
    checkinMissing: boolean
    checkoutMissing: boolean
    enableCheckin: boolean | undefined
    disableIp: boolean | undefined
    teamId: string
    departmentId: string
    sortBy: string
    sortOrder: string
  }
  onFiltersChange: (filters: AdvanceFiltersProps['filters']) => void
  onApply: () => void
  onReset: () => void
  departments: any[]
  teams: any[]
  userRole?: string
  userDepartment?: string
  userTeams?: any[]
}

export const AdvanceFilters = ({
  filters,
  onFiltersChange,
  onApply,
  onReset,
  departments,
  teams,
  userRole,
  userDepartment,
  userTeams,
}: AdvanceFiltersProps) => {
  // Filter departments and teams based on user role
  const filteredDepartments = (() => {
    if (userRole === 'manager' || userRole === 'team') {
      // Manager and Team Lead: Show only their department
      if (userDepartment) {
        return departments.filter((dept) => dept.name?.toLowerCase() === userDepartment.toLowerCase())
      }
      return []
    }
    // Admin/HR/Accounts: Show all departments
    return departments
  })()

  const filteredTeams = (() => {
    if (userRole === 'manager') {
      // Manager: Show all their teams (can have multiple teams)
      if (userTeams && userTeams.length > 0) {
        const userTeamIds = userTeams.map((team: any) => team.id)
        return teams.filter((team) => userTeamIds.includes(team.id))
      }
      return []
    } else if (userRole === 'team') {
      // Team Lead: Show only their teams
      if (userTeams && userTeams.length > 0) {
        const userTeamIds = userTeams.map((team: any) => team.id)
        return teams.filter((team) => userTeamIds.includes(team.id))
      }
      return []
    }
    // Admin/HR/Accounts: Show all teams
    return teams
  })()
  const handleCheckboxChange = (name: keyof AdvanceFiltersProps['filters'], value: boolean | undefined) => {
    onFiltersChange({
      ...filters,
      [name]: value,
    })
  }

  const handleSelectChange = (name: keyof AdvanceFiltersProps['filters'], value: string) => {
    onFiltersChange({
      ...filters,
      [name]: value,
    })
  }

  const sortByOptions = [
    { name: 'Joining Date', value: 'joining_date' },
    { name: 'Last Date', value: 'last_date' },
    { name: 'First Name', value: 'first_name' },
  ]

  const sortOrderOptions = [
    { name: 'Ascending', value: 'asc' },
    { name: 'Descending', value: 'desc' },
  ]

  return (
    <div className='space-y-2.5'>
      <div className='grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4'>
        {/* Check-in Missing */}
        <div className='flex items-center'>
          <Input
            id='checkinMissing'
            name='checkinMissing'
            type='checkbox'
            label='Check-in Missing'
            checked={filters.checkinMissing}
            onChange={(e) => handleCheckboxChange('checkinMissing', e.target.checked)}
          />
        </div>

        {/* Check-out Missing */}
        <div className='flex items-center'>
          <Input
            id='checkoutMissing'
            name='checkoutMissing'
            type='checkbox'
            label='Check-out Missing'
            checked={filters.checkoutMissing}
            onChange={(e) => handleCheckboxChange('checkoutMissing', e.target.checked)}
          />
        </div>

        {/* Enable Check-in */}
        <div className='flex items-center'>
          <Input
            id='enableCheckin'
            name='enableCheckin'
            type='checkbox'
            label='Enable Check-in'
            checked={filters.enableCheckin === true}
            onChange={(e) => handleCheckboxChange('enableCheckin', e.target.checked ? true : undefined)}
          />
        </div>

        {/* Disable IP */}
        <div className='flex items-center'>
          <Input
            id='disableIp'
            name='disableIp'
            type='checkbox'
            label='Disable IP'
            checked={filters.disableIp === true}
            onChange={(e) => handleCheckboxChange('disableIp', e.target.checked ? true : undefined)}
          />
        </div>

        {/* Department */}
        <div>
          <Select
            label='Department'
            name='departmentId'
            value={filteredDepartments?.find((d) => String(d.id) === filters.departmentId)?.name || filters.departmentId}
            options={filteredDepartments?.map((dept) => ({ id: dept.id, name: dept.name })) || []}
            handleChange={(e) => {
              // Find department by name (since Select uses name as value)
              const selectedDept = filteredDepartments?.find((d) => d.name === e.target.value)
              handleSelectChange('departmentId', selectedDept ? String(selectedDept.id) : e.target.value)
            }}
            selectText='Select Department'
            disabled={userRole === 'manager'} // Disable for Manager as it's fixed
          />
        </div>

        {/* Team Name */}
        <div>
          <Select
            label='Team Name'
            name='teamId'
            value={filteredTeams?.find((t) => String(t.id) === filters.teamId)?.name || filters.teamId}
            options={filteredTeams?.map((team) => ({ id: team.id, name: team.name })) || []}
            handleChange={(e) => {
              // Find team by name (since Select uses name as value)
              const selectedTeam = filteredTeams?.find((t) => t.name === e.target.value)
              handleSelectChange('teamId', selectedTeam ? String(selectedTeam.id) : e.target.value)
            }}
            selectText='Select Team'
          />
        </div>

        {/* Sort By */}
        <div>
          <Select
            label='Sort By'
            name='sortBy'
            value={filters.sortBy}
            options={sortByOptions}
            handleChange={(e) => handleSelectChange('sortBy', e.target.value)}
            selectText='Select Sort Option'
          />
        </div>

        {/* Sort Order */}
        <div>
          <Select
            label='Sort Order'
            name='sortOrder'
            value={filters.sortOrder}
            options={sortOrderOptions}
            handleChange={(e) => handleSelectChange('sortOrder', e.target.value)}
            selectText='Select Order'
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className='flex justify-end gap-2 border-t border-slate-200/70 pt-2.5'>
        <Button variant='flat' size='xs' onClick={onReset}>
          Reset
        </Button>
        <Button variant='solid' size='xs' onClick={onApply}>
          Apply Filters
        </Button>
      </div>
    </div>
  )
}

