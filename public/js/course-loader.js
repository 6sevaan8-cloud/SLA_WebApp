/**
 * Dynamic Multi-Course Bundle Loader for slaksa.web.app
 * Loads only the active course's curriculum, 150Q study hub, and teacher pocket
 * on demand, caches bundles in memory, and exposes synchronous getters for views.
 */

const CACHE = new Map();
let activeCode = null;

const DEFAULT_AIS215_TOOLS = [
  'IoT Sensor + Roaming eSIM',
  'RFID / Smart Gate Reader',
  'Control Tower Live Screen',
  'Digital Twin Virtual Test',
  'Computer Vision Camera + QC Bin',
  'Data Wrangling & Clean Table',
  'Loop + Boolean If/Else Rule',
  'Supervised ML / Risk Score',
  'Generative AI Summary / Extract',
  'RPA Software Bot (Screen Copy)',
  'No-Code Drag-and-Drop Flow',
  'Direct API System Bridge',
  'ETL + BI Threshold Auto-Alert',
  'Intelligent AI Demand Forecast',
  'Human-in-the-Loop Manager Gate'
];

export async function loadCourseBundle(courseCode) {
  const code = String(courseCode || 'AIS215').trim().toUpperCase();
  if (CACHE.has(code)) {
    activeCode = code;
    return CACHE.get(code);
  }

  const base = code === 'AIS215' ? '../data' : `../data/${code.toLowerCase()}`;
  const [curMod, hubMod, pocketMod] = await Promise.all([
    import(`${base}/curriculum.js?v=23`),
    import(`${base}/study_hub.js?v=23`),
    import(`${base}/teacher_pocket.js?v=23`)
  ]);

  const bundle = {
    code,
    curriculum: curMod.CURRICULUM,
    studyUnits: hubMod.STUDY_UNITS || [],
    offlineUnitAr: hubMod.OFFLINE_UNIT_AR || {},
    practice150Q: hubMod.PRACTICE_150Q || [],
    teacherPocket: pocketMod.TEACHER_POCKET || {}
  };

  CACHE.set(code, bundle);
  activeCode = code;
  return bundle;
}

export function isCourseLoaded(courseCode) {
  const code = String(courseCode || '').trim().toUpperCase();
  return CACHE.has(code);
}

export function getActiveCourseCode() {
  return activeCode;
}

export function getActiveBundle() {
  return activeCode ? CACHE.get(activeCode) || null : null;
}

export function getCurriculum() {
  return getActiveBundle()?.curriculum || null;
}

export function getStudyUnits() {
  return getActiveBundle()?.studyUnits || [];
}

export function getOfflineUnitAr() {
  return getActiveBundle()?.offlineUnitAr || {};
}

export function getPractice150Q() {
  return getActiveBundle()?.practice150Q || [];
}

export function getTeacherPocket() {
  return getActiveBundle()?.teacherPocket || {};
}

export function getProjectTools() {
  const cur = getCurriculum();
  if (Array.isArray(cur?.projectTools) && cur.projectTools.length) return cur.projectTools;
  return DEFAULT_AIS215_TOOLS;
}

export function getStudyGuidePdf() {
  const cur = getCurriculum();
  if (cur && Object.prototype.hasOwnProperty.call(cur, 'studyGuidePdf')) {
    return cur.studyGuidePdf || '';
  }
  const code = getActiveCourseCode() || 'AIS215';
  return `assets/docs/${code}_Student_Study_Guide.pdf`;
}

export function getPracticeStatKey(qId, courseCode = getActiveCourseCode()) {
  const code = String(courseCode || 'AIS215').trim().toUpperCase();
  return code === 'AIS215' ? String(qId) : `${code}__${qId}`;
}

export function setActiveCourseCode(courseCode) {
  const code = String(courseCode || '').trim().toUpperCase();
  if (CACHE.has(code)) activeCode = code;
}
