import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDepartments } from '@src/hooks/useDepartments'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { hasPermission } from '@src/utils/validations/hasPermission'
import type { departmentType } from '@src/contexts/departmentContext/DeprtmentContextType'

export const meta = {
  roles: ['admin', 'manger'],
}

export default function page({ permissions }: PageProps) {
  const {
    departments,
    fetchAllDepartments,
    createDepartment,
    handleUpdateDepartment,
    handleDeleteDepartment,
  } = useDepartments()
  const [selectedDepartment, setSelectedDepartment] = useState<departmentType | null>(null)
  const [formState, setFormState] = useState({
    name: '',
    description: '',
  })
  const [pendingAction, setPendingAction] = useState<'create' | 'update' | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const createDepartmentAccess = hasPermission(permissions, 'create:department')
  const viewDepartmentAccess = hasPermission(permissions, 'view:department')
  const updateDepartmentAccess = hasPermission(permissions, 'update:department')
  const deleteDepartmentAccess = hasPermission(permissions, 'delete:department')

  useEffect(() => {
    fetchAllDepartments('departments')
  }, [])

  useEffect(() => {
    if (!selectedDepartment) {
      setFormState({ name: '', description: '' })
      return
    }
    setFormState({
      name: selectedDepartment.name ?? '',
      description: selectedDepartment.description ?? '',
    })
  }, [selectedDepartment])

  useEffect(() => {
    if (!selectedDepartment) return

    const refreshed = departments.find((dept) => dept.id === selectedDepartment.id)
    if (!refreshed) {
      setSelectedDepartment(null)
      setFormState({ name: '', description: '' })
      return
    }
    if (
      refreshed.name !== selectedDepartment.name ||
      refreshed.description !== selectedDepartment.description
    ) {
      setSelectedDepartment(refreshed)
      setFormState({ name: refreshed.name ?? '', description: refreshed.description ?? '' })
    }
  }, [departments])

  const sortedDepartments = useMemo(
    () => [...departments].sort((a, b) => a.name.localeCompare(b.name)),
    [departments],
  )

  const totalActiveEmployees = useMemo(
    () =>
      departments.reduce((acc, department) => {
        const activeEmployees = department.employees.filter((employee) =>
          ['Probation', 'Permanent'].includes(employee.employee_status),
        ).length
        return acc + activeEmployees
      }, 0),
    [departments],
  )

  const resetForm = () => {
    setSelectedDepartment(null)
    setFormState({ name: '', description: '' })
  }

  const handleCreate = async () => {
    if (!createDepartmentAccess) return
    const payload = {
      name: formState.name.trim(),
      description: formState.description.trim(),
    }
    if (!payload.name || !payload.description) return
    setPendingAction('create')
    try {
      await createDepartment('departments', payload)
      await fetchAllDepartments('departments')
      resetForm()
    } finally {
      setPendingAction(null)
    }
  }

  const handleUpdate = async () => {
    if (!updateDepartmentAccess || !selectedDepartment) return
    const payload = {
      name: formState.name.trim(),
      description: formState.description.trim(),
    }
    if (!payload.name || !payload.description) return
    setPendingAction('update')
    try {
      await handleUpdateDepartment(`departments/${selectedDepartment.id}`, payload)
      await fetchAllDepartments('departments')
    } finally {
      setPendingAction(null)
    }
  }

  const handleDelete = async () => {
    if (!deleteDepartmentAccess || !selectedDepartment) return
    const confirmed = window.confirm(
      `Delete department “${selectedDepartment.name}”? This action cannot be undone.`,
    )
    if (!confirmed) return
    setIsDeleting(true)
    try {
      await handleDeleteDepartment(`departments/${selectedDepartment.id}`)
      await fetchAllDepartments('departments')
      resetForm()
    } finally {
      setIsDeleting(false)
    }
  }

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleTextareaChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = event.target
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const isCreateDisabled =
    !formState.name.trim() || !formState.description.trim() || pendingAction !== null
  const isUpdateDisabled =
    !formState.name.trim() ||
    !formState.description.trim() ||
    !selectedDepartment ||
    pendingAction !== null
  const isDeleteDisabled = !selectedDepartment || isDeleting

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Organization</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Department Directory</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>Oversee every department from a single view — update naming, maintain descriptions, and keep your org structure consistent.</p>
            </div>
            <div className='grid w-full gap-4 sm:grid-cols-2 lg:w-auto'>
              <div className='flex min-w-[180px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Active Departments</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{sortedDepartments.length.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[180px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Active Members</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{totalActiveEmployees.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        <div className='grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]'>
          <section className='flex flex-col rounded-3xl border border-slate-200/60 bg-white/90 shadow-lg shadow-slate-900/10 backdrop-blur-sm'>
            <header className='flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/60 px-6 py-5'>
              <div>
                <h2 className='text-base font-semibold text-slate-900'>Current departments</h2>
                <p className='text-sm text-slate-500'>Select a department to edit its details or archive it.</p>
              </div>
              <span className='rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600'>
                {sortedDepartments.length} total
              </span>
            </header>

            <div className='max-h-[540px] overflow-y-auto px-2 py-4 sm:px-3'>
              {viewDepartmentAccess ? (
                sortedDepartments.length > 0 ? (
                  <ul className='space-y-2'>
                    {sortedDepartments.map((department) => {
                      const isActive = selectedDepartment?.id === department.id
                      const activeEmployees = department.employees.filter((employee) =>
                        ['Probation', 'Permanent'].includes(employee.employee_status),
                      ).length
                      const departmentMembersLink = `/departments/users?dept=${encodeURIComponent(department.name)}`
                      return (
                        <li key={department.id}>
                          <button
                            type='button'
                            onClick={() => setSelectedDepartment(department)}
                            className={`group flex w-full items-start justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition-all duration-150 ${
                              isActive ? 'border-slate-900 bg-slate-900/5 shadow-sm shadow-slate-900/10' : 'border-transparent bg-white/80 hover:border-slate-200 hover:bg-white'
                            }`}
                          >
                            <div className='space-y-1'>
                              <p className='text-sm font-semibold text-slate-900'>{department.name}</p>
                              <p className='text-xs text-slate-500'>{department.description || '—'}</p>
                            </div>
                            <div className='flex flex-col items-end justify-between gap-2 text-right'>
                              <Link
                                to={departmentMembersLink}
                                className='rounded-full bg-slate-900/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600 transition hover:bg-slate-900 hover:text-white'
                                onClick={(event) => event.stopPropagation()}
                              >
                                {activeEmployees} active
                              </Link>
                              {isActive && <span className='text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-500'>Selected</span>}
                            </div>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <div className='mx-3 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200/80 bg-white/70 px-6 py-16 text-center'>
                    <h3 className='text-sm font-semibold text-slate-700'>No departments yet</h3>
                    <p className='mt-2 max-w-sm text-sm text-slate-500'>Use the form on the right to add your first department.</p>
                  </div>
                )
              ) : (
                <div className='mx-3 rounded-2xl border border-dashed border-slate-200/80 bg-white px-6 py-8 text-center text-sm text-slate-500'>
                  You do not have permission to view departments.
                </div>
              )}
            </div>
          </section>

          <div className='flex flex-col gap-6'>
            {(createDepartmentAccess || updateDepartmentAccess) && (
              <section className='rounded-3xl border border-slate-200/60 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
                <div className='flex flex-wrap items-start justify-between gap-3'>
                  <div className='space-y-1'>
                    <h2 className='text-lg font-semibold text-slate-900'>
                      {selectedDepartment ? 'Update department' : 'Create department'}
                    </h2>
                    <p className='text-sm text-slate-500'>
                      {selectedDepartment ? 'Adjust the department name or description and save.' : 'Add a new department with a clear description for your teams.'}
                    </p>
                  </div>
                  {selectedDepartment && (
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

                <form className='mt-6 space-y-4' onSubmit={(event) => event.preventDefault()}>
                  <Input
                    id='department-name'
                    name='name'
                    label='Department name'
                    placeholder='e.g. Product Engineering'
                    value={formState.name}
                    onChange={handleInputChange}
                    required
                  />

                  <div className='flex flex-col gap-1.5'>
                    <label htmlFor='department-description' className='ml-1 text-sm font-semibold text-slate-700'>
                      Description
                    </label>
                    <textarea
                      id='department-description'
                      name='description'
                      rows={4}
                      className='w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200'
                      placeholder='Describe this department’s mandate or focus area'
                    value={formState.description}
                    onChange={handleTextareaChange}
                      required
                    />
                  </div>

                  <div className='flex flex-wrap gap-3'>
                    {createDepartmentAccess && (
                      <Button
                        size='sm'
                        color='secondary'
                        className='flex-1 min-w-[140px] rounded-full shadow-sm shadow-secondary/30'
                        onClick={handleCreate}
                        disabled={isCreateDisabled}
                        isLoading={pendingAction === 'create'}
                      >
                        Add department
                      </Button>
                    )}
                    {updateDepartmentAccess && (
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

            {deleteDepartmentAccess && (
              <section className='rounded-3xl border border-slate-200/60 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
                <h2 className='text-lg font-semibold text-slate-900'>Delete department</h2>
                <p className='mt-1 text-sm text-slate-500'>Select a department from the list and confirm to archive it.</p>
                <Button
                  size='sm'
                  color='danger'
                  className='mt-6 w-full rounded-full shadow-sm shadow-red-500/20'
                  onClick={handleDelete}
                  disabled={isDeleteDisabled}
                  isLoading={isDeleting}
                >
                  Remove selected department
                </Button>
                <p className='mt-3 text-xs text-slate-400'>Deleting a department will not remove associated employees.</p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
