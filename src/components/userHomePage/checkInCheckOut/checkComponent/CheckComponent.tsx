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
    <div className={`flex w-full flex-col space-y-4`}>
      <Button shadow='sm' size='sm' onClick={handleOnClick} disabled={disabled}>
        {icon === 'arrowLeft' && (
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='17'
            height='17'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            stroke-width='2'
          >
            <path d='M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4' />
            <path d='M10 17l5-5-5-5' />
            <path d='M15 12H3' />
          </svg>
        )}

        {icon === 'arrowRight' && (
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='17'
            height='17'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            stroke-width='2'
          >
            <path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4' />
            <path d='M16 17l-5-5 5-5' />
            <path d='M21 12H9' />
          </svg>
        )}

        {labelText}
      </Button>

      <div>
        {timeDisplay && (
          <div className={`rounded-3xl border bg-success-400 py-2 text-center font-primary font-semibold dark-theme:bg-black`}>
            {textBeforeTime} <span className='font-bold'> {time} </span>
          </div>
        )}
      </div>
    </div>
  )
}
