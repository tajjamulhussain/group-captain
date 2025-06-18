import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { useLocation } from 'react-router-dom'

const OverallPerformance = ({ score }: { score: number }) => {
  const location = useLocation()

  const searchParams = new URLSearchParams(location.search)
  const id = searchParams.get('id')
  console.log('id', id)

  const size = id === null ? 100 : 150
  return (
    <div className='col-span-12 px-5 py-3'>
      {id === null && <h2 className='text-md font-primary font-bold'> Performance</h2>}

      <div className='flex items-center justify-center'>
        <div style={{ width: size, height: size }}>
          <CircularProgressbar
            value={score}
            text={`${score}%`}
            styles={buildStyles({
              textColor: '#333',
              pathColor: '#4caf50',
              trailColor: '#e0e0e0',
            })}
          />
        </div>
      </div>
    </div>
  )
}

export default OverallPerformance
