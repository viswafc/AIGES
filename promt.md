# Prompt for Antigravity — Project AEGIS Prototype


Build a complete, polished, interactive web prototype for "Project AEGIS" — an AI-powered edge intelligence platform for predictive aircraft health monitoring. This is a hackathon pitch prototype, so it must look like a real, production-grade SaaS dashboard, not a wireframe. Prioritize visual polish, smooth interactions, and realistic mock data over backend correctness. Everything can run on mock/simulated data — no real backend, database, or external API calls are required. Use React with Vite, TypeScript, Tailwind CSS, and Recharts for all charts. Use Framer Motion for animations and transitions. Use Lucide React for icons. Use React Router for navigation between pages. Structure the code cleanly into components, pages, hooks, and a mock-data layer so it is easy to extend later.

## 1. Overall concept and narrative

The product is a fleet maintenance intelligence platform used by airline engineers and MRO (Maintenance, Repair, and Overhaul) technicians. Aircraft stream sensor and vision data to onboard edge-AI devices (NVIDIA Jetson / Raspberry Pi 5), which run four AI models locally: an LSTM for Remaining Useful Life (RUL) prediction, YOLOv11 for visual defect detection, an Isolation Forest + XGBoost ensemble for anomaly detection and failure classification, and a generative AI model for maintenance report generation. Only summarized insights sync to the cloud, where this dashboard lives. The dashboard's job is to let a maintenance engineer glance at fleet health, drill into a single aircraft, see which component is degrading and why, and get a prioritized, prescriptive work order with a confidence score — instead of a wall of raw alarms.

## 2. Design system

Use a dark, premium "aviation control room" aesthetic as the dominant mode, with light surfaces used only for data-dense tables and cards where legibility matters most.

- Primary background: deep navy `#0B2545`
- Secondary panel background: `#13315C`
- Light content surface (for cards/tables): `#F4F6F9` background with `#FFFFFF` cards
- Accent color (alerts, CTAs, active states, highlights): amber/orange `#FF8C42`
- Success/healthy state color: a clean green such as `#2ECC71`
- Warning state color: `#FFC94D`
- Critical/failure state color: a strong red such as `#FF4D4F`
- Muted text: `#8DA9C4` on dark backgrounds, `#5B6B7C` on light backgrounds
- Primary text: `#FFFFFF` on dark, `#1B2430` on light
- Headings font: a serif with personality (e.g. "Cambria" or a Google Font equivalent like "Lora" or "Playfair Display") — bold weight
- Body font: a clean sans-serif (e.g. "Inter" or "Calibri"-equivalent like "Inter" via Google Fonts)
- Border radius: consistent, moderate rounding (8–12px) on all cards, buttons, and inputs — never fully square, never pill-shaped except for status badges
- Shadows: soft, low-opacity drop shadows on cards for depth, never harsh
- Motif: icons inside colored circles, repeated consistently across every screen (this is the visual signature of the brand — reuse it everywhere: sidebar nav icons, card headers, status indicators)
- Never use accent stripes, colored side-bars on cards, or underlines beneath headings — use whitespace, color blocks, and icon circles instead
- Micro-interactions matter: hover states on every clickable element, smooth page transitions, animated number counters for key stats, skeleton loaders while "data loads" (simulate a brief loading state with setTimeout so it feels real), and subtle pulsing/glowing on live/critical alerts

## 3. App shell and navigation

- Persistent left sidebar (collapsible) on a dark navy background with the AEGIS logo/wordmark at the top, a plane icon in an amber circle, and navigation items: Fleet Overview, Aircraft Detail, Digital Twin, Alerts & Work Orders, AI Maintenance Assistant, Fleet Analytics, Architecture (About the System)
- Top bar with a global search input (searches aircraft tail numbers), a live "system status" indicator (green dot + "All Edge Devices Online"), a notification bell with a badge count of active alerts, and a user avatar/profile menu
- Active nav item is clearly highlighted with the amber accent
- All pages should be responsive down to tablet width at minimum; mobile is a bonus but not required to be perfect

## 4. Page 1 — Fleet Overview (the default/home route)

- Page header: "Fleet Overview" with a subtitle like "Real-time health across 24 aircraft"
- Four large stat cards across the top, each with an icon in a colored circle, a big animated number, a label, and a small trend indicator (up/down arrow with percentage vs last week): Average Fleet Health Score (e.g. 91%), Active Alerts (e.g. 7), Aircraft in Maintenance (e.g. 3), Predicted AOG Events Prevented This Month (e.g. 12)
- A fleet health distribution chart (donut or bar chart) showing how many aircraft fall into Healthy / Watch / Critical bands, using the green/amber/red palette
- A scrollable/filterable table or card grid of all aircraft in the fleet, each row/card showing: tail number, aircraft type (mix of Boeing 737, Airbus A320, etc.), a circular health score gauge (color-coded green/amber/red), number of open alerts, last sync time, and a "View Digital Twin" button
- Include filter/sort controls above the table: filter by health status, sort by health score ascending/descending
- Clicking any aircraft row navigates to the Aircraft Detail page for that tail number

## 5. Page 2 — Aircraft Detail

- Route should accept an aircraft ID/tail number param
- Header showing tail number, aircraft type, route/base airport, and a large color-coded health score badge
- A horizontal tab or segmented control for aircraft sub-systems: Engines, APU, Landing Gear, Avionics, Structural, Hydraulics
- For the selected subsystem, show: a live-looking telemetry line chart (simulate realistic noisy sensor data with an underlying trend, using Recharts) for 2–3 relevant metrics (e.g. vibration, EGT/exhaust gas temperature, oil pressure), a Remaining Useful Life (RUL) gauge/progress indicator with a predicted cycles/days-remaining number, and a small list of recent anomaly events with timestamps and severity badges
- A "Visual Inspection" panel simulating YOLOv11 defect detection: show 2–3 placeholder images (use styled divs with diagonal stripe patterns or simple SVG illustrations standing in for camera captures) with bounding-box overlays (drawn as absolutely-positioned colored rectangles) and labels like "Hairline crack detected — 94% confidence"
- A prescriptive recommendation card at the bottom: a clear, bolded action like "Replace LH fuel pump within 3 cycles" with a confidence score, estimated parts needed, and a primary "Generate Work Order" button that triggers a toast/success animation when clicked

## 6. Page 3 — Digital Twin

- A visually rich, centered illustration or stylized diagram representing the aircraft (a simple top-down or side-profile SVG silhouette is fine — doesn't need to be photorealistic)
- Overlay interactive "hotspot" markers on the aircraft silhouette at key component locations (engines, landing gear, wings, fuselage), each pulsing gently and color-coded by health status
- Clicking a hotspot opens a side panel or modal with that component's live health score, RUL, and recent sensor trend sparkline
- A legend explaining the color coding
- A toggle to switch between "Current State" and "Predicted State in 30 Days" that visually changes hotspot colors to show degradation trends

## 7. Page 4 — Alerts & Work Orders

- A prioritized, sortable list/table of all active alerts across the fleet, each with: severity badge, aircraft tail number, component, description, AI confidence score, time detected, and status (New / Acknowledged / Work Order Created / Resolved)
- Ability to click an alert to expand inline details (the reasoning, sensor evidence, and recommended action)
- A "Create Work Order" action per alert that simulates generating a structured work order document (show it in a modal: work order number, priority, parts list, estimated labor hours, assigned technician placeholder)
- Filter tabs by severity (Critical / Warning / Info) and by status

## 8. Page 5 — AI Maintenance Assistant

- A chat-style interface (like a support/copilot chat) where the engineer can type natural-language questions such as "Why is engine 2 on AC-104 flagged?" and receive a simulated AI response
- Pre-seed the chat with 2–3 example exchanges already in the thread so the page doesn't look empty on load
- Hardcode a small set of canned responses keyed to a few example questions/keywords (e.g. mentions of "engine," "landing gear," "RUL," "cost savings") so the demo feels responsive without a real LLM call; for anything else, return a sensible generic fallback response
- Include a typing indicator animation before each simulated response appears
- Show suggested quick-prompt chips above the input (e.g. "Summarize today's critical alerts," "Which aircraft needs attention first?")

## 9. Page 6 — Fleet Analytics

- A dashboard of higher-level charts aimed at fleet managers: cost savings over time (line chart comparing predicted vs actual maintenance spend), AOG events prevented (bar chart by month), fleet-wide health score trend over the last 6 months (area chart), and a breakdown of failure types detected by category (pie or horizontal bar chart)
- Each chart should have a clear title, legend, and use the established color palette consistently

## 10. Page 7 — Architecture / About the System

- A visual, diagram-style page (not just text) recreating the AEGIS data flow: Aircraft Sensors → Edge AI → ML Models → Prediction Engine → Digital Twin → Dashboard/Work Orders, styled as connected stages/cards with arrows, matching the pitch deck's architecture slide
- A grid of the 4 AI models (LSTM, YOLOv11, Isolation Forest + XGBoost, Generative AI) each in its own card with an icon, name, and one-line purpose description
- A short "Why Edge AI" section with 5 icon+text callouts: Low Latency, Offline Inference, Bandwidth Efficiency, Resilience & Reliability, Data Privacy

## 11. Mock data requirements

- Generate a realistic mock dataset of at least 24 aircraft with varied tail numbers, aircraft types, health scores, alert counts, and subsystem telemetry
- Sensor time-series data should look organic (small random noise layered on a gentle trend), not perfectly linear or randomly jagged
- Health scores, RUL predictions, and confidence scores should be internally consistent (e.g. an aircraft with a critical alert should have a lower health score, not a high one)
- Put all mock data generation in a dedicated `src/data/mockData.ts` (or `.js`) file with clearly typed interfaces/exported functions, so it's easy to swap for a real API later

## 12. Quality bar and finishing touches

- No lorem ipsum, no placeholder "TODO" text, no broken links — every interactive element should do something
- Every page needs at least one chart, one data visualization, or one interactive element beyond plain text and tables — no page should feel like a static wall of text
- Add subtle entrance animations (fade/slide-in) as content loads on each page
- Add empty/loading states where relevant so the app doesn't feel static
- Ensure color contrast is accessible (no light gray text on light backgrounds, no low-contrast icons)
- Test that navigation between all pages works and state (like which aircraft is selected) persists correctly via routing
- Include a favicon and a browser tab title of "AEGIS — Predictive Aircraft Health"
- At the end, provide a short README explaining how to run the prototype locally (`npm install && npm run dev`)

Build this as a fully working, runnable project — not just isolated components. Once complete, list all the files you created and briefly summarize what's on each page.