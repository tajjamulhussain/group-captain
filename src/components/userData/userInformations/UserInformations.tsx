import { useMemo, useState } from 'react'
import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { usePerformance } from '@src/hooks/usePerformance'
import { useUserData } from '@src/hooks/useUserData'
import OverallPerformance from '@src/components/progressReport/overallPerformance/OverallPerformance'
import { EmpFeature } from '@src/components/userData/empFeature/EmpFeature'
import { Heading } from '@src/components/userData/heading/Heading'
import { Leaves } from '@src/components/userData/leaves/Leaves'
import { PaginationButtons } from '@src/components/userData/paginationButtons/PaginationButtons'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'
import { WorkFromHomeHistory } from '@src/components/workFromHomeApproval/workFromHomeTable/WorkFromHomeHistory'
import { cn } from '@src/utils/styles'

interface UserInformationProps {
  startIndex?: number
  endIndex?: number
  width?: string
}

interface UserDetail {
  id: string | number
  name: string
  value: any
  type?: string
}

interface UserInfo {
  heading: string
  userDetails: UserDetail[]
}

export const UserInformations = ({ endIndex, startIndex, width }: UserInformationProps) => {
  const userInformation = useUserData()
  const { singlEmpFeature } = useEmpFeature()
  const { PerformanceRecord } = usePerformance()
  const [page, setPage] = useState<number>(1)
  const [hiddenSections, setHiddenSections] = useState<Set<string>>(new Set())

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const slicedArray = useMemo(() => userInformation.slice(startIndex, endIndex), [endIndex, startIndex, userInformation])

  const handleArrowClick = (key?: string) => {
    if (!key) return

    setHiddenSections((prevHiddenSections) => {
      const newHiddenSections = new Set(prevHiddenSections)
      if (newHiddenSections.has(key)) {
        newHiddenSections.delete(key)
      } else {
        newHiddenSections.add(key)
      }
      return newHiddenSections
    })
  }

  const formatDetailValue = (details: UserDetail) => {
    if (details.type === 'boolean') {
      return details.value ? 'Allotted' : 'Not Allotted'
    }

    if (details.type === 'Enable Check') {
      return details.value ? 'Enabled' : 'Disabled'
    }

    return details.value ?? '—'
  }

  const renderUserDetails = (details: UserDetail) => {
    const shouldDisplay =
      details.value !== undefined &&
      details.value !== null &&
      details.value !== '' ||
      ['Team Name', 'Team Lead', 'Manager'].includes(details.name)

    if (!shouldDisplay) {
      return null
    }

    return (
      <li key={details.id} className='w-full'>
        <div className='group rounded-2xl border border-slate-200/70 bg-white/80 p-4 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md'>
          <p className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>{details.name}</p>
          <p className={cn('mt-2 text-lg font-semibold text-slate-900', ['Team Name', 'Team Lead', 'Manager'].includes(details.name) && 'capitalize')}>
            {formatDetailValue(details)}
          </p>
        </div>
      </li>
    )
  }

  const renderContent = (info: UserInfo) => {
    if (info.heading === 'Employment Performance') {
      return {
        isList: false,
        node: (
          <div className='rounded-3xl border border-slate-200/60 bg-slate-900 px-4 py-6 shadow-inner sm:px-6'>
            <OverallPerformance score={(PerformanceRecord?.finalScore as number) || 0} />
          </div>
        ),
      }
    }

    if (info.heading === 'Check in Check out History') {
      return {
        isList: true,
        gridClassName: 'mt-6 grid grid-cols-1 gap-4',
        node: (
          <li className='w-full'>
            <div className='rounded-2xl border border-slate-200/70 bg-white/90 p-2 shadow-sm backdrop-blur'>
              <UserTable header={false} />
            </div>
          </li>
        ),
      }
    }

    if (info.heading === 'Leaves History') {
      return {
        isList: true,
        gridClassName: 'mt-6 grid grid-cols-1 gap-4',
        node: (
          <li className='w-full'>
            <div className='rounded-2xl border border-slate-200/70 bg-white/90 p-4 shadow-sm backdrop-blur'>
              <Leaves page={page} id={id} />
              <div className='mt-4 border-t border-slate-100 pt-4'>
                <PaginationButtons page={page} setPage={setPage} />
              </div>
            </div>
          </li>
        ),
      }
    }

    if (info.heading === 'Work From Home History') {
      return {
        isList: true,
        gridClassName: 'mt-6 grid grid-cols-1 gap-4',
        node: (
          <li className='w-full'>
            <div className='rounded-2xl border border-slate-200/70 bg-white/90 p-4 shadow-sm backdrop-blur'>
              <WorkFromHomeHistory />
            </div>
          </li>
        ),
      }
    }

    if (singlEmpFeature && info.heading.includes('Employment History')) {
      return {
        isList: true,
        gridClassName: 'mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2',
        node: (
          <>
            {info.userDetails.map((detail) => renderUserDetails(detail))}
            <li className='w-full sm:col-span-2'>
              <div className='rounded-2xl border border-slate-200/70 bg-white/90 p-4 shadow-sm backdrop-blur'>
                <EmpFeature />
              </div>
            </li>
          </>
        ),
      }
    }

    return {
      isList: true,
      gridClassName: 'mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2',
      node: info.userDetails.map((detail) => renderUserDetails(detail)),
    }
  }

  return (
    <div className={cn('space-y-6', width)}>
      {slicedArray.map((info) => {
        const content = renderContent(info)
        const gridClassName = content.gridClassName || 'mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'

        return (
          <section
            key={info.heading}
            className='rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:border-slate-300 hover:shadow-lg'
          >
            <Heading heading={info.heading} itemKey={info.heading} handleArrowClick={handleArrowClick} />

            {!hiddenSections.has(info.heading) &&
              (content.isList ? <ul className={gridClassName}>{content.node}</ul> : <div className='mt-6'>{content.node}</div>)}
          </section>
        )
      })}
    </div>
  )
}
