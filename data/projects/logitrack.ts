import type { ProjectData } from './index'

const logitrack: ProjectData = {
  slug: 'logitrack',
  title: 'LogiTrack',
  tagline:
    'Cargo tracking system for multimodal operations — port, rail and road legs in one place. Built from inside the operation, adopted by the team, ~30% less operational rework.',
  type: 'LogTech · In production',
  status: 'live',
  problem:
    'In multimodal cargo flows the rail leg is the blind spot. A container can move from a port terminal to a rail line and on to an inland terminal, while its status is spread across CSV exports from road tracking, Excel reports from the carrier’s operational systems and recurring email reports. The customer service team had to reconcile all of it by hand to answer a simple question: where is my cargo? I worked in that team, so I built the tool we were missing.',
  whatIBuilt: [
    'Full-stack tracking system adopted by the customer service operation of a coastal shipping carrier',
    'Rail module giving visibility to the rail leg of door-to-door and rail-only shipments',
    'Data ingestion from CSV road-tracking exports and Excel operational reports into a single view',
    'Analytics module with operational indicators for the team and management',
    'Customer portal so clients can follow their own shipments',
    'Admin module for users and access, with authentication via Firebase Auth',
    'Result: ~30% reduction in operational rework',
  ],
  technicalDecisions: [],
  challenges: [],
  stack: [
    { category: 'Backend', items: ['Node.js', 'Express.js'] },
    { category: 'Data', items: ['Supabase', 'PostgreSQL'] },
    { category: 'Auth', items: ['Firebase Auth'] },
    { category: 'Frontend', items: ['JavaScript'] },
  ],
  screenshots: [],
}

export default logitrack
