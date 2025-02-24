// import { useAuth } from '@src/hooks'
import { Button } from '@src/components/ui/button'

interface checkComponentPropsType {
  disabled: any
  labelText: string
  time: any
  textBeforeTime: string
  handleOnClick: () => void
  timeDisplay: any
}

export const CheckComponent = ({
  disabled,
  labelText,
  time,
  textBeforeTime,
  timeDisplay,
  handleOnClick,
}: checkComponentPropsType) => {
  //   const { user } = useAuth()

  return (
    <div className='flex w-full flex-col space-y-4'>
      <Button shadow='sm' size='sm' onClick={handleOnClick} icon='log-in' disabled={disabled}>
        {labelText}
      </Button>

      <div className={``}>
        {timeDisplay && (
          <div className={`rounded-3xl border bg-[#90EE90] py-2 text-center font-primary font-semibold dark-theme:bg-black`}>
            {textBeforeTime} <span className='font-bold'> {time} </span>
          </div>
        )}
      </div>
    </div>
  )
}
