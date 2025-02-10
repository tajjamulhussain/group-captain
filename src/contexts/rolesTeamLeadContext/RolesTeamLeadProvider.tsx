// import { useState } from 'react'
// import { createRecordApi, deleteRecordApi, getRecordsApi, updateRecordApi } from '@src/api/endpoints'
// import { toast } from 'react-toastify'
// import { RolesTeamLeadContext } from './RolesTeamLeadContext'
// import {
//   departmentType,
//   roleDataType,
//   roleTeamLeadProviderProps,
//   teamLeadMembersType,
//   teamLeadType,
// } from './rolesTeamLeadContextType'

// export const RolesTeamLeadProvider = ({ children }: roleTeamLeadProviderProps) => {
//   const [roles, setRoles] = useState<roleDataType[]>([])
//   const [teamLeads, setTeamLeads] = useState<teamLeadType[]>([])
//   const [teamLeadMembers, setTeamLeadMembers] = useState<teamLeadMembersType[]>([])
//   const [department, setDepartment] = useState<departmentType[]>()
//   const fetchAllResults = async (endpoint: string) => {
//     try {
//       const res: any = await getRecordsApi(endpoint)

//       if (res.data && res.message === 'Records retrieved successfully!') {
//         setRoles(res.data)
//       } else if (res.data && res.message === 'Team leads fetched successfully.') {
//         setTeamLeads(res.data)
//       } else if (res.Result && res.message === 'Team Lead memmber fetched successfully!') {
//         setTeamLeadMembers(res.Result)
//       }
//     } catch (error) {
//       // toast.success(error?.message)

//       toast.success((error as Error)?.message)
//     }
//   }

//   const fetchRecord = async (endpoint: string) => {
//     await getRecordsApi(endpoint).then((res: any) => {
//       console.log('res >>>>> depratmen', res)
//       if (res.data) {
//         setDepartment(res.data)
//       }
//     })
//   }

//   const createTeamLeadApi = async (endpoint: string, data?: any) => {
//     console.log(data)
//     try {
//       await createRecordApi(endpoint, data).then((res: any) => {
//         if (res.code === 200) {
//           toast.success(res.message)
//         }
//       })
//     } catch (error: any) {
//       if (error) {
//         toast.warning(error.message)
//       }
//     }
//   }

//   const handleUpdateRecord = async (endpoint: string, data?: any) => {
//     try {
//       await updateRecordApi(endpoint, data).then((res: any) => {
//         if (res.code === 200) {
//           toast.success(res.message)
//         } else {
//           toast.warning(res.message)
//         }
//       })
//     } catch (error) {
//       toast.warning('Failed to update the record. Please try again later.')
//     }
//   }
//   const handleDeleteRecord = async (id: any) => {
//     await deleteRecordApi(`/${id}`).then((res: any) => {
//       if (res.code === 200) {
//         toast.success(res.message)
//       }
//     })
//   }

//   return (
//     <RolesTeamLeadContext.Provider
//       value={{
//         teamLeads,
//         roles,
//         department,
//         teamLeadMembers,
//         fetchRecord,
//         fetchAllResults,
//         createTeamLeadApi,
//         handleUpdateRecord,
//         handleDeleteRecord,
//       }}
//     >
//       {children}
//     </RolesTeamLeadContext.Provider>
//   )
// }
