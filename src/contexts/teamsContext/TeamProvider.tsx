import { useState } from 'react'
import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { teamMembersType, teamProviderProps, teamType } from '@src/contexts/teamsContext/teamContextType'
import { TeamContext } from './TeamContext'

export const TeamProvider = ({ children }: teamProviderProps) => {
  const [team, setTeamLeads] = useState<teamType[]>([])
  const [teamMembers, setTeamLeadMembers] = useState<teamMembersType[]>([])

  const fetchAllTeam = async (endpoint: string) => {
    try {
      const res: any = await getRecordsApi(endpoint)

      if (res.data) {
        setTeamLeads(res.data)
      } else if (res.Result) {
        setTeamLeadMembers(res.Result)
      }
    } catch (error) {
      toast.success((error as Error)?.message)
    }
  }

  const fetchTeam = async (endpoint: string) => {
    await getRecordsApi(endpoint).then((res: any) => {
      console.log('res >>>>> depratmen', res)
    })
  }

  const createTeamApi = async (endpoint: string, data?: any) => {
    console.log(data)
    try {
      await createRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 200) {
          toast.success(res.message)
        }
      })
    } catch (error: any) {
      if (error) {
        toast.warning(error.message)
      }
    }
  }

  const handleUpdateTeam = async (endpoint: string, data?: any) => {
    try {
      await updateRecordApi(endpoint, data).then((res: any) => {
        if (res.code === 200) {
          toast.success(res.message)
        } else {
          toast.warning(res.message)
        }
      })
    } catch (error) {
      toast.warning('Failed to update the record. Please try again later.')
    }
  }
  const handleDeleteTeam = async (id: any) => {
    await deleteRecordApi(`/${id}`).then((res: any) => {
      if (res.code === 200) {
        toast.success(res.message)
      }
    })
  }

  return (
    <TeamContext.Provider
      value={{
        team,
        teamMembers,
        fetchTeam,
        fetchAllTeam,
        createTeamApi,
        handleUpdateTeam,
        handleDeleteTeam,
      }}
    >
      {children}
    </TeamContext.Provider>
  )
}
