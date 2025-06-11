import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

const OverallPerformance = ({ score }: { score: number }) => (
  <div className='col-span-12 space-y-4'>
    <h2 className='text-center font-primary text-lg font-bold'>Overall Performance</h2>
    <div className='flex h-full items-center justify-center'>
      <div style={{ width: 180, height: 180 }}>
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

export default OverallPerformance
