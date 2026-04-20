# StudyBuddy Implementation Plan

This plan outlines the architecture and execution steps for building (and maintaining) the Study Buddy web application.

## Proposed Architecture

We will build the app using React, utilizing modern styling and functional libraries to fulfill your feature list.

### Core Frameworks & Styling
- **TailwindCSS**: Primary styling engine for rapid, responsive UI development. (We will use the latest v3.x or v4 as appropriate for the CRA setup).
- **framer-motion (optional)**: Used for premium micro-animations / transitions where needed.

### Required Libraries
- **Routing**: `react-router-dom`
- **Icons**: `lucide-react`
- **Feedback Alerts**: `react-toastify`
- **Form Handling & Validation**: `react-hook-form` and `yup`
- **Data Visualization**: `recharts` for the weekly productivity graphs.
- **Dates & Calendars**: `react-calendar` and `date-fns` for revision planning and deadlines.
- **API Calls**: `axios` for fetching external AI.

### State Management & Persistence
We will use React Context (`StudyProvider.jsx`) and Custom Hooks (`useTasks`, `useSubjects`, etc.) to isolate logic.
- All state updates will be synchronized with browser `localStorage`.
- Topics and Tasks will reference Subject IDs to maintain relationships.
- `useProgress` will compute derived dashboard metrics on the fly from the stored state.
- **Settings** (including AI key) is stored under `sb_settings` in localStorage.

## Implementation Steps

### Phase 1: Foundation Setup
- Install required dependencies (TailwindCSS, react-router-dom, lucide-react, react-toastify, react-hook-form, yup, recharts, react-calendar, date-fns, axios, uuid).
- Configure TailwindCSS in the project.
- Build generic UI components (`Card`, `Button`, `Badge`, `AnimatedCard` using `animejs`/Tailwind).

### Phase 2: State & Context 
- Build helper functions to manage raw `localStorage` CRUD.
- Build Context Providers with initial empty states for Subjects, Topics, Tasks, and Settings.

### Phase 3: Features - Subjects & Topics
- Build the `Subjects.jsx` page and form components using `react-hook-form` and `yup`.
- Establish color-coded grids using Tailwind classes.
- Implement `TopicList.jsx` and its forms, linked directly to parent subjects.

### Phase 4: Features - Tasks, Calendar & Dashboard
- Build out the `/tasks` page featuring tabs (All, Pending, Completed, Overdue, Revision), and a global search mechanism.
- Implement the comprehensive `Dashboard.jsx`, creating a chart using `recharts` for the weekly progress, deriving data directly from completed tasks timestamps.
- Integrate `react-calendar` for visualizing deadlines.
- Implement the "Revision Planner" logic, highlighting tasks that are past their targeted revision day.

### Phase 5: AI Tools Integration
- Provide in-UI Settings (⚙️ in Navbar) for configuring the **OpenRouter** API key.
- Integrate `axios` calls in `src/services/aiService.js` to call `https://openrouter.ai/api/v1/chat/completions`.
- Support both:
  - Topic AI actions (Summary / Flashcards)
  - Task AI actions (Summary / Flashcards) with fallback to linked topic content
- Ensure failures are visible:
  - Show actionable **401 Unauthorized** guidance when key is invalid
  - Display error details in the AI modal rather than generic “No content”

### Phase 6: Mobile Responsiveness
- Add a **mobile bottom nav** (Dashboard/Subjects/Tasks/Revision) and reserve bottom spacing in the main content area.
- Ensure the AI modal fits within small viewports (scroll body, safe max-height).

### Phase 7: Branding
- Update title to **Study Buddy**.
- Replace icons/logo assets and update `manifest.json`.

## Verification Plan

### Automated/Manual Testing
- Verify TailwindCSS compilation and dark mode capabilities.
- Test routing and navigation across Dashboard, Subjects, Tasks, and Revision (desktop + mobile nav).
- Perform an AI request using a user-provided **OpenRouter** key from the Settings UI.
- Validate error cases (invalid key → 401 message shown in modal).
- Ensure Recharts properly updates when new tasks are resolved.
