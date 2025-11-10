// import { useAuth } from '@src/hooks'
import { Button } from '@src/components/ui/button'

interface checkComponentPropsType {
  disabled: any
  labelText: string
  time: any
  textBeforeTime: string
  handleOnClick: () => void
  timeDisplay: any
  icon: any
}

export const CheckComponent = ({
  disabled,
  labelText,
  time,
  textBeforeTime,
  timeDisplay,
  icon,
  handleOnClick,
}: checkComponentPropsType) => {
  return (
    <div className='flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200/70 bg-white px-4 py-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md'>
      <Button
        shadow='sm'
        size='md'
        className='w-full justify-center gap-2 text-sm font-semibold'
        onClick={handleOnClick}
        disabled={disabled}
      >
        {icon === 'arrowLeft' && (
          <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
            <path d='M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4' />
            <path d='M10 17l5-5-5-5' />
            <path d='M15 12H3' />
          </svg>
        )}

        {icon === 'arrowRight' && (
          <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
            <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
            <path d='M16 17l-5-5 5-5' />
            <path d='M21 12H9' />
          </svg>
        )}
        {labelText}
      </Button>

      {timeDisplay ? (
        <div className='rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600'>
          {textBeforeTime} <span className='font-bold text-emerald-700'>{time}</span>
        </div>
      ) : (
        <div className='rounded-xl border border-dashed border-slate-200 px-3 py-2 text-xs font-medium uppercase tracking-[0.25em] text-slate-400'>
          No record yet
        </div>
      )}
    </div>
  )
}
