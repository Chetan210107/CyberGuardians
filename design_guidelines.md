# Design Guidelines: CDS Educational Platform

## Design Approach: Design System Foundation

**Selected Approach:** Hybrid approach combining Material Design principles with Linear's modern aesthetic and Canvas LMS patterns for educational context.

**Justification:** Educational platforms require clarity, consistency, and trust. Material Design provides robust component patterns, while Linear's clean typography and spacing create a modern, professional feel. Canvas LMS patterns inform educational-specific interactions.

**Key Design Principles:**
- Clarity over decoration: Every element serves a functional purpose
- Role-based visual hierarchy: Clear differentiation between Student, Teacher, and Admin interfaces
- Focus-friendly: Minimal distractions during quiz-taking
- Data transparency: Analytics and results are easily scannable

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 220 15% 12% (deep slate)
- Surface: 220 15% 16% (elevated slate)
- Surface Elevated: 220 15% 20%
- Primary: 217 91% 60% (professional blue - trust/education)
- Primary Hover: 217 91% 55%
- Success: 142 71% 45% (quiz correct answers)
- Warning: 38 92% 50% (timer warnings)
- Error: 0 84% 60% (quiz errors, violations)
- Text Primary: 220 10% 95%
- Text Secondary: 220 10% 70%
- Border: 220 15% 25%

**Light Mode:**
- Background: 0 0% 100%
- Surface: 220 15% 98%
- Surface Elevated: 0 0% 100%
- Primary: 217 91% 55%
- Success: 142 71% 40%
- Warning: 38 92% 45%
- Error: 0 84% 55%
- Text Primary: 220 15% 15%
- Text Secondary: 220 10% 45%
- Border: 220 15% 88%

**Role Accent Colors (Subtle indicators):**
- Student: 217 91% 60% (blue)
- Teacher: 271 81% 56% (purple)
- Admin: 0 84% 60% (red/crimson)

### B. Typography

**Font Families:**
- Primary: 'Inter' (Google Fonts) - body text, UI elements
- Headings: 'Inter' with tighter tracking - dashboard titles, section headers
- Monospace: 'JetBrains Mono' (Google Fonts) - quiz codes, IDs, technical data

**Type Scale:**
- Display: text-4xl font-bold (dashboard welcome)
- H1: text-3xl font-bold (page titles)
- H2: text-2xl font-semibold (section headers)
- H3: text-xl font-semibold (card titles)
- Body Large: text-base font-normal (quiz questions)
- Body: text-sm font-normal (descriptions, labels)
- Small: text-xs font-normal (metadata, timestamps)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-4, p-6
- Section spacing: space-y-8, gap-8
- Card margins: m-4, mx-6
- Dashboard grid gaps: gap-6
- Large section breaks: py-12, py-16

**Grid Structure:**
- Dashboard: 12-column grid with gap-6
- Student Quiz View: Single column max-w-3xl centered
- Teacher Analytics: 2-3 column responsive grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Admin Panel: Sidebar + main content (w-64 sidebar, flex-1 main)

### D. Component Library

**Navigation:**
- Top navbar: Fixed, h-16, with role indicator badge, logout, profile dropdown
- Sidebar (Admin/Teacher): w-64, collapsible on mobile, nested navigation for quiz banks
- Role badge: Small pill showing current role with accent color

**Authentication:**
- Login/Signup: Centered card on gradient background, max-w-md
- Form fields: Rounded-lg, focus ring with primary color, clear error states
- Social auth buttons (if needed): Outlined with provider logos

**Dashboard Cards:**
- Base: rounded-xl, border, p-6, hover:border-primary transition
- Stats cards: Include icon, large number, small descriptor, trend indicator
- Quiz card: Title, description, metadata (questions count, duration), CTA button

**Quiz Interface:**
- Question card: Large, centered, clean typography, one question per screen
- Timer: Sticky top-right, changes color as time decreases (success → warning → error)
- Progress bar: Linear, shows question progress (5/20 completed)
- Answer options: Radio buttons or checkboxes, large click targets, rounded-lg borders
- Navigation: Previous/Next buttons, Submit quiz (primary, disabled until all answered)

**Data Tables (Teacher/Admin):**
- Striped rows for readability
- Sortable headers with icons
- Action column with icon buttons
- Pagination at bottom
- Filters/search bar above table

**Forms:**
- Quiz creation: Multi-step form with progress indicator
- Input groups: Label, input, helper text, error message
- Rich text editor for question input (if needed)
- File upload for images (dashed border, drag-and-drop zone)

**Modals/Dialogs:**
- Backdrop: bg-black/50
- Content: max-w-2xl, rounded-xl, p-6
- Header with close button
- Footer with action buttons (Cancel, Confirm)

### E. Animations

**Use Sparingly:**
- Page transitions: Simple fade-in (200ms)
- Card hover: Subtle lift with shadow (transition-all duration-200)
- Timer warning: Gentle pulse when < 2 minutes
- Success/Error states: Scale + fade (confetti for quiz completion optional)
- Loading states: Skeleton screens (no spinners)

**Avoid:**
- Auto-playing animations during quiz-taking
- Distracting background effects
- Excessive micro-interactions

## Role-Specific Design Patterns

**Student Dashboard:**
- Hero section: "Welcome back, [Name]" with quick stats (quizzes completed, average score)
- Available quizzes: Card grid with clear CTAs
- Recent results: Timeline or list view with expandable details
- No administrative clutter

**Teacher Dashboard:**
- Analytics overview: 3-4 stat cards (total students, quizzes created, avg completion rate)
- Quick actions: Create quiz, view submissions, export results
- Recent activity feed
- Quiz management table with filters

**Admin Dashboard:**
- System overview: User stats, storage usage, recent activity
- User management table with role assignment
- Quiz bank library with search/filter
- Anti-cheat logs: Table with flagged activities, timestamps

## Images

**Hero Image:** Not required for this utility-focused platform. Use clean gradient backgrounds or abstract geometric patterns instead.

**Supporting Images:**
- Avatars: Circular user profile images (w-10 h-10 for nav, w-24 h-24 for profile pages)
- Empty states: Friendly illustrations when no quizzes/results exist (use undraw.co or similar)
- Icons: Heroicons for all UI icons (outline style for nav, solid for emphasis)
- Quiz media: Support for image uploads in quiz questions (rounded-lg, max-w-full)

## Accessibility & Dark Mode

- Maintain WCAG AA contrast ratios in both modes
- Dark mode toggle in top nav (persistent preference)
- Form inputs maintain consistent dark backgrounds with proper contrast
- Focus states clearly visible in both modes (ring-2 ring-primary)
- Quiz interface optimized for reduced eye strain in dark mode