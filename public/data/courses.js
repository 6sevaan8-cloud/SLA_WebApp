/**
 * SLA COURSES REGISTRY (Single Source of Truth)
 * ============================================================================
 * How to add a new course (or activate a "Coming Soon" course):
 *   1. Copy one object block below and paste it into `SLA_COURSES`.
 *   2. Fill in `code` (e.g. 'LOG105' -> automatically creates `/log105`),
 *      `active` (`true` = Live Now, `false` = Coming Soon),
 *      `track` (used automatically to build filter tabs on the landing page),
 *      `title`, `titleAr`, `desc`, `highlights`, and `keywords` (for easy search).
 *   3. Save! No edits are needed in `index.html`, `firebase.json`, or `views-home.js`.
 */

export const SLA_COURSES = [
  {
    code: 'AIS215',
    active: true,
    rosterLocked: true,
    grouping: 'major',
    majorCode: 'AISC',
    icon: '🚛',
    accent: 'cyan',
    track: 'AI & Supply Chain',
    trackIcon: '🤖',
    term: 'Term 1 • 22 Lessons',
    title: 'AI & Automation in Supply Chains',
    titleAr: 'الذكاء الاصطناعي والأتمتة في سلاسل الإمداد',
    desc: '22 live lessons, 100-truck tests, team clue cards, 10-round class games, 150Q study hub, and 20-mark team project.',
    highlights: ['22 Live Lessons', '150Q Study Hub', 'Arabic Word Help', 'Team Project'],
    keywords: ['ai', 'automation', 'supply chain', 'logistics', 'zatca', 'bots', 'rpa', 'jeddah', 'smart']
  },
  {
    code: 'ENG101',
    active: true,
    rosterLocked: true,
    grouping: 'cohort',
    icon: '🗣️',
    accent: 'teal',
    track: 'English',
    trackIcon: '🗣️',
    term: 'Term 1 • 32 Lessons',
    title: 'General English',
    titleAr: 'اللغة الإنجليزية العامة',
    desc: '32 live lessons covering workplace English speaking, listening audio, team clue cards, 150Q study hub, and 20-mark project.',
    highlights: ['32 Live Lessons', '150Q Study Hub', 'Arabic Word Help', 'Audio + Project'],
    keywords: ['english', 'general english', 'speaking', 'listening', 'grammar', 'vocabulary', 'workplace']
  },
  {
    code: 'ENG201',
    active: true,
    rosterLocked: true,
    grouping: 'cohort',
    icon: '📝',
    accent: 'purple',
    track: 'English',
    trackIcon: '🗣️',
    term: 'Term 1 • 22 Lessons',
    title: 'Technical English',
    titleAr: 'اللغة الإنجليزية التقنية',
    desc: '22 live lessons for logistics emails, shift handover notes, Incoterms, trade documents, 150Q study hub, and 20-mark project.',
    highlights: ['22 Live Lessons', '150Q Study Hub', 'Arabic Word Help', 'Audio + Project'],
    keywords: ['english', 'technical english', 'emails', 'reports', 'handover', 'writing', 'logistics']
  },
  {
    code: 'FTO211',
    active: true,
    rosterLocked: true,
    grouping: 'cohort',
    icon: '🚢',
    accent: 'cyan',
    track: 'Freight & Transport',
    trackIcon: '🚢',
    term: 'Term 1 • 22 Lessons',
    title: 'Freight Transport Operations',
    titleAr: 'إدارة نقل البضائع',
    expectedCohortSize: '9–20 trainees / class',
    desc: '22 live lessons on freight modes, route planning, TMS, Incoterms, customs, cost formulas, cargo insurance, and green logistics.',
    highlights: ['22 Live Lessons', 'Dispatch Desk Lab', '150Q Study Hub', 'Team Project'],
    keywords: ['freight', 'transport', 'fto211', 'incoterms', 'customs', 'road', 'rail', 'sea', 'air', 'tms', 'cargo']
  },
  {
    code: 'HSE215',
    active: true,
    rosterLocked: true,
    grouping: 'major',
    majorCode: 'HSE',
    icon: '🛡️',
    accent: 'warn',
    track: 'Health & Safety',
    trackIcon: '🦺',
    term: 'Term 1 • 22 Lessons (2/week)',
    title: 'Health, Safety, and Environment',
    titleAr: 'الصحة والسلامة والبيئة',
    expectedCohortSize: '1 trainee (Solo Coaching Ready)',
    desc: '22 live lessons covering ISO 45001, PTW, LOTO, COSHH, LTIR/TRIR KPIs, ISO 14001 ESG, 150Q study hub, and Junior HSE Consultant Project.',
    highlights: ['22 Live Lessons', 'HSE Control Room', '150Q Study Hub', 'Solo & Team Ready'],
    keywords: ['hse', 'hse215', 'health', 'safety', 'environment', 'iso 14001', 'iso 45001', 'ptw', 'loto', 'coshh', 'esg', 'ltir', 'trir', 'audit']
  },
  {
    code: 'OHS113',
    active: true,
    rosterLocked: true,
    grouping: 'cohort',
    icon: '🦺',
    accent: 'warn',
    track: 'Health & Safety',
    trackIcon: '🦺',
    term: 'Term 1 • 11 Lessons',
    title: 'Occupational Health & Safety',
    titleAr: 'الصحة والسلامة المهنية',
    desc: '11 live lessons on warehouse safety, 5x5 risk matrix, PPE, fire safety, 5-Whys CAPA, 150Q study hub, and 20-mark project.',
    highlights: ['11 Live Lessons', '150Q Study Hub', 'Arabic Word Help', 'Audio + Project'],
    keywords: ['safety', 'health', 'ohs', 'ppe', 'warehouse', 'hazard', 'forklift', 'emergency', 'helmet']
  },
  {
    code: 'RLO214',
    active: true,
    rosterLocked: true,
    grouping: 'cohort',
    icon: '🦾',
    accent: 'purple',
    track: 'Robotics & Automation',
    trackIcon: '🦾',
    term: 'Term 1 • 22 Lessons',
    title: 'Robotics and Logistics Operations',
    titleAr: 'الروبوتات والعمليات اللوجستية',
    expectedCohortSize: '9–20 trainees / class',
    desc: '22 live lessons on forklifts, STS/RTG cranes, AGVs, AMRs, AS/RS, drones, RFID tracking, robotics ROI, and safety interlocks.',
    highlights: ['22 Live Lessons', 'Robot Floor Lab', '150Q Study Hub', 'Team Project'],
    keywords: ['robotics', 'rlo214', 'agv', 'amr', 'asrs', 'forklift', 'crane', 'sts', 'rtg', 'drone', 'rfid', 'warehouse']
  },
  {
    code: 'SCM215',
    active: true,
    rosterLocked: true,
    grouping: 'major',
    majorCode: 'LSCM',
    icon: '🌐',
    accent: 'teal',
    track: 'Supply Chain',
    trackIcon: '🌐',
    term: 'Term 1 • 22 Lessons',
    title: 'Logistics Supply Chain Management',
    titleAr: 'تخصص في اللوجستيات وإدارة سلسلة التوريد',
    expectedCohortSize: '10–12 trainees (Major Seminar)',
    desc: '22 live lessons on SCOR, SRM/CRM, network design, Lean & Six Sigma, digital tools, KPIs, risk resilience, and Vision 2030 ESG.',
    highlights: ['22 Live Lessons', 'Boardroom Lab', '150Q Study Hub', 'Capstone Project'],
    keywords: ['scm215', 'lscm215', 'supply chain', 'scor', 'lean', 'six sigma', 'kpi', 'esg', 'vision 2030', 'srm', 'crm', 'resilience']
  },
  {
    code: 'SSK103',
    active: true,
    rosterLocked: true,
    grouping: 'cohort',
    icon: '🤝',
    accent: 'ok',
    track: 'Workplace Skills',
    trackIcon: '🤝',
    term: 'Term 1 • 22 Lessons',
    title: 'Soft Skills',
    titleAr: 'المهارات الشخصية والعملية',
    desc: '22 live lessons on teamwork, time planning, customer care, conflict resolution, 150Q study hub, and 20-mark project.',
    highlights: ['22 Live Lessons', '150Q Study Hub', 'Arabic Word Help', 'Audio + Project'],
    keywords: ['soft skills', 'teamwork', 'time management', 'communication', 'customer', 'workplace', 'career']
  }
];

export const SLA_MAJORS = [
  {
    code: 'AISC',
    courseCode: 'AIS215',
    active: true,
    name: 'Artificial Intelligence & Automation in Supply Chains',
    aliases: ['aisc', 'ais215', 'ai', 'ai automation', 'artificial intelligence']
  },
  {
    code: 'ECLM',
    courseCode: 'ECL215',
    active: false,
    name: 'E-Commerce & Last Mile Operation',
    aliases: ['eclm', 'ecl215', 'ecommerce', 'e commerce', 'last mile']
  },
  {
    code: 'FOCL',
    courseCode: 'FFC215',
    active: false,
    name: 'Freight Forwarding & Customs Clearance',
    aliases: ['focl', 'ffc215', 'freight forwarding', 'customs clearance', 'customs']
  },
  {
    code: 'HSE',
    courseCode: 'HSE215',
    active: true,
    name: 'Health, Safety, and Environment',
    aliases: ['hse', 'hse215', 'ehs', 'health safety and environment', 'health safety environment']
  },
  {
    code: 'LSCE',
    courseCode: 'LSC215',
    active: false,
    name: 'Logistics Sales and Customer Excellence',
    aliases: ['lsce', 'lsc215', 'logistics sales', 'customer excellence']
  },
  {
    code: 'LSCM',
    courseCode: 'SCM215',
    active: true,
    name: 'Logistics & Supply Chain Management',
    aliases: ['lscm', 'scm', 'scm215', 'lscm215', 'supply chain management']
  },
  {
    code: 'PRM',
    courseCode: 'PRM215',
    active: false,
    name: 'Procurement Management',
    aliases: ['prm', 'prm215', 'procurement', 'procurement management']
  },
  {
    code: 'WHIM',
    courseCode: 'WIM215',
    active: false,
    name: 'Warehouse & Inventory Management',
    aliases: ['whim', 'wim215', 'warehouse', 'inventory management', 'warehouse inventory']
  }
];

export function resolveMajor(raw) {
  const cleaned = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return null;
  const compact = cleaned.replace(/\s+/g, '');

  // 1. Exact major code, *215 course code, or exact alias
  for (const m of SLA_MAJORS) {
    if (compact === m.code.toLowerCase() || compact === m.courseCode.toLowerCase()) return m;
    if (m.aliases.some((a) => cleaned === a || compact === a.replace(/\s+/g, ''))) return m;
  }

  // 2. Unambiguous diploma title keywords
  if (cleaned.includes('artificial intelligence') || cleaned.includes('automation')) {
    return SLA_MAJORS.find((m) => m.code === 'AISC') || null;
  }
  if (cleaned.includes('e commerce') || cleaned.includes('ecommerce') || cleaned.includes('last mile')) {
    return SLA_MAJORS.find((m) => m.code === 'ECLM') || null;
  }
  if (cleaned.includes('freight forwarding') || cleaned.includes('customs')) {
    return SLA_MAJORS.find((m) => m.code === 'FOCL') || null;
  }
  if (cleaned.includes('health') && cleaned.includes('safety')) {
    return SLA_MAJORS.find((m) => m.code === 'HSE') || null;
  }
  if (cleaned.includes('logistics sales') || cleaned.includes('customer excellence')) {
    return SLA_MAJORS.find((m) => m.code === 'LSCE') || null;
  }
  if (cleaned.includes('procurement')) {
    return SLA_MAJORS.find((m) => m.code === 'PRM') || null;
  }
  if (cleaned.includes('warehouse') || cleaned.includes('inventory')) {
    return SLA_MAJORS.find((m) => m.code === 'WHIM') || null;
  }
  if (cleaned.includes('supply chain management')) {
    return SLA_MAJORS.find((m) => m.code === 'LSCM') || null;
  }
  return null;
}

export function findCourseByCode(code) {
  const clean = String(code || '').trim().toUpperCase();
  return SLA_COURSES.find((c) => c.code.toUpperCase() === clean) || null;
}

export function getCourseTracks() {
  const map = new Map();
  for (const c of SLA_COURSES) {
    if (c.track && !map.has(c.track)) {
      map.set(c.track, { name: c.track, icon: c.trackIcon || '📘' });
    }
  }
  return Array.from(map.values());
}
