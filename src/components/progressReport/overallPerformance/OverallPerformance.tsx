import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { useLocation } from 'react-router-dom'

const OverallPerformance = ({ score }: { score: number }) => {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const id = searchParams.get('id')

  const size = id === null ? 120 : 160

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981' // green
    if (score >= 60) return '#f59e0b' // amber
    return '#ef4444' // red
  }

  return (
    <div className='flex w-full flex-col items-center justify-center'>
      {id === null && <h2 className='mb-4 text-lg font-semibold text-white'>Performance</h2>}

      <div style={{ width: size, height: size }} className='[&_.CircularProgressbar-text]:!fill-white [&_.CircularProgressbar-text]:!font-semibold'>
        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            pathColor: getScoreColor(score),
            trailColor: 'rgba(255, 255, 255, 0.1)',
            textColor: '#ffffff',
            textSize: id === null ? '18px' : '24px',
            fontWeight: '700',
            dominantBaseline: 'middle',
            textAnchor: 'middle',
          })}
        />
      </div>
    </div>
  )
}

export default OverallPerformance
