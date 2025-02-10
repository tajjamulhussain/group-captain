// import { ReactNode } from 'react'

// // interface permission {
// //   id: number
// //   name: string
// // }
// // interface roleType {
// //   id: number
// //   name: string
// //   permissions: permission[]
// // }
// export interface roleDataType {
//   id: number
//   name: string
//   status: string
//   permissions: {
//     id: number
//     menu_id: number
//     name: string
//     type: string
//     status: string
//   }[]
// }
// export interface teamLeadType {
//   id?: number
//   first_name: string
//   last_name: string
//   team_lead_id?: number
//   email: string
//   roles: {
//     id: number
//     name: string
//     status: string
//   }[]
// }
// export interface departmentType {
//   id: number
//   name: string
//   description: string
// }
// export interface teamLeadMembersType {
//   id: number
//   first_name: string
//   last_name: string
//   email: string
// }
// export interface roleTeamLeadContextType {
//   teamLeads: teamLeadType[]
//   roles: roleDataType[]
//   department: departmentType[] | any
//   teamLeadMembers: teamLeadMembersType[]
//   createTeamLeadApi: (endpoint: string, data: any) => void
//   fetchRecord: (endpoint: string) => void
//   handleUpdateRecord: (endpoint: string, data?: any) => void
//   fetchAllResults: (endpoint: string) => void
//   handleDeleteRecord: (id: any) => void
// }

// export interface roleTeamLeadProviderProps {
//   children: ReactNode
// }
