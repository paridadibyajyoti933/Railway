# 🚆 RailOps — Railway Operations Management System

A SaaS-style Railway Operations Management dashboard built with vanilla HTML, CSS, and JavaScript. No frameworks or build tools required.

## Features

- **Dark / Light mode** toggle with `localStorage` persistence
- **Animated stats counters** — smooth eased number animations on load
- **Interactive Train Timeline** — Gantt-style visualization with click-to-detail panel
- **Live train status** — auto-refreshing train list with speed and progress
- **Fleet analytics** — ring chart, bar charts, SVG line charts, sparklines
- **Trains table** — searchable & filterable fleet management
- **Weekly schedule grid** — color-coded by train type
- **Stations network** — searchable station cards
- **System alerts** — dismissible animated alerts

## File Structure

```
railway/
├── index.html          # Main SPA shell (all 7 page views)
├── styles.css          # Design system with dark/light CSS tokens
├── README.md
└── src/
    ├── data.js         # Mock data (trains, stations, charts)
    ├── app.js          # Router, theme toggle, clock, toast, tooltip
    ├── dashboard.js    # Animated counters, charts, live train list
    ├── timeline.js     # Interactive Gantt timeline + detail panel
    ├── trains.js       # Searchable trains table
    ├── schedules.js    # Weekly schedule grid
    ├── stations.js     # Stations card grid with search
    ├── analytics.js    # Revenue, delay & punctuality charts
    └── alerts.js       # Alerts list with dismiss animation
```

## Usage

Simply open `index.html` in any modern browser — no server or build step needed.

```bash
# Or serve it locally with Python
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Tech Stack

- **HTML5** — semantic SPA shell
- **CSS3** — custom properties (CSS tokens), grid/flex layouts, animations
- **Vanilla JS** — modular scripts, Canvas API (ring charts), SVG (line charts)
- **Fonts** — Inter + JetBrains Mono via Google Fonts

## Pages

| Page | Route (nav) |
|---|---|
| Dashboard | Default |
| Train Timeline | `data-page="timeline"` |
| Trains | `data-page="trains"` |
| Schedules | `data-page="schedules"` |
| Stations | `data-page="stations"` |
| Analytics | `data-page="analytics"` |
| Alerts | `data-page="alerts"` |

## License

MIT
