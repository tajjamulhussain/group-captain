// import React from 'react';

// export const userUserInput = () => {
//       let desigValue =
//         designations?.find((desig: any) => desig?.id === formData.designation)?.name ||
//         (userData && id !== null && userData?.designation) ||
//         ''
//       let roleValue =
//         roles?.find((role) => role?.id === formData.roleId[0])?.name ||
//         (userData && id !== null && userData?.roles[0]?.name) ||
//         ''
//       let departmentValue =
//         departments?.find((dept: any) => dept?.id === formData.department[0])?.name ||
//         (userData && id !== null && userData?.department?.name) ||
//         ''
//       const userInputsData = [
//         {
//           id: 'firstName',
//           name: 'firstName',
//           label: 'First Name',
//           value: formData?.firstName,
//           type: 'text',
//           placeholder: 'First Name',
//           required: true,
//           inputType: 'input',
//         },
//         {
//           id: 'lastName',
//           name: 'lastName',
//           label: 'Last Name ',
//           value: formData.lastName,
//           type: 'text',
//           placeholder: 'Last Name ',
//           required: true,
//           inputType: 'input',
//         },
//         {
//           id: 'email',
//           name: 'email',
//           label: 'Email',
//           value: formData.email,
//           type: 'text',
//           placeholder: 'Email',
//           required: true,
//           inputType: 'input',
//         },
//         {
//           id: 'password',
//           name: 'password',
//           label: 'Password',
//           value: formData.password,
//           type: 'password',
//           placeholder: 'Password',
//           required: true,
//           inputType: 'input',
//         },
//         {
//           id: 'cnicNumber',
//           name: 'cnicNumber',
//           label: 'Cnic Number',
//           value: formData.cnicNumber,
//           type: 'text',
//           placeholder: '32101-1212127-1',
//           required: false,
//           inputType: 'input',
//         },
//         {
//           id: 'casualLeaveBalance',
//           name: 'casualLeaveBalance',
//           label: 'Casual Leave balance',
//           value: formData.casualLeaveBalance,
//           type: 'text',
//           placeholder: 'Casual Leave balance',
//           required: false,
//           inputType: 'input',
//         },
//         {
//           id: 'annualLeaveBalance',
//           name: 'annualLeaveBalance',
//           label: 'Annual leave balance',
//           value: formData.annualLeaveBalance,
//           type: 'text',
//           placeholder: 'Annual leave balance',
//           required: false,
//           inputType: 'input',
//         },
//         {
//           name: 'designation',
//           label: 'Designation',
//           value: desigValue,
//           placeholder: 'Select Designation',
//           required: true,
//           inputType: 'select',
//           selectOptions: designations,
//         },
//         {
//           name: 'roleId',
//           label: 'Role',
//           value: roleValue,
//           placeholder: 'Select Role',
//           required: true,
//           inputType: 'select',
//           selectOptions: roles,
//         },
//         {
//           name: 'department',
//           label: 'Department',
//           value: departmentValue,
//           placeholder: 'Select Department',
//           required: false,
//           inputType: 'select',
//           selectOptions: departments,
//         },
//         {
//           name: 'employeeStatus',
//           label: 'Status',
//           value: formData.employeeStatus,
//           required: false,
//           inputType: 'select',
//           selectOptions: statusData,
//         },
//         {
//           name: 'joiningDate',
//           label: 'Joining Date',
//           value: formData.joiningDate,
//           required: false,
//           inputType: 'date',
//           function: handleJoinDate,
//         },
//         {
//           name: 'lastDate',
//           label: 'Last Date',
//           value: formData.lastDate,
//           required: false,
//           inputType: 'date',
//           function: (date: any) => handleLastDate(date),
//         },
//       ]
//   return (
//     <div>userUserInput</div>
//   )
// }
