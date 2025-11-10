import { useCheckin } from '@src/hooks/useCheckin'

interface remoteOnsitePropsType {
  text1: string
  text2: string
  showCount?: boolean
}
export const RemoteOnsite = ({ text1, text2, showCount = false }: remoteOnsitePropsType) => {
  const { allUsers } = useCheckin()
  const relevantUsers = allUsers.filter((user) => user.employee_status === 'Permanent' || user.employee_status === 'Probation')

  const Enabled = relevantUsers.filter((user: any) => user.disable_ip_restriction)

  const Disabled = relevantUsers.filter((user: any) => !user.disable_ip_restriction)
  return (
    <div className='flex flex-wrap items-center justify-center gap-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500'>
      <div className='inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-1.5 text-slate-700 shadow-sm'>
        <span className='h-2 w-2 rounded-full bg-slate-400' />
        {text1}
        {showCount && <span className='text-slate-900'> {Enabled.length}</span>}
      </div>
      <div className='inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-4 py-1.5 text-emerald-700 shadow-sm'>
        <span className='h-2 w-2 rounded-full bg-emerald-500' />
        {text2}
        {showCount && <span className='text-emerald-800'> {Disabled.length} </span>}
      </div>
    </div>
  )
}
