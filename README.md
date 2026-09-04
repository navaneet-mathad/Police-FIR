# Police FIR Management System

A comprehensive First Information Report (FIR) management system built for the Karnataka Police Department to streamline case registration, tracking, and management across Bengaluru Division.

## Overview

The Police FIR Management System is a modern web application designed to digitize and streamline the FIR registration and case management workflow. Built with Next.js, React, and TypeScript, it provides a professional interface for police personnel to manage criminal cases efficiently.

## Features

### 📊 Dashboard
- **Real-time KPIs**: Total FIRs, cases under investigation, charge-sheeted cases, and closed cases
- **Quick Actions**: Fast access to common features like viewing all FIRs, registering new cases, and advanced search
- **System Statistics**: Overview of active personnel and police stations
- **Professional Layout**: Clean, government-appropriate design with high information density

### 📋 FIR Case Management
- **FIR List**: Comprehensive table view of all cases with filtering and search capabilities
- **Advanced Filtering**: Filter by station, category, gravity, status, and date range
- **FIR Details**: Tabbed interface showing:
  - Overview: Case master information, incident details, and location map
  - Complainant Information: Details of the complainant(s)
  - Victims: Information about victims involved
  - Accused Persons: Details and auto-numbered identification (A1, A2, etc.)
  - Arrest/Surrender Events: Record of arrests and voluntary surrenders
  - Chargesheet Details: Final case disposition and status
  - Legal Acts & Sections: Associated legal acts and sections

### 📝 FIR Registration
- **Multi-Step Form**: 
  - Step 1: Case Information (Category, Police Station, Gravity, Crime Number)
  - Step 2: Incident Details (Date, Time, Location, Brief Facts)
  - Step 3: Complainant Information (Name, Age, Occupation, Religion, Caste)
- **Form Validation**: Ensures data integrity and completeness
- **Auto-Generated Fields**: Crime numbers auto-populated based on predefined format

### 🔍 Advanced Search
- **Search Criteria**:
  - Crime Number
  - Case Number
  - Person Name (Complainant/Accused)
  - Legal Section
  - Date Range
  - Case Status
- **Detailed Results**: Display search results with status badges and actionable links

### ⚙️ Settings
- **Profile Management**: Update user profile and designation information
- **Security Settings**: Change password and enable two-factor authentication
- **Notification Preferences**: Configure alerts for FIR registrations, status updates, arrests, and reports

### 🗂️ Navigation
- **Sidebar Navigation**: Collapsible sidebar with quick access to all major sections
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Breadcrumb Navigation**: Easy navigation back to parent pages

## Technical Stack

- **Frontend**: React 19+ with TypeScript
- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4 with custom theme
- **UI Components**: shadcn/ui with custom extensions
- **Icons**: Lucide React
- **Data**: Excel dataset parsed with SheetJS
- **Package Manager**: pnpm

## Project Structure

```
/vercel/share/v0-project/
├── app/
│   ├── layout.tsx              # Root layout with theme configuration
│   ├── page.tsx                # Dashboard/Home page
│   ├── globals.css             # Global styles and theme tokens
│   ├── firs/
│   │   ├── page.tsx            # FIR cases list view
│   │   ├── new/
│   │   │   └── page.tsx        # New FIR registration form
│   │   └── [id]/
│   │       └── page.tsx        # FIR detail view with tabs
│   ├── search/
│   │   └── page.tsx            # Advanced search interface
│   └── settings/
│       └── page.tsx            # User settings and preferences
├── components/
│   ├── layout/
│   │   └── dashboard-layout.tsx # Main dashboard layout with sidebar
│   └── ui/
│       ├── button.tsx           # Button component
│       ├── card.tsx             # Card component
│       └── input.tsx            # Input component
├── lib/
│   ├── utils.ts                 # Utility functions (formatters, helpers)
│   └── data-loader.mjs          # Excel data loading utility
├── data/
│   └── Bengaluru_FIR_Synthetic_Dataset-7a3da5.xlsx  # Source data
└── public/                       # Static assets
```

## Design System

### Color Palette
- **Primary**: Deep Blue (#1f3a93) - Authority and trust
- **Secondary**: Light Blue (#e8f0ff) - Information and calm
- **Accent**: Green (#22c55e) - Success states
- **Neutral**: Slate grays - Professional appearance
- **Status Colors**:
  - Under Investigation: Blue
  - Charge Sheeted: Green
  - Closed: Gray
  - False Case: Orange
  - Undetected: Red

### Typography
- **Font**: Poppins (Google Fonts)
- **Weights**: 400, 500, 600, 700
- **Usage**: 
  - Headers: Poppins 700
  - Labels: Poppins 600
  - Body: Poppins 400
  - Line height: 1.4-1.6

### Spacing
- **Scale**: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
- **Grid-based**: All spacing follows 4px grid system

## Data Model

The system is built around these core entities:

- **CaseMaster**: Central FIR record with status, gravity, and court information
- **ComplainantDetails**: Information about complainant(s)
- **Victim**: Victim information (one or more per case)
- **Accused**: Accused person(s) with auto-numbered identification
- **ArrestSurrender**: Arrest and voluntary surrender events
- **ChargesheetDetails**: Final case disposition
- **ActSectionAssociation**: Legal acts and sections invoked
- **Lookup Tables**: Categories, statuses, courts, police stations, ranks, designations, etc.

## Key Features Implementation

### CrimeNo Parsing
Crime numbers follow structured format:
- 1 digit: Case Category (1=FIR, 3=UDR, 4=PAR, 8=Zero FIR)
- 4 digits: District ID
- 4 digits: Police Station ID
- 4 digits: Year
- 5 digits: Running Serial Number

Example: `100010151202600001` → FIR • District 0001 • Station 0151 • 2026 • Serial 00001

### Accused Auto-Numbering
Accused persons are automatically numbered as A1, A2, A3, etc. per case for easy reference.

### Status-Driven UI
Case status determines available actions and displayed information sections.

### Sensitive Data Handling
Caste, religion, and personal information fields are appropriately displayed and emphasized based on user access levels.

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (package manager)

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The application will be available at `http://localhost:3000`

### Building for Production

```bash
# Build optimized production bundle
pnpm build

# Start production server
pnpm start
```

## Data Loading

The system loads FIR data from `data/Bengaluru_FIR_Synthetic_Dataset-7a3da5.xlsx`. The Excel file is parsed using SheetJS library with the following sheets:

- CaseMaster
- Accused
- Act
- ActSectionAssociation
- ArrestSurrender
- CaseCategory
- CaseStatusMaster
- CasteMaster
- ChargesheetDetails
- ComplainantDetails
- Court
- CrimeHead
- CrimeHeadActSection
- CrimeSubHead
- Designation
- District
- Employee
- GravityOffence
- OccupationMaster
- Rank
- ReligionMaster
- Section
- State
- Unit
- UnitType
- Victim

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Server-side rendering for faster initial load
- Image optimization with Next.js Image component
- CSS-in-JS with Tailwind CSS for minimal bundle
- Client-side component caching
- Table virtualization for large datasets (ready for implementation)

## Accessibility

- WCAG 2.1 Level AA compliance target
- Semantic HTML structure
- ARIA labels and roles where appropriate
- Keyboard navigation support
- Screen reader friendly

## Future Enhancements

- Real-time case status notifications
- Document upload and management
- Integration with court management systems
- Advanced analytics and reporting dashboard
- Mobile app for on-the-field case registration
- Geolocation-based incident mapping
- Integration with crime analytics services
- Automated case prioritization
- Multi-language support (Hindi, Kannada)

## Support

For issues and questions, contact the Police IT Department, Karnataka Police.

## License

Confidential - Karnataka Police Department

---

**Last Updated**: February 2026
**Version**: 1.0.0
**System**: Police FIR Management System
**Department**: Karnataka Police Department, Bengaluru Division
