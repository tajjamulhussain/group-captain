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
      <Button shadow='sm' size='sm' onClick={handleOnClick} icon={icon} disabled={disabled}>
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
