import { searchData } from '@src/components/search/data'
import { Button } from '@src/components/ui/button/Button'
import { Input } from '@src/components/ui/input/Input'
import { Select } from '@src/components/ui/select/Select'

interface searchType {
  handleSearch: () => void
  searchParams: {
    category: string
    text: string
  }
  setSearchParams: React.Dispatch<
    React.SetStateAction<{
      category: string
      text: string
    }>
  >
}
export const Search = ({ searchParams, setSearchParams, handleSearch }: searchType) => {
  const handleInputChange = (field: string, value: string) => {
    setSearchParams((prev) => ({
      ...prev,
      [field]: value,
    }))
  }
  console.log('searchParams', searchParams)
  return (
    <div className='w-full'>
      <div className='flex w-full items-center justify-center gap-2 px-2'>
        <div>
          <Input
            id='searchText'
            value={searchParams.text}
            type='text'
            name='searchText'
            placeholder={
              searchParams.category === 'firstName' ? 'First Name'
              : searchParams.category === 'lastName' ?
                'Last Name'
              : searchParams.category === 'employeeId' ?
                'Employee ID'
              : searchParams.category === 'email' ?
                'Email'
              : searchParams.category === 'searchTerm' ?
                'Name, ID & Email'
              : ''
            }
            onChange={(e) => handleInputChange('text', e.target.value)}
          />
        </div>
        <div>
          <Select
            handleChange={(e) => handleInputChange('category', e.target.value)}
            options={searchData}
            value={searchParams.category}
            name='categorySearch'
          />
        </div>
        <Button size='sm' className='mt-1.5' onClick={handleSearch}>
          Search
        </Button>
      </div>
    </div>
  )
}
