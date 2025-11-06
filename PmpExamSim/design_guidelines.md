# PMP Exam Simulator - Design Guidelines

## Design Approach

**System Selected:** Material Design-inspired functional approach
**Rationale:** Professional testing interface requiring clarity, distraction-free experience, and efficient information processing. Users need to focus on exam content without visual interference.

## Core Design Principles

1. **Clarity Over Aesthetics** - Clean, readable interface that prioritizes content
2. **Professional Credibility** - Design reflects the serious nature of PMP certification
3. **Distraction-Free Testing** - Minimal visual elements during active exam sessions
4. **Efficient Information Density** - Results and review screens present complex data clearly

## Typography

- **Primary Font:** Inter or Roboto (Google Fonts CDN)
- **Question Text:** text-lg (18px) for optimal readability during extended reading
- **Answer Options:** text-base (16px) with adequate line-height (1.6)
- **UI Elements:** text-sm to text-base for controls, timers, navigation
- **Results Tables:** text-sm for dense information presentation
- **Headings:** font-semibold to font-bold, sparingly used

## Layout System

**Spacing Units:** Tailwind spacing of 4, 6, 8, 12, and 16 for consistency

**Screen Layouts:**

**Exam Selection Screen:**
- Centered container (max-w-2xl)
- Vertical layout with exam dropdown, exam details card, start button
- Generous spacing (space-y-6 to space-y-8)

**Active Exam Interface:**
- Full-width layout with fixed header (timer + progress bar)
- Content area: max-w-4xl centered, ample padding (px-8 py-12)
- Fixed bottom navigation bar (question controls, flag, navigation buttons)
- Sidebar or top bar showing question grid for quick navigation

**Results Screen:**
- Two-section layout: Score summary card (top) + detailed table (below)
- Table: full-width with alternating row backgrounds, sticky header
- Expandable rows for answer explanations

## Component Library

**Header (Active Exam):**
- Countdown timer (large, prominent display)
- Progress indicator showing answered/flagged/remaining questions
- Pause button (top-right corner)
- Exam title/number

**Question Card:**
- Clean white/neutral background card with subtle shadow
- Question number and text at top
- Radio button answer options with generous click targets (p-4 each)
- Flag for review checkbox
- Clear visual feedback for selected answer

**Navigation:**
- Question grid overlay/sidebar (click any question number to jump)
- Visual states: answered (filled), flagged (outline), current (highlighted)
- Previous/Next buttons (bottom navigation)
- Submit exam button (appears only on last question or via menu)

**Pause Modal:**
- Full-screen overlay with centered modal
- Large "Resume Exam" button
- Display current progress stats
- Blur/dim background exam content

**Results Summary Card:**
- Large score display (percentage and fraction)
- Pass/Fail status (if applicable)
- Domain breakdown with progress bars showing percentage per domain
- Time taken vs. time allowed

**Results Table:**
- Columns: Question #, Your Answer, Correct Answer, Result (✓/✗), Explanation
- Expandable/collapsible explanation rows
- Color coding: correct (green accent), incorrect (red accent)
- Sticky table header for long scrolling

**Exam Selection Dropdown:**
- Clear label "Select Mock Exam"
- Dropdown showing exam names from JSON files
- Below dropdown: display exam metadata (number of questions, time limit)

## Interaction Patterns

- **No animations** during active exam (distraction-free)
- Subtle transitions for modals and overlays
- Clear hover states for clickable elements (slightly darker backgrounds)
- Disabled states for navigation when appropriate (can't go back from first question)
- Auto-submit when timer reaches 00:00

## Visual Treatment

- **Neutral color palette** - grays and whites for main interface
- **Accent color** for active elements, timer warnings (when <10 minutes), correct answers
- **Cards with subtle shadows** (shadow-sm to shadow-md)
- **Rounded corners** - moderate (rounded-lg for cards, rounded for buttons)
- **Borders** - use border-gray-200/300 for subtle separation

## Responsive Behavior

- Desktop (primary): Side-by-side question grid, full table display
- Tablet: Stack question grid above/below, scrollable table
- Mobile: Hide question grid behind hamburger menu, stack table columns vertically or use card layout for results

## Images

**No images required** - This is a functional testing application focused entirely on text-based exam questions and results. All visual interest comes from clean typography, layout, and data visualization (progress bars, statistics).