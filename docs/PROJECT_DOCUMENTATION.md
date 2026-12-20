# FlyHigh Private Aviation - Project Documentation & Architecture

## 1. Project Overview & Business Model
**FlyHigh** is a zero-capital private jet charter aggregator, dynamic quoting engine, and lead-generation portal built with **Vite + React** and **Tailwind CSS**.

### Zero-Capital Operational Strategy
* **Automated VIP Pre-Screening**: Filters out tire-kickers and casual inquiries in the browser via an automated 3-step Budget Verification Gate.
* **Anonymous Operator RFQ Generator**: Strips client personal data to allow 1-click availability and rate requests with certified Part 135 / DGCA NSOP operators without circumvention risk.
* **Zero Direct Charter Risk**: Avoids aircraft ownership, AOG liability, and expensive enterprise GDS subscriptions.
* **Open Aviation Data & Physics Engine**: Calculates realistic flight duration and cost breakdowns based on spherical great-circle coordinates and FAA/DGCA block-hour rates.

---

## 2. Technical Stack & Architecture
* **Framework**: React 18 / 19 with Vite 6
* **Styling**: Tailwind CSS with Champagne Gold & Obsidian theme tokens
* **Icons**: Lucide React
* **Directory Structure**:
```
/Users/home/Public/flyhigh/
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── index.html
├── docs/
│   ├── PROJECT_DOCUMENTATION.md     # Architecture & progress checklist
│   ├── OPERATOR_OUTREACH_PLAYBOOK.md # B2B Cold emails, WhatsApp scripts & MOU
│   ├── EMPTY_LEG_GROWTH_PLAYBOOK.md # Free sourcing guide & social media funnels
│   └── DEPLOYMENT_GUIDE.md          # 1-Click free Vercel & Netlify hosting manual
├── dist/                            # Production build output
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   ├── airports.js              # Curated business aviation hubs & runways
│   │   ├── aircraft.js              # 7 aircraft classes with block rates & speeds
│   │   └── emptyLegs.js             # Repositioning corridors & discount models
│   ├── utils/
│   │   ├── calculator.js            # Haversine distance, block hours & fee models
│   │   └── leads.js                 # CRM storage, WhatsApp dispatch & Anonymous RFQ
│   └── components/
│       ├── Navbar.jsx               # Header, currency toggle & CRM badge
│       ├── Hero.jsx                 # Luxury headline & ambient backdrop
│       ├── QuotingEngine.jsx        # Autocomplete search & route configuration
│       ├── RouteSummary.jsx         # Corridor stats, distance & flight times
│       ├── FlightPathVisualizer.jsx # Radar HUD & Great-Circle arc telemetry
│       ├── AircraftCard.jsx         # Category card with transparent physics
│       ├── PriceBreakdown.jsx       # Itemized aviation fees & WhatsApp RFQ
│       ├── EmptyLegsSection.jsx     # Repositioning corridors & tail requests
│       ├── FleetExplorer.jsx        # Aircraft specs & fail-safe image loader
│       ├── BrokerPartnership.jsx    # Operator affiliate value proposition
│       ├── Footer.jsx               # Regulatory disclaimers & site links
│       ├── InquiryModal.jsx         # 3-Step Automated Budget Gate & VIP Wizard
│       ├── SuccessModal.jsx         # Confirmation with ref ID & WhatsApp trigger
│       ├── BrokerDeskModal.jsx      # CRM Desk with 1-Click Anonymous Operator RFQ
│       └── EmptyLegAlertModal.jsx    # Route alert notification signup
```

---

## 3. Implementation Checklist & Progress
- [x] Workspace initialization and architecture definition (`docs/PROJECT_DOCUMENTATION.md`)
- [x] Vite, PostCSS, and Tailwind configuration (`package.json`, `vite.config.js`, `tailwind.config.js`, `postcss.config.js`)
- [x] Airport database & coordinates dataset (`src/data/airports.js`)
- [x] Aircraft category and specification dataset (`src/data/aircraft.js`)
- [x] Repositioning corridor availability dataset (`src/data/emptyLegs.js`)
- [x] Flight estimation and pricing engine (`src/utils/calculator.js`)
- [x] Lead capture & WhatsApp dispatch module (`src/utils/leads.js`)
- [x] Modular React component suite (`src/components/*`)
- [x] Interactive Great-Circle flight visualizer (`src/components/FlightPathVisualizer.jsx`)
- [x] Top-level React orchestration (`src/App.jsx`, `src/main.jsx`, `index.html`)
- [x] Automated 3-step Budget Gate pre-screening wizard (`src/components/InquiryModal.jsx`)
- [x] 1-Click Anonymous Operator RFQ broadcast generator (`src/components/BrokerDeskModal.jsx`)
- [x] Verified production build in `/dist` and live Vite server on port 3000
