import { ChevronDown } from 'lucide-react'
import { StaffChart } from '@src/components/homepage/staffTurnover/staffChart/StaffChart'

export const StaffTurnover = () => {
  return (
    <section className='space-y-4 rounded-3xl border border-slate-200/70 bg-white/85 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:p-8'>
      <div className='flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Retention Insights</p>
          <h3 className='mt-1 text-2xl font-semibold text-slate-900'>Staff Turnover</h3>
        </div>
        <button className='inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500 shadow-sm hover:border-slate-300'>
          <span>Mar-Nov · 2025</span>
          <ChevronDown size={14} className='text-slate-400' />
        </button>
      </div>
      <StaffChart />
    </section>
  )
}
