# Attendance Tracking Feature

## Overview

A new **Attendance Tracking** page has been added to the Group Captain HR Management System. This feature is exclusively available to **Admin**, **HR**, and **Accountant** roles.

## Location

- **Route**: `/attendance-tracking`
- **File**: `src/pages/(root)/attendance-tracking/page.tsx`
- **API Endpoint**: `/api/v1/attendence/all-user-history`

## Access Control

This page is protected and only accessible by users with the following roles:

- Admin
- HR
- Accounts

## Features

### 1. **User Statistics Dashboard**

Displays four key metrics in card format:

- **Total Users**: Count of all employees in the filtered view
- **Total Working Days**: Sum of all present days across users
- **Check-In Missing**: Total count of missing check-ins (highlighted in warning color)
- **Check-Out Missing**: Total count of checkout issues (highlighted in danger color)

### 2. **Data Table**

Displays detailed attendance information for each user:

- Employee ID
- First Name
- Last Name
- Email
- Working Days (Present days)
- Check-In Missing Count
- Check-Out Missing Count
- On Leave Count

### 3. **Search Functionality**

Real-time search across:

- Employee ID
- First Name
- Last Name
- Email

### 4. **Export to Excel**

- One-click export of filtered data to Excel format
- Auto-sized columns for better readability
- Filename includes current date: `attendance-tracking-YYYY-MM-DD.xlsx`

### 5. **Refresh Data**

Manual refresh button to reload the latest attendance data from the server.

### 6. **Responsive Design**

- Mobile-friendly layout
- Cards stack on smaller screens
- Search adjusts based on screen size

## Data Processing

The API returns pre-calculated statistics for each user:

### Working Days (Present)

Shows the `present` count from API - days where the user was present and checked in.

### Check-In Missing

Shows the `checkedInMissing` count from API - days where check-in was missing.

### Check-Out Missing

Shows the `checkedOut` count from API - represents checkout-related issues.

### On Leave Count

Shows the `onLeave` count from API - number of days user was on leave.

## API Response Format

```json
{
  "code": 200,
  "message": "Attendance history fetched successfully",
  "data": {
    "period": {
      "start": "2025-10-01T00:00:00.000+00:00",
      "end": "2025-10-07T23:59:59.999+00:00"
    },
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 2,
      "lastPage": 1
    },
    "search": {
      "query": "",
      "employeeId": ""
    },
    "overallStats": {
      "totalUsers": 2,
      "totalCheckedOut": 0,
      "totalOnLeave": 1,
      "totalCheckedInMissing": 0,
      "totalPresent": 0
    },
    "users": [
      {
        "id": 1,
        "employeeId": 1001,
        "firstName": "jahanzaib",
        "lastName": "munir",
        "email": "jahanzaib@abendsoft.com",
        "phone": null,
        "teams": [],
        "stats": {
          "checkedOut": 0,
          "onLeave": 0,
          "checkedInMissing": 0,
          "present": 0
        },
        "attendance": []
      },
      {
        "id": 2,
        "employeeId": 1002,
        "firstName": "Umer",
        "lastName": "farooq",
        "email": "dearumer99@gmail.com",
        "phone": "987654321234",
        "teams": [],
        "stats": {
          "checkedOut": 0,
          "onLeave": 1,
          "checkedInMissing": 0,
          "present": 0
        },
        "attendance": []
      }
    ],
    "meta": {
      "total": 2,
      "per_page": 10,
      "current_page": 1,
      "last_page": 1,
      "first_page": 1,
      "first_page_url": "/?page=1",
      "last_page_url": "/?page=1",
      "next_page_url": null,
      "previous_page_url": null
    }
  }
}
```

### API Response Mapping

- `users[].stats.present` → Working Days
- `users[].stats.checkedInMissing` → Check-In Missing
- `users[].stats.checkedOut` → Check-Out Missing
- `users[].stats.onLeave` → On Leave Count

## Sidebar Integration

The new page has been added to the sidebar navigation for:

1. **Admin** - Between "Designation" and "MSI"
2. **HR** - Between "Approved WFH" and "MSI"
3. **Accounts** - Between "WFH Request" and "EOD"

**Icon**: `clipboard-list` (from Lucide React)
**Label**: "Attendance Tracking"

## Technical Implementation

### State Management

- Uses React hooks (useState, useEffect)
- Local state management for filters and search
- Async data fetching with loading states

### Libraries Used

- **XLSX**: For Excel export functionality
- **React Toastify**: For success/error notifications
- **Lucide React**: For icons (Download, RefreshCw, Search)

### Performance Optimizations

- Filtered data is memoized via useEffect
- Direct mapping from API response without heavy processing
- Efficient search using array filter method

## Error Handling

- Try-catch blocks for API calls
- Toast notifications for errors
- Loading states for better UX
- Empty state message when no data available

## Future Enhancements (Optional)

- Date range filter for historical data (API supports period filtering)
- Use API pagination for large datasets (API provides pagination)
- Graphical charts for trends
- Sorting by columns
- CSV export option
- Print-friendly view
- Drill-down to individual user attendance details
- Department filter (if added to API response)
- Utilize the `overallStats` from API for global statistics

## Files Modified

1. `src/pages/(root)/attendance-tracking/page.tsx` (new file)
2. `src/layouts/rootLayout/sidebarData.ts` (updated)
3. `src/components/ui/sidebar/SidebarLink.tsx` (updated)

## Testing Checklist

- [x] Page accessible only to admin, HR, and accounts roles
- [x] Data fetches correctly from API
- [x] Search functionality works
- [x] Export to Excel works
- [x] Refresh button updates data
- [x] Summary cards calculate correctly
- [x] Responsive on mobile devices
- [x] No linting errors
- [x] Sidebar link displays correctly
- [x] API response properly mapped

---

**Created**: January 2024
**Last Updated**: January 2024
**API Version**: v1
