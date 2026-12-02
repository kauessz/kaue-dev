import type { ProjectData } from './index'

const tracking: ProjectData = {
  slug: 'tracking',
  title: 'Tracking v2',
  tagline:
    'Cargo tracking platform for a coastal shipping carrier: nine operational data sources merged into one base, so each analyst sees their own inbox, container journeys, idle and rail legs without parallel spreadsheets.',
  type: 'LogTech · In production',
  status: 'live',
  problem:
    'The customer service team of a coastal shipping carrier follows thousands of containers across road, port, vessel and rail legs. The data lives in exports from several systems (TMS, BI reports, equipment stock, booking portal) plus the customer portfolio spreadsheets, and every analyst kept parallel sheets for delays, idle/detention and the rail leg. I work in that team. My first version (LogiTrack) proved the idea and cut operational rework by ~30%; v2 is a full rewrite to become the team’s single source of truth.',
  whatIBuilt: [
    'One operational base fed by 9 source formats (CSV, XLSX and HTML exports), with a guided import screen that shows which column was used for each field',
    'Per-analyst inbox: pickups and deliveries of their own customers, delay and occurrence filters, one-click customer reports and delay notices',
    'Container journey: booking → pickup → port → loading → discharge → delivery → empty return, marking each step as confirmed, inferred or predicted',
    'Idle / detention control: cases open and close from the daily equipment snapshot, with free time per booking and a weekly management view',
    'Rail module for origin and destination legs, plus vessel scheduling with cut-off deadlines and shipment readiness',
    'Management dashboards: on-time %, transit time, action-plan simulator, executive summary and CO₂ estimates',
    '5 roles with per-role and per-person permission overrides, in-app help center and invite-based access',
    'Privacy by design: driver ID is kept only for the gate list and deleted automatically after 7 days (LGPD)',
  ],
  technicalDecisions: [
    {
      decision: 'Spreadsheets are parsed in the browser, never uploaded',
      reason:
        'The raw files contain customer data and can have tens of thousands of rows. The browser reads them, detects the source and converts each row to a canonical internal format; the server only receives normalized records in parts of 1,000. Less sensitive data in transit, no upload limits on free hosting, and an interrupted import can be resumed.',
    },
    {
      decision: 'Adapters per source, columns found by name',
      reason:
        'Every source is converted by an adapter into the same internal types, so the rest of the system never knows the original layout. Columns are matched by name (with aliases the team can teach from the UI), never by position. When a system renames a column or the company swaps a tool, only the adapter changes.',
    },
    {
      decision: 'Idempotent imports with natural keys',
      reason:
        'Re-importing a file or a month updates instead of duplicating (programme number, booking number or a row hash, depending on the source), and data from an older file never overwrites a newer one. The team can import as often as they want without fear.',
    },
    {
      decision: 'Hand-written SQL on PostgreSQL, zero-cost stack',
      reason:
        'Business rules live in SQL views and functions next to the data, with 41 versioned migrations. Concurrency per source uses transaction-scoped advisory locks, because session locks get stuck behind Neon’s connection pooler. Everything runs on free tiers.',
    },
  ],
  challenges: [
    {
      challenge: 'The same customer has a different name in every system',
      solution:
        'A linking pipeline with clear priority: booking number first, then a learned alias table (manual mapping always wins), then a normalized canonical name. The system only learns an alias when every booking points to the same customer; ambiguous names go to a review queue. Measured on a full month of real data, 95% of road programmes were linked without human intervention.',
    },
    {
      challenge: 'Dates without time zone, and some that make no sense',
      solution:
        'All sources export Brasília time without an offset. Every date is stored with an explicit -03:00 and SQL uses America/Sao_Paulo, so nothing depends on the server time zone. Impossible dates coming from reports (year 1900 or 3035) become null instead of breaking timelines.',
    },
    {
      challenge: 'Testing with real data without leaking it',
      solution:
        '~155 automated tests (Vitest) cover parsing, linking, idle, rail and permissions. Tests that need real exports read them from a local folder that is never versioned and skip when it is missing; an end-to-end test rebuilds a disposable database from scratch. The screenshots here use fictional data.',
    },
  ],
  stack: [
    { category: 'Frontend', items: ['Next.js 16', 'React 19', 'TypeScript (strict)', 'Server Actions'] },
    { category: 'Data', items: ['PostgreSQL 16', 'Neon', 'pg (hand-written SQL)', '41 migrations'] },
    { category: 'Import', items: ['read-excel-file', 'PapaParse', 'node-html-parser', 'Zod'] },
    { category: 'Quality & ops', items: ['Vitest (~155 tests)', 'Vercel Cron', 'LGPD retention'] },
  ],
  screenshots: [
    '/screenshots/tracking/01-jornada-container.png',
    '/screenshots/tracking/02-painel.png',
    '/screenshots/tracking/03-caixa.png',
    '/screenshots/tracking/04-executivo.png',
    '/screenshots/tracking/05-idle-gerencial.png',
    '/screenshots/tracking/06-idle.png',
    '/screenshots/tracking/07-bookings.png',
    '/screenshots/tracking/08-importacoes.png',
  ],
}

export default tracking
