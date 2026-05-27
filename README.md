# FEA Performance Dashboard (Angular 21)

A SAS / CRM-style analytics dashboard rebuilt in **Angular 21** (standalone
components, signals, new control-flow syntax). It reproduces the three-tab FEA
Performance Dashboard:

1. **Inductee Arrival At Gahru** — KPI cards, no-show bar chart, Induction Watch list
2. **Employment** — KPI cards, Teacher Net Increase line chart, expandable TM Capacity list
3. **Branch Performance Matrix** — KPI cards, AM ranking horizontal bar chart (60% floor),
   RM Branch Growth table, Area Manager Performance table, 10 Areas To Focus list

All charts are pure **SVG/CSS** — no external charting library, so `npm install`
stays small and there are no version conflicts.

## Requirements (matches your setup)

| Tool         | Version |
|--------------|---------|
| Node.js      | 22.x    |
| npm          | 10.x    |
| Angular CLI  | 21.x    |

## Getting started

```bash
# from the project root
npm install
npm start          # → http://localhost:4200
```

To build for production:

```bash
npm run build      # output in dist/fea-dashboard
```

## Project structure

```
src/
  app/
    app.ts                      # root component (tab switching via signal)
    app.config.ts
    models/dashboard.models.ts  # typed interfaces
    services/dashboard.service.ts   # all dashboard data
    components/
      header/                   # gradient banner
      tabs/                     # tab navigation
      kpi-card/                 # reusable KPI metric card
      watch-list/               # reusable ranked list
      bar-chart/                # vertical SVG bar chart
      line-chart/               # SVG line/area chart
      horizontal-bar-chart/     # AM ranking with floor line
      inductee-arrival/         # Tab 1
      employment/               # Tab 2
      branch-performance/       # Tab 3
  styles.scss                   # design tokens + globals
```

## Swapping in a real API

Each tab pulls its data from `DashboardService`. Replace the hard-coded arrays
there with `HttpClient` calls (add `provideHttpClient()` in `app.config.ts`) and
return Observables/Signals — the components are already `OnPush` and bind to the
service, so the UI updates automatically.
