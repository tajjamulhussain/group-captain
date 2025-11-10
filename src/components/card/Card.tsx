interface cardPropsType {
  heading: string
  No: string | number | null | any
  active?: boolean
  activeEmployees?: number
  InActiveEmployees?: number
  header1?: string
  header2?: string
}
export const Card = ({ heading, No, active, header1, header2, activeEmployees, InActiveEmployees }: cardPropsType) => {
  const hasBreakdown =
    active &&
    ((header1 && (activeEmployees || activeEmployees === 0)) || (header2 && (InActiveEmployees || InActiveEmployees === 0)))

  return (
    <div className='group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg'>
      <div className='absolute -right-10 -top-10 h-32 w-32 rounded-full bg-slate-900/5 transition-all duration-300 group-hover:scale-110' />
      <div className='relative z-10 flex flex-col gap-4'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>{heading}</p>
          <p className='mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl'>{No ?? '—'}</p>
        </div>

        {hasBreakdown && (
          <div className='grid gap-3 sm:grid-cols-2'>
            {header1 && (activeEmployees || activeEmployees === 0) && (
              <div className='rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 text-sm font-medium text-slate-600'>
                <p className='text-xs font-semibold uppercase tracking-[0.25em] text-slate-400'>{header1}</p>
                <p className='mt-1 text-lg font-semibold text-slate-900'>{activeEmployees}</p>
              </div>
            )}
            {header2 && (InActiveEmployees || InActiveEmployees === 0) && (
              <div className='rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 text-sm font-medium text-slate-600'>
                <p className='text-xs font-semibold uppercase tracking-[0.25em] text-slate-400'>{header2}</p>
                <p className='mt-1 text-lg font-semibold text-slate-900'>{InActiveEmployees}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
