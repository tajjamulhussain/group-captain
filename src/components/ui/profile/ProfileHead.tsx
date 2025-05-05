import { Dispatch, SetStateAction } from 'react'
import { Button } from '@src/components/ui/button'
import { Icon } from '@src/components/ui/icon'

interface ProfileHeadProps {
  name: string
  open: boolean
  image?: string
  setOpen: Dispatch<SetStateAction<boolean>>
}

export const ProfileHead: React.FC<ProfileHeadProps> = ({ open, setOpen, image, name }) => {
  return (
    <Button
      size='xs'
      rounded='full'
      variant='outline'
      iconPlacement='end'
      id='profileDropdown'
      aria-haspopup='menu'
      aria-expanded='false'
      aria-label='Dropdown'
      onClick={() => setOpen(!open)}
      className='border-divider py-1 pe-3 ps-1 shadow-small hover:border-content2 hover:bg-content2 hover:text-foreground hover:before:bg-content2 active:border-content2 active:bg-content2 active:before:bg-content2'
    >
      {image ?
        <img alt={name} className='h-7 w-7 rounded-full object-cover' src={image} />
      : <span className='flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-content4 p-1'>
          <Icon name='user-round' size={18} />
        </span>
      }
      <span className='max-w-16 truncate capitalize'>{name}</span>
      <span className={`transition-transform ${open ? '-rotate-180' : 'rotate-0'}`}>
        <Icon name='chevron-down' size={16} />
      </span>
    </Button>
  )
}
