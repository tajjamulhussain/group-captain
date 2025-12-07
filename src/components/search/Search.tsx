import { Button } from '@src/components/ui/button/Button'
import { Input } from '@src/components/ui/input/Input'

interface searchType {
  handleSearch: (e: any) => void
  searchParams: {
    text: string
  }
  setSearchParams: React.Dispatch<
    React.SetStateAction<{
      text: string
    }>
  >
}
export const Search = ({ searchParams, setSearchParams, handleSearch }: searchType) => {
  const handleInputChange = (value: string) => {
    setSearchParams((prev) => ({
      ...prev,
      text: value,
    }))
  }

  return (
    <form className='w-full' onSubmit={(e) => handleSearch(e)}>
      <div className='flex w-full items-center justify-center gap-2 px-2'>
        <div className='flex-1'>
          <Input
            id='searchText'
            value={searchParams.text}
            type='text'
            name='searchText'
            placeholder='Search by name, email, employee ID, or department...'
            onChange={(e) => handleInputChange(e.target.value)}
          />
        </div>
        <Button size='sm' className='mt-1.5' type='submit'>
          Search
        </Button>
      </div>
    </form>
  )
}
