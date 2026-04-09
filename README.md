<p align="center">
  <img src="https://img.shields.io/badge/React-19.2-61DAFB?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/GSAP-3.14-88CE02?style=for-the-badge&logo=greensock&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS_Modules-Scoped-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
</p>

<h1 align="center">🗓️ Wall Calendar — Interactive Planner</h1>

<p align="center">
  <strong>A premium, physics-inspired interactive wall calendar built with React + GSAP.</strong><br/>
  Features cinematic page-flip transitions, date range selection, integrated notes, and a gentle autumn breeze overlay — all wrapped in a meticulously crafted wall calendar aesthetic.
</p>

---

## ✨ Features

### 🎨 Wall Calendar Aesthetic
- **Hero Image Panel** — A full-width, parallax-enabled hero image anchors each month with mouse-tracking depth
- **Spiral Binding Rings** — Realistic metallic spiral rings sit above the image, complete with drop shadows
- **Torn Paper Edge** — A wavy clip-path creates the illusion of a torn calendar page between the image and grid
- **Monthly Quotes** — Each month has a unique inspirational quote overlaid on the hero image

### 📅 Date Range Selector
- **Click-to-Select** — Click a start date, then click an end date to create a range
- **Drag-to-Select** — Click and drag across days to quickly select a range (desktop)
- **Visual States** — Distinct pill-shaped highlights for start date, end date, and in-range days
- **Today Indicator** — Accent ring + animated pulsing dot marks today's date
- **Selection Bar** — Shows selected range summary with day count and a clear button

### 📝 Integrated Notes Section
- **Range-Specific Notes** — Notes are tied to the specific date range you've selected
- **Keyboard Shortcut** — `Ctrl+S` / `Cmd+S` to quick-save notes
- **Save Confirmation** — Animated button feedback with checkmark on save
- **Persistent Storage** — All selections and notes automatically saved to `localStorage`

### 🎬 Cinematic Animations (Creative Liberty)
- **3D Page Flip** — Directional page-turn animations powered by GSAP: forward flips clockwise, backward flips counter-clockwise with realistic shadow dynamics
- **Autumn Breeze Overlay** — A canvas-based wind effect with drifting leaves and breeze wisps flowing across the background
- **Aurora Background** — Floating gradient blobs + massive month name watermark with marquee animation
- **Micro-interactions** — Elastic button presses, staggered grid reveals, parallax hero image depth

### 📱 Fully Responsive Design
- **Desktop** — Side-by-side layout: notes panel on the left, calendar grid on the right, with ambient aurora background
- **Mobile** — Calendar takes full width; notes section slides in below the grid only when a date is selected. Background effects disabled for performance. Scrollable layout
- **Touch Support** — Swipe left/right to navigate months; tap to select dates without interference from drag events

---

## 🏗️ Architecture & Design Decisions

```
src/
├── components/
│   ├── CalendarContainer/    # Main orchestrator — layout, navigation, page flip logic
│   ├── CalendarGrid/         # 7×6 day grid with staggered entrance animations
│   ├── DayCell/              # Individual day — handles click, drag, hover, range states
│   ├── HeroImage/            # Parallax hero with rings, quote overlay, torn edge
│   ├── MonthHeader/          # Month/Year label with flip animation + nav buttons
│   ├── NotesPanel/           # Textarea with save, range label, empty state
│   └── AutumnStormOverlay/   # Canvas-based wind + leaf particle system
├── hooks/
│   └── useDateRange.js       # Central state: selection, drag, notes, localStorage sync
├── utils/
│   └── calendarUtils.js      # Date math, constants (month names, quotes, hero images)
└── index.css                 # Design tokens, global resets, responsive overrides
```

### Why these choices?

| Decision | Rationale |
|----------|-----------|
| **React + Vite** | Lightning-fast HMR, zero-config setup, optimal DX |
| **CSS Modules** | Scoped styles prevent leaks; co-located with components for maintainability |
| **GSAP** | Industry-standard animation library; physics-based easing, timeline control, and 3D transforms that CSS alone can't achieve |
| **Canvas API** | The wind/leaf overlay needs per-frame particle rendering — Canvas is the right tool, not DOM |
| **localStorage** | Client-side persistence as required; no backend needed |
| **Custom Hook (`useDateRange`)** | Centralizes all date selection logic, drag state, and note persistence into one reusable, testable hook |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18.x
- **npm** ≥ 9.x

### Installation & Run

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/wall-calendar.git
cd wall-calendar

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🎮 Usage Guide

| Action | Desktop | Mobile |
|--------|---------|--------|
| **Select a date** | Click any day | Tap any day |
| **Select a range** | Click start → Click end, or drag | Tap start → Tap end |
| **Navigate months** | `←` `→` arrow keys, or click `<` `>` buttons | Swipe left / right, or tap arrows |
| **Add notes** | Type in the left panel, `Ctrl+S` to save | Tap a date → notes appear below calendar |
| **Clear selection** | Press `Esc` or click the `×` button | Tap the `×` button on selection bar |

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2 | UI framework with hooks-based architecture |
| Vite | 8.0 | Build tool & dev server |
| GSAP | 3.14 | Animation engine (page flips, micro-interactions, parallax) |
| CSS Modules | — | Scoped, maintainable component styles |
| Canvas API | — | Particle system for wind/leaf overlay |
| localStorage | — | Client-side data persistence |

---

## 📂 Key Files

| File | Description |
|------|-------------|
| `CalendarContainer.jsx` | Root component — orchestrates layout, page-flip cloning, touch/keyboard navigation |
| `DayCell.jsx` | Each calendar day — handles pointer events, range visual states, today pulse |
| `useDateRange.js` | Custom hook — manages start/end dates, drag selection, notes CRUD, localStorage sync |
| `HeroImage.jsx` | Hero section — GSAP parallax on mouse move, entrance timeline, spiral rings |
| `AutumnStormOverlay.jsx` | Canvas particle system — wind speed lines, breeze wisps, autumn leaves |

---

<p align="center">
  Built with ❤️ and a lot of GSAP timelines.
</p>
