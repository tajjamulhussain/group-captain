import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { useLocation } from 'react-router-dom'

const OverallPerformance = ({ score }: { score: number }) => {
  const location = useLocation()
  const searchParams = new URLSearchParams(location.search)
  const id = searchParams.get('id')

  const isDashboardView = id === null
  const size = isDashboardView ? 120 : 160

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981' // green
    if (score >= 60) return '#f59e0b' // amber
    return '#ef4444' // red
  }

  return (
    <div className='flex w-full flex-col items-center justify-center'>
      {isDashboardView && <h2 className='mb-4 text-lg font-semibold text-white'>Performance</h2>}

      <div
        style={{ width: size, height: size }}
        className={`relative ${
          isDashboardView ? '[&_.CircularProgressbar-text]:!fill-black' : '[&_.CircularProgressbar-text]:!fill-white'
        } [&_.CircularProgressbar-text]:!font-semibold [&_.CircularProgressbar-text]:!tracking-tight`}
      >
        <div className='absolute inset-0 rounded-full border border-slate-200/80' />
        <div className='absolute inset-[12px] rounded-full border border-slate-200/80' />
        <CircularProgressbar
          value={score}
          text={`${score}%`}
          styles={buildStyles({
            pathColor: getScoreColor(score),
            trailColor: 'rgba(255, 255, 255, 0.1)',
            textColor: isDashboardView ? '#0f172a' : '#ffffff',
            textSize: isDashboardView ? '18px' : '24px',
          })}
        />
      </div>
    </div>
  )
}

export default OverallPerformance
