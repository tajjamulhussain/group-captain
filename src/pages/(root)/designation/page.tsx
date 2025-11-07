import { useEffect, useMemo, useState } from 'react'
import { useDesignation } from '@src/hooks/useDesignation'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { hasPermission } from '@src/utils/validations/hasPermission'
import type { designationType } from '@src/contexts/designantionContext/designationContextType'

export const meta = {
  roles: ['admin'],
}

const Designation = ({ permissions }: PageProps) => {
  const {
    designations,
    fetchAllDesignation,
    createDesignation,
    handleUpdateDesignation,
    handleDeleteDesignation,
  } = useDesignation()
  const [selectedDesignation, setSelectedDesignation] = useState<designationType | null>(null)
  const [designationName, setDesignationName] = useState('')
  const [pendingAction, setPendingAction] = useState<'create' | 'update' | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    fetchAllDesignation('designations')
  }, [])

  const createDesignationAccess = hasPermission(permissions, 'create:permission')
  const viewDesignationAccess = hasPermission(permissions, 'view:permission')
  const updateDesignationAccess = hasPermission(permissions, ' update:permission')
  const deleteDesignationAccess = hasPermission(permissions, 'delete:permission')

  useEffect(() => {
    if (!selectedDesignation) {
      setDesignationName('')
      return
    }
    setDesignationName(selectedDesignation.name)
  }, [selectedDesignation])

  useEffect(() => {
    if (!selectedDesignation) return

    const refreshed = designations.find((item) => item.id === selectedDesignation.id)
    if (!refreshed) {
      setSelectedDesignation(null)
      setDesignationName('')
      return
    }
    if (refreshed.name !== selectedDesignation.name) {
      setSelectedDesignation(refreshed)
      setDesignationName(refreshed.name)
    }
  }, [designations])

  const sortedDesignations = useMemo(
    () => [...designations].sort((a, b) => a.name.localeCompare(b.name)),
    [designations],
  )

  const resetForm = () => {
    setSelectedDesignation(null)
    setDesignationName('')
  }

  const handleCreate = async () => {
    if (!createDesignationAccess) return
    const trimmedName = designationName.trim()
    if (!trimmedName) return
    setPendingAction('create')
    try {
      await createDesignation('designations', { name: trimmedName })
      await fetchAllDesignation('designations')
      resetForm()
    } finally {
      setPendingAction(null)
    }
  }

  const handleUpdate = async () => {
    if (!updateDesignationAccess || !selectedDesignation) return
    const trimmedName = designationName.trim()
    if (!trimmedName) return
    setPendingAction('update')
    try {
      await handleUpdateDesignation(`designations/${selectedDesignation.id}`, { name: trimmedName })
      await fetchAllDesignation('designations')
    } finally {
      setPendingAction(null)
    }
  }

  const handleDelete = async () => {
    if (!deleteDesignationAccess || !selectedDesignation) return
    const confirmed = window.confirm(
      `Delete designation “${selectedDesignation.name}”? This action cannot be undone.`,
    )
    if (!confirmed) return
    setIsDeleting(true)
    try {
      await handleDeleteDesignation(`designations/${selectedDesignation.id}`)
      await fetchAllDesignation('designations')
      resetForm()
    } finally {
      setIsDeleting(false)
    }
  }

  const isCreateDisabled = !designationName.trim() || pendingAction !== null
  const isUpdateDisabled =
    !designationName.trim() || !selectedDesignation || pendingAction !== null
  const isDeleteDisabled = !selectedDesignation || isDeleting

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-6xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-4 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>People Operations</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Designation Directory</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>Manage corporate designations in one place — add new roles, fine-tune titles, and retire outdated ones without leaving this page.</p>
            </div>
            <div className='flex h-full min-w-[220px] items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
              <div>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Active Designations</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{sortedDesignations.length.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        <div className='grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]'>
          <section className='flex flex-col rounded-3xl border border-slate-200/60 bg-white/90 shadow-lg shadow-slate-900/10 backdrop-blur-sm'>
            <header className='flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/60 px-6 py-5'>
              <div>
                <h2 className='text-base font-semibold text-slate-900'>Current designations</h2>
                <p className='text-sm text-slate-500'>Select a designation to edit or remove it.</p>
              </div>
              <span className='rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600'>
                {sortedDesignations.length} total
              </span>
            </header>

            <div className='max-h-[540px] overflow-y-auto px-2 py-4 sm:px-3'>
              {viewDesignationAccess ? (
                sortedDesignations.length > 0 ? (
                  <ul className='space-y-2'>
                    {sortedDesignations.map((designation) => {
                      const isActive = selectedDesignation?.id === designation.id
                      return (
                        <li key={designation.id}>
                          <button
                            type='button'
                            onClick={() => setSelectedDesignation(designation)}
                            className={`group flex w-full items-center justify-between rounded-2xl border px-5 py-3 text-left transition-all duration-150 ${
                              isActive ? 'border-slate-900 bg-slate-900/5 shadow-sm shadow-slate-900/10' : 'border-transparent bg-white/80 hover:border-slate-200 hover:bg-white'
                            }`}
                          >
                            <span className='text-sm font-medium text-slate-800'>{designation.name}</span>
                            {isActive && <span className='rounded-full bg-slate-900/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600'>Selected</span>}
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                ) : (
                  <div className='mx-3 flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200/80 bg-white/70 px-6 py-16 text-center'>
                    <h3 className='text-sm font-semibold text-slate-700'>No designations yet</h3>
                    <p className='mt-2 max-w-sm text-sm text-slate-500'>Use the form on the right to add the first designation for your teams.</p>
                  </div>
                )
              ) : (
                <div className='mx-3 rounded-2xl border border-dashed border-slate-200/80 bg-white px-6 py-8 text-center text-sm text-slate-500'>
                  You do not have permission to view designations.
                </div>
              )}
            </div>
          </section>

          <div className='flex flex-col gap-6'>
            {(createDesignationAccess || updateDesignationAccess) && (
              <section className='rounded-3xl border border-slate-200/60 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
                <div className='flex flex-wrap items-start justify-between gap-3'>
                  <div className='space-y-1'>
                    <h2 className='text-lg font-semibold text-slate-900'>
                      {selectedDesignation ? 'Update designation' : 'Create designation'}
                    </h2>
                    <p className='text-sm text-slate-500'>
                      {selectedDesignation ? 'Modify the selected designation title and save your changes.' : 'Add a new designation to keep your talent taxonomy current.'}
                    </p>
                  </div>
                  {selectedDesignation && (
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
                    id='designation-name'
                    name='designation-name'
                    label='Designation name'
                    placeholder='e.g. Senior Software Engineer'
                    value={designationName}
                    onChange={(event) => setDesignationName(event.target.value)}
                    required
                  />

                  <div className='flex flex-wrap gap-3'>
                    {createDesignationAccess && (
                      <Button
                        size='sm'
                        color='secondary'
                        className='flex-1 min-w-[140px] rounded-full shadow-sm shadow-secondary/30'
                        onClick={handleCreate}
                        disabled={isCreateDisabled}
                        isLoading={pendingAction === 'create'}
                      >
                        Add designation
                      </Button>
                    )}
                    {updateDesignationAccess && (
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

            {deleteDesignationAccess && (
              <section className='rounded-3xl border border-slate-200/60 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
                <h2 className='text-lg font-semibold text-slate-900'>Delete designation</h2>
                <p className='mt-1 text-sm text-slate-500'>Select a designation from the list and confirm to archive it.</p>
                <Button
                  size='sm'
                  color='danger'
                  className='mt-6 w-full rounded-full shadow-sm shadow-red-500/20'
                  onClick={handleDelete}
                  disabled={isDeleteDisabled}
                  isLoading={isDeleting}
                >
                  Remove selected designation
                </Button>
                <p className='mt-3 text-xs text-slate-400'>Deleting a designation does not impact historical employment records.</p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Designation
