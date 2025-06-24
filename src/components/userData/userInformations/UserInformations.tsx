import { useState } from 'react'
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

interface UserInformationProps {
  startIndex?: number
  endIndex?: number
  width?: string
}

export const UserInformations = ({ endIndex, startIndex, width }: UserInformationProps) => {
  const userInformation = useUserData()
  const { singlEmpFeature } = useEmpFeature()
  const { PerformanceRecord } = usePerformance()
  const [page, setPage] = useState<number>(1)
  const [hiddenSections, setHiddenSections] = useState<Set<string>>(new Set())

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const slicedArray = userInformation.slice(startIndex, endIndex)

  const handleArrowClick = (key?: string) => {
    if (!key) return

    setHiddenSections((prevHiddenSections) => {
      const newHiddenSections = new Set(prevHiddenSections)
      if (newHiddenSections.has(key)) {
        newHiddenSections.delete(key) // Unhide section
      } else {
        newHiddenSections.add(key) // Hide section
      }
      return newHiddenSections
    })
  }
  console.log('singlEmpFeature', singlEmpFeature)
  return (
    <div className='flex flex-wrap justify-between'>
      {slicedArray.map((info) => (
        <div className={`${width} py-3`} key={info.heading}>
          <Heading heading={info.heading} itemKey={info.heading} handleArrowClick={handleArrowClick} />

          {!hiddenSections.has(info.heading) && (
            <ul className='mt-4 grid w-full grid-cols-12 gap-3'>
              {(
                info.heading !== 'Employment Performance' &&
                info.heading !== 'Check in Check out History' &&
                info.heading !== 'Leaves History' &&
                info.heading !== 'Work From Home History'
              ) ?
                info.userDetails.map((details) => (
                  <>
                    <li
                      className={`col-span-6 ${
                        details.name === 'Team Name' || details.name === 'Team Lead' || details.name === 'Manager' ?
                          'capitalize'
                        : ''
                      } ${
                        (
                          details.value ||
                          details.value === 0 ||
                          details.name === 'Team Name' ||
                          details.name === 'Team Lead' ||
                          details.name === 'Manager'
                        ) ?
                          ''
                        : 'hidden'
                      }`}
                      key={details.id}
                    >
                      <div>
                        <strong className='text-lg'> {details.name}</strong>
                        <p className='break-words'>
                          {(() => {
                            if (details.type === 'boolean') {
                              return details.value ? 'Allotted' : 'Not Allotted'
                            }
                            if (details.type === 'Enable Check') {
                              return details.value ? 'Enable' : 'Disabled'
                            }

                            return details.value
                          })()}
                        </p>
                      </div>
                    </li>
                    {singlEmpFeature && info.heading.includes('Employment History') && <EmpFeature />}
                  </>
                ))
              : info.heading === 'Employment Performance' ?
                <OverallPerformance score={(PerformanceRecord?.finalScore as number) || 0} />
              : info.heading === 'Check in Check out History' ?
                <div className='col-span-12'>
                  <UserTable header={false} />
                </div>
              : info.heading === 'Leaves History' ?
                <div className='col-span-12 py-3'>
                  <Leaves page={page} id={id} />
                  <PaginationButtons page={page} setPage={setPage} />
                </div>
              : info.heading === 'Work From Home History' ?
                <div className='col-span-12 py-3'>
                  <WorkFromHomeHistory />
                </div>
              : ''}
            </ul>
          )}
        </div>
      ))}
    </div>
  )
}
