# Implementation Plan - The Gathering on 100 Engagement Tracking

A web-based platform for THE GATHERING ON 100 to track participant engagement across various festival experiences using unique wristband codes.

## Scope Summary
- **Participant Management**: Import/Upload and list of registered attendees with unique 4-digit codes (0001-9999).
- **Experience Tracking**: Staff interface to search codes (or scan) and record participation in specific activities (Pitchathon, Esports, etc.).
- **Points & Gamification**: Automatic point calculation per activity and a real-time leaderboard.
- **Admin Dashboard**: Real-time analytics, heatmaps, and attendance statistics.
- **Role-Based Access**: Specialized views for Admins, Check-in Officers, and Activity Coordinators.
- **Branding**: MTN-inspired theme (Yellow, Black, White, Dark Gray).

## Non-Goals
- Real-world hardware integration (this plan covers the software/web-based barcode/QR scanning capabilities using browser APIs).
- Registration system (handled externally; we only import).
- Server-side persistence (this session is frontend-only; state will be managed via `localStorage` for demo/prototype purposes).

## Assumptions & Open Questions
- Data persistence will use `localStorage` as per the "NO SUPABASE" constraint.
- Barcode/QR scanning will use a library like `html5-qrcode` or simple manual input as a fallback.
- Role-based access will be simulated via a simple selection or local state (no production-grade Auth provider).

## Affected Areas
- **Frontend**: All UI components, charts (Recharts), and state management.
- **Data Layer**: Mock data generation for 8,500+ participants and experience logs stored in browser storage.
- **Styling**: Tailwind CSS with custom MTN color palette.

## Phases

### Phase 1: Foundation & Data Setup
- Initialize project structure.
- Define data schemas for Participants, Activities, and Logs.
- Create a `data-service` to manage `localStorage` operations and mock data generation.
- Deliverable: Basic app shell and data seeding logic.

### Phase 2: Staff Experience Tracking UI
- Create the "Scan/Search" interface.
- Implement code lookup (manual input + camera scanning UI).
- Build the "Experience Logging" form for Activity Coordinators.
- Deliverable: Functional tracking tool for staff.

### Phase 3: Admin Dashboard & Analytics
- Build the main dashboard with statistics (Total Registered, Checked In, Active).
- Integrate charts for Activity Breakdown and Heat Maps.
- Implement the Leaderboard logic based on points.
- Deliverable: Visual reporting and gamification center.

### Phase 4: Branding & Role Management
- Apply MTN visual style (Yellow/Black/Gray).
- Implement role switching (Admin, Check-in, Coordinator) to filter UI features.
- Final responsive polish for mobile-first festival use.
- Deliverable: Polished, branded, role-aware application.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Implementation of the entire system as a high-fidelity frontend prototype.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** 1, 2, 3, 4
- **Scope:** Build the complete tracking platform. Use `lucide-react` for icons and `recharts` for the dashboard.
- **Data Persistence:** Use `localStorage` to save logs and participant status. Provide a "Reset/Seed Data" button for testing.
- **Design:** Use the color hex `#FFCC00` (MTN Yellow), `#000000`, and `#F3F4F6`.
- **Key Features:**
    - `ParticipantSearch`: Search by 4-digit code.
    - `ActivityLogger`: Select experience -> Record timestamped entry.
    - `Dashboard`: Real-time stats, Leaderboard, and Activity bar charts.
    - `Scanner`: Placeholder/Mock for QR scanning using `html5-qrcode` or similar if possible, otherwise a high-fidelity manual input simulation.
- **Files:**
    - `src/components/Dashboard.tsx`
    - `src/components/TrackingInterface.tsx`
    - `src/hooks/useEventData.ts` (State management)
    - `src/lib/mockData.ts` (Initial 8.5k participants simulation)
- **Acceptance criteria:**
    - Search code "0142" returns "Daniel Abolaji".
    - Logging "Esports" for "0142" adds 10 points and shows in history.
    - Leaderboard updates instantly.
    - Dashboard shows correct aggregate counts.
