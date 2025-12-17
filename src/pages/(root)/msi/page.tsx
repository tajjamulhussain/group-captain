import { useEffect, useMemo } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useMsi } from '@src/hooks/useMsi'
import { MsiTable } from '@src/components/msi/msiTable/MsiTable'

const page = () => {
  const { user } = useAuth()
  const { allUsers, fetchAllRecord } = useCheckin()
  const { MsiRecord, fetchAllMsiRecord } = useMsi()

  const MsiTableAcess =
    user?.roles[0]?.name === 'admin' ||
    user?.roles[0]?.name === 'hr' ||
    (user?.roles[0]?.name === 'manager' && user.department?.name === 'MSI')

  // Data is fetched in MsiTable component, no need to fetch here

  const stats = useMemo(() => {
    const totalEmployees = allUsers?.filter((emp: any) =>
      ['Probation', 'Permanent'].includes(emp.employee_status)
    ).length || 0
    
    const equipmentAssigned = MsiRecord?.length || 0
    
    const employeesWithEquipment = MsiRecord?.filter((equipment: any) => {
      const employee = allUsers?.find((emp: any) => emp.employee_id === equipment.employee_id)
      return employee && ['Probation', 'Permanent'].includes(employee.employee_status)
    }).length || 0

    return {
      totalEmployees,
      equipmentAssigned,
      employeesWithEquipment,
    }
  }, [allUsers, MsiRecord])

  return (
    <div className='min-h-screen bg-slate-100'>
      {MsiTableAcess && (
        <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
          <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
            <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
              <div className='space-y-3'>
                <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Equipment Management</p>
                <h1 className='text-3xl font-semibold sm:text-4xl'>MSI Equipment Directory</h1>
                <p className='max-w-2xl text-sm text-slate-100/80'>
                  Track and manage all equipment assignments for MSI department employees. Monitor equipment distribution, 
                  serial numbers, and hardware specifications in one centralized location.
                </p>
              </div>
              <div className='grid w-full gap-4 sm:grid-cols-3 lg:w-auto'>
                <div className='flex min-w-[160px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                  <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Employees</p>
                  <p className='mt-2 text-4xl font-semibold tracking-tight'>{stats.totalEmployees.toString().padStart(2, '0')}</p>
                </div>
                <div className='flex min-w-[160px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                  <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Equipment Assigned</p>
                  <p className='mt-2 text-4xl font-semibold tracking-tight'>{stats.equipmentAssigned.toString().padStart(2, '0')}</p>
                </div>
                <div className='flex min-w-[160px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                  <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>With Equipment</p>
                  <p className='mt-2 text-4xl font-semibold tracking-tight'>{stats.employeesWithEquipment.toString().padStart(2, '0')}</p>
                </div>
              </div>
            </div>
          </section>

          <section className='rounded-3xl border border-slate-200/60 bg-white/90 shadow-lg shadow-slate-900/10 backdrop-blur-sm'>
            <header className='flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/60 px-6 py-5'>
              <div>
                <h2 className='text-base font-semibold text-slate-900'>Employee Equipment List</h2>
                <p className='text-sm text-slate-500'>View and manage equipment assignments for all MSI department employees.</p>
              </div>
              <span className='rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600'>
                {stats.totalEmployees} employees
              </span>
            </header>

            <div className='p-6'>
              <MsiTable />
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

export default page
