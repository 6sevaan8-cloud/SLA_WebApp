import { SLA_COURSES, findCourseByCode } from '../data/courses.js?v=259';
import {
  loadCourseBundle,
  isCourseLoaded,
  getCurriculum,
  getTeacherPocket,
  getPractice150Q,
  getProjectTools,
  getPracticeStatKey
} from './course-loader.js?v=59';
import {
  filterCourses,
  renderRootLoginHtml,
  renderCourseCardsHtml,
  renderHomeLandingHtml,
  renderCoursePlaceholderHtml
} from './views-home.js?v=259';
import {
  makeCohortId,
  parseBulkRosterText,
  resolveSingleStudentInput,
  summarizeParsedRoster,
  renderRosterManagerHtml
} from './views-roster.js?v=259';
import { renderTeacherPaperHubHtml } from './views-paper.js?v=59';
import { renderAdminPanelHtml } from './views-admin.js?v=259';
import { loadAllExtraStudyData, getStepData, getLogiData, getIeltsData } from './extra-study-loader.js?v=59';
import { renderExtraStudyHubHtml } from './views-extra-study.js?v=59';
import {
  buildSpeedPairsMixer,
  buildHalfMatchMixer,
  buildFindSomeoneBingoMixer,
  buildWordBombMixer,
  buildUnlimitedPracticeSet,
  buildSinglePointDrill,
  buildOnlineMockExam
} from './mixer-engine.js?v=59';
import {
  auth,
  db,
  TEACHER_EMAIL,
  onAuthStateChanged,
  signOut,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  onSnapshot,
  getDocs,
  writeBatch,
  arrayUnion,
  arrayRemove,
  serverTimestamp,
  studentLoginOrRegister,
  slaRosterStudentAuth,
  checkCourseRosterEnrollment,
  findAllStudentEnrollments,
  checkSubstituteTeacher,
  checkStaffAccount,
  resendStudentVerification,
  refreshEmailVerificationStatus,
  teacherGoogleLogin,
  guestQuickDemoLogin,
  playTone,
  toggleSound,
  isSoundEnabled
} from './firebase-config.js?v=59';
import { buildDynamicJigsawPods, buildHealedPodPayload, mergeRolesForSeat } from './jigsaw-engine.js';
import { ARENA_MODES, buildArenaDeck, buildPublicQuestionPrompt, scoreArenaRound } from './arena-engine.js';
import {
  esc,
  getShiftPhases,
  getStageSlideRange,
  renderCorridorBannerHtml,
  renderTeacherCommandPanelHtml,
  renderLiveMixerOverlayHtml,
  renderPhase1BriefingHtml,
  renderPhase2SimulatorHtml,
  renderPhase3JigsawHtml,
  renderPhase4DeliverableHtml,
  renderPhase5ArenaHtml,
  renderArcadeHtml
} from './views-shift.js?v=59';
import { renderStudyHubHtml, renderProjectStudioHtml } from './views-study-project.js?v=59';
import {
  renderExtraTimePanelHtml,
  renderExtraTimeBoardCardHtml,
  renderExtraTimePrintSheetHtml,
  buildExtraTimeBoardPayload
} from './views-extra-time.js?v=59';
import { renderMobileRemoteHtml, renderProjectorViewHtml, renderProjectorBarHtml, renderProjectorOverlayHtml, renderProjectorAudioDockHtml, isBoardAudioOpen } from './views-teacher-mobile.js?v=59';
import {
  buildCollabPresets,
  cleanCollabText,
  aggregateCollabResponses
} from './collab-engine.js?v=59';
import { renderStudentCollabOverlayHtml } from './views-collab.js?v=59';

const PHASE_ORDER = { BRIEFING: 1, SIMULATOR: 2, JIGSAW: 3, DELIVERABLE: 4, ARENA: 5 };
let autoUnlockTickTimer = null;

function formatRiyadhClock(isoOrMs) {
  const ms = typeof isoOrMs === 'number' ? isoOrMs : Date.parse(isoOrMs);
  if (!Number.isFinite(ms)) return '';
  const d = new Date(ms + 3 * 3600 * 1000);
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function computeAutoUnlock(ramadanMode = false, nowMs = Date.now()) {
  const r = new Date(nowMs + 3 * 3600 * 1000);
  const day = r.getUTCDay(); // 0=Sun..4=Thu in Saudi Arabia
  const mins = r.getUTCHours() * 60 + r.getUTCMinutes();
  let unlockMs;
  let slotNote = '';

  if (!ramadanMode && day >= 0 && day <= 4 && mins < 870) {
    // SLA Jeddah Campus Sun-Thu official slots: 08:30-10:00, 10:30-12:00, 13:00-14:30 (+5 min buffer)
    let targetMins = 875; // 14:35
    slotNote = 'Period 3 end';
    if (mins < 600) {
      targetMins = 605; // 10:05
      slotNote = 'Period 1 end';
    } else if (mins < 720) {
      targetMins = 725; // 12:05
      slotNote = 'Period 2 end';
    }
    const baseUtcMidnight = Date.UTC(r.getUTCFullYear(), r.getUTCMonth(), r.getUTCDate()) - 3 * 3600 * 1000;
    unlockMs = baseUtcMidnight + targetMins * 60 * 1000;
    // If very close to end (< 15 min left), grant at least +30 min
    if (unlockMs - nowMs < 15 * 60 * 1000) {
      unlockMs = nowMs + 30 * 60 * 1000;
      slotNote = '30 min grace';
    }
  } else {
    const durMins = ramadanMode ? 65 : 95;
    unlockMs = nowMs + durMins * 60 * 1000;
    slotNote = `${durMins} min timer`;
  }

  const clock = formatRiyadhClock(unlockMs);
  return {
    autoUnlockAt: new Date(unlockMs).toISOString(),
    autoUnlockClock: clock,
    autoUnlockLabel: `Auto-unlocks ${clock} (${slotNote})`
  };
}

function isRoomAutoUnlocked(roomDoc) {
  if (!roomDoc || !roomDoc.autoUnlockAt) return false;
  const t = Date.parse(roomDoc.autoUnlockAt);
  return Number.isFinite(t) && Date.now() >= t;
}

function getCur() {
  return getCurriculum() || { courseCode: state.activeCourse || 'AIS215', sessions: [], glossary: {}, languages: [['ar', 'العربية (Arabic)']], projectScenarios: [], arcade: { beltRush: [], mythBlitz: [], hubRescue: [] } };
}

function getCorridorDocId() {
  const code = String(state.activeCourse || 'AIS215').toUpperCase();
  const cohortId = !state.isTeacher
    ? state.rosterEnrollment?.cohortId || state.userProfile?.cohortId || ''
    : state.activeCohortId || '';
  const cleanCohort = String(cohortId || '').replace(/[^a-zA-Z0-9_-]/g, '').toLowerCase();
  if (cleanCohort) return `${code.toLowerCase()}__${cleanCohort}`;
  return code === 'AIS215' ? 'global' : code.toLowerCase();
}

function capPracticeStatsForFirestore(statsObj) {
  const entries = Object.entries(statsObj || {});
  if (entries.length <= 280) return statsObj;
  return Object.fromEntries(entries.slice(entries.length - 280));
}

function getMaxUnlockedSessionIdx() {
  const cur = getCur();
  if (state.isTeacher) return Math.max(0, cur.sessions.length - 1);
  const fromCorridor = typeof state.corridorDoc?.maxUnlockedIdx === 'number' ? state.corridorDoc.maxUnlockedIdx : 0;
  let roomIdx = -1;
  if (state.roomDoc?.sessionCode) {
    roomIdx = cur.sessions.findIndex((s) => s.code === state.roomDoc.sessionCode);
  }
  return Math.max(0, fromCorridor, roomIdx);
}

function getMaxUnlockedPhaseNum() {
  if (state.isTeacher) return 5;
  if (!state.roomDoc || isRoomAutoUnlocked(state.roomDoc)) {
    // Outside a live room (or after timetable auto-unlock): allow reviewing Phases 1-5
    return 5;
  }
  if (state.roomDoc.strictLock === false) return 5;
  const curNum = PHASE_ORDER[state.roomDoc.phase] || 1;
  const maxNum = Number(state.roomDoc.maxUnlockedPhase || curNum);
  return Math.max(curNum, maxNum);
}

function isStudentLockedToLiveRoomSession() {
  return !state.isTeacher && !!state.roomDoc && state.roomDoc.strictLock !== false && !isRoomAutoUnlocked(state.roomDoc);
}

const LOCAL_CACHE_KEY = 'ais215_jan27_local_v1';
const savedLocal = (() => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_CACHE_KEY) || '{}');
  } catch (_) {
    return {};
  }
})();

function detectCourseFromUrlPath() {
  const seg = (window.location.pathname || '')
    .replace(/^\/+|\/+$/g, '')
    .split('/')[0]
    .toUpperCase();
  if (!seg) return null;
  const hit = findCourseByCode(seg);
  return hit ? hit.code : null;
}

function detectExtraStudyFromUrlPath() {
  const seg = String(window.location.pathname || '')
    .replace(/^\/+|\/+$/g, '')
    .split('/')[0]
    .toLowerCase();
  return seg === 'extra-study';
}

const urlRoomParam = new URLSearchParams(window.location.search).get('room')?.toUpperCase() || '';
const initialExtraStudyOpen = detectExtraStudyFromUrlPath();
const initialPathCourse = initialExtraStudyOpen ? null : detectCourseFromUrlPath();
const initialActiveCourse =
  initialPathCourse || (urlRoomParam ? SLA_COURSES.find((c) => c.active)?.code || 'AIS215' : null);

const state = {
  authReady: false,
  user: null,
  isTeacher: false,
  isAdmin: false,
  isMainTeacher: false,
  isSubstitute: false,
  teacherCourses: [],
  staffList: [],
  adminViewOpen: false,
  adminTab: 'STAFF', // 'STAFF' | 'STUDENTS'
  adminBusy: false,
  adminRolePick: 'teacher',
  adminMsg: '',
  adminMsgErr: false,
  adminAllStudents: [],
  adminAllCohorts: [],
  adminStudentSearch: '',
  adminStudentCourseFilter: 'ALL',
  adminStudentCohortFilter: 'ALL',
  adminStudentMajorFilter: 'ALL',
  extraStudyOpen: initialExtraStudyOpen,
  collabLocal: { roundId: 0, anon: true, col: 0, entries: [], echoIds: [], choice: -1, xy: null },
  collabPendingList: [],
  collabTeacherAuthors: {},
  activeGlossary: [],
  extraStudyLoading: false,
  extraStudyTab: 'STEP',
  extraShowAr: true,
  extraStepUnit: 0,
  extraStepStage: 'RULES',
  extraStepCheatOpen: false,
  extraStepState: {},
  extraLogiSub: 'UNITS',
  extraLogiUnitId: '',
  extraLogiQIdx: 0,
  extraLogiState: {},
  extraLogiRpId: '',
  extraLogiRpState: {},
  extraIeltsSub: 'LISTENING',
  extraIeltsState: {},
  extraStudyProfile: null,
  extraStudyAllStudents: [],
  extraTrackerLoading: false,
  extraTeacherSearch: '',
  extraTeacherCohort: 'ALL',
  extraTeacherSelectedUid: '',
  extraWsMode: 'WORKSHEET',
  extraWsModules: [],
  extraWsNote: '',
  extraStudyBanner: '',
  extraStudyBannerErr: false,
  localSandboxTeacher: false,
  substitutesList: [],
  subMsg: '',
  subMsgErr: false,
  userProfile: null,
  authTab: 'STUDENT', // 'STUDENT' | 'FIRST_TIME' | 'TEACHER'
  studentAuthSubTab: 'SIGN_IN', // 'SIGN_IN' | 'ACTIVATE' (used on rosterLocked courses)
  authError: '',
  authBusy: false,

  // Cohort & Preloaded Roster State
  rosterEnrollment: null,
  rosterChecking: false,
  studentEnrollments: [],
  enrollmentsLoading: false,
  rosterMsg: '',
  rosterMsgErr: false,
  cohortsList: [],
  rosterStudents: [],
  activeCohortByCourse: savedLocal.activeCohortByCourse || {},
  activeCohortId: savedLocal.activeCohortByCourse?.[initialActiveCourse] || '',

  activeCourse: initialActiveCourse, // null = SLA Course Hub Landing Page (/)
  courseLoading: false,
  courseLoadError: '',
  courseSearch: '',
  courseStatusFilter: 'ALL', // 'ALL' | 'LIVE' | 'SOON'
  courseTrackFilter: 'ALL',
  mainTab: 'SHIFT', // 'SHIFT' | 'STUDY' | 'PROJECT' | 'ARCADE'
  sessionIdxByCourse: savedLocal.sessionIdxByCourse || {},
  sessionIdx: savedLocal.sessionIdxByCourse?.[initialActiveCourse] ?? savedLocal.sessionIdx ?? 0,
  activePhase: 'BRIEFING',
  scale: savedLocal.scale || 1,
  glossLang: savedLocal.glossLang || 'ar',

  // Persistent 22-Session Corridor Digital Twin
  corridorDoc: null,

  // Live Classroom Room State (ignore stale saved Room Codes so another course never hijacks!)
  activeRoomCode: new URLSearchParams(window.location.search).get('room')?.toUpperCase() || '',
  roomDoc: null,
  presenceList: [],
  onlineStudents: [],
  allPods: [],
  myPod: null,
  deliverablesList: [],
  showRosterDrawer: true,
  teacherViewMode: window.innerWidth <= 860 ? 'MOBILE' : 'PROJECTOR', // 'MOBILE' | 'PROJECTOR'
  localBoardMode: 'SLIDES',
  localBoardAudioOpen: false,
  smartboardAudioSpeed: 1.0,
  studentPreviewMode: false,
  remoteTab: 'REMOTE', // 'REMOTE' | 'PROGRESS' | 'LESSON' | 'SOCRATIC' | 'EXTRA'
  extraTimeSubTab: 'QUESTIONS', // 'QUESTIONS' | 'ROLEPLAY' | 'SPOT_LIES' | 'WYR' | 'BUILD'
  localProjectedExtraTime: null,
  remoteProgressFilter: 'ALL',
  openTeacherRooms: [],

  // Arena Host & Client State
  arenaDeck: [],
  arenaScoresMap: {},
  arenaStreaksMap: {},
  arenaRoundAnswers: [],
  currentRoundAnswerCount: 0,
  myArenaTaps: {},
  arenaQuestionOpenedLocalMs: Date.now(),
  arenaSecondsLeft: 20,
  soloArena: null,

  // Interactive Widgets & Simulators
  localUi: {},
  labState: savedLocal.labState || {},
  simChoices: savedLocal.simChoices || {},
  simResults: savedLocal.simResults || {},
  ticketDrafts: savedLocal.ticketDrafts || {},
  ticketRulePick: savedLocal.ticketRulePick || {},
  ticketSubmitted: savedLocal.ticketSubmitted || {},

  // Day-1 Study Hub & 150Q State
  studySubTab: 'EXAM', // 'EXAM' | 'RECORD'
  studyHistory: Array.isArray(savedLocal.studyHistory) ? savedLocal.studyHistory : [],
  liveRunId: '',
  privateWorkBackup: null,
  paperFilterScope: 'CURRENT', // 'CURRENT' | 'ALL'
  paperFilterCat: 'ALL',
  studyFilter: {
    exam: 'ALL',
    unit: 'ALL',
    qType: 'ALL',
    status: 'ALL',
    search: '',
    showUnits: true,
    showArabic: true,
    limit: 25
  },
  writtenPracticeDrafts: {},
  studyReveal: {},

  // 20-Mark Project Studio State
  activeProject: null,
  allProjects: [],

  // Unwind Arcade State
  arcade: { active: null, pool: [], idx: 0, score: 0, streak: 0, lives: 3, time: 60, picked: null, over: false, msg: '' },

  // Live Class Mixer, EFL Builder, Unlimited Practice & Online Mock Exam State
  mixerLocal: { halfMatched: false, halfErr: '', bingoCells: {}, bingoErr: '' },
  audioSpeed: 1.0,
  builderState: {},
  unlimitedSet: null,
  unlimitedPicks: {},
  unlimitedScope: 'COURSE',
  unlimitedLessonCode: '',
  unlimitedPointIdx: null,
  unlimitedRound: 0,
  lastSyncedUnlimitedKey: '',
  focusPointIdx: {},
  focusDrill: {},
  pointMastery: savedLocal.pointMastery || {},
  mockExam: null
};

let mockTickTimer = null;

let unsubCorridor = null;
let unsubUser = null;
let unsubRoom = null;
let unsubTeacherPresence = null;
let unsubTeacherPods = null;
let unsubTeacherDeliverables = null;
let unsubTeacherArenaAnswers = null;
let unsubTeacherCollab = null;
let collabResponsesRaw = [];
let collabFlushTimer = null;
let collabResortTimer = null;
let collabLastResortMs = 0;
let collabLastMatrixWriteMs = 0;
const MY_TAB_ID = `t_${Math.random().toString(36).slice(2, 9)}_${Date.now().toString(36).slice(-4)}`;
let unsubStudentPod = null;
let unsubProject = null;
let heartbeatTimer = null;
let arenaTickTimer = null;
let arcadeTickTimer = null;
let showcaseTimer = null;

function persistLocal() {
  try {
    const src = state.privateWorkBackup || {
      labState: state.labState,
      simChoices: state.simChoices,
      simResults: state.simResults,
      ticketDrafts: state.ticketDrafts,
      ticketRulePick: state.ticketRulePick,
      ticketSubmitted: state.ticketSubmitted
    };
    localStorage.setItem(
      LOCAL_CACHE_KEY,
      JSON.stringify({
        activeCourse: state.activeCourse,
        sessionIdx: state.sessionIdx,
        sessionIdxByCourse: state.sessionIdxByCourse,
        activeCohortByCourse: state.activeCohortByCourse,
        scale: state.scale,
        glossLang: state.glossLang,
        activeRoomCode: state.activeRoomCode,
        studyHistory: (state.studyHistory || []).slice(-120),
        pointMastery: state.pointMastery || {},
        labState: src.labState,
        simChoices: src.simChoices,
        simResults: src.simResults,
        ticketDrafts: src.ticketDrafts,
        ticketRulePick: src.ticketRulePick,
        ticketSubmitted: src.ticketSubmitted
      })
    );
  } catch (_) {}
}

function syncTeacherStudyStateToRoom() {
  if (!state.isTeacher || !state.roomDoc?.isOpen || !state.activeRoomCode) return;
  updateDoc(doc(db, 'rooms', state.activeRoomCode), {
    activeTab: ['SHIFT', 'STUDY', 'PROJECT', 'ARCADE'].includes(state.mainTab) ? state.mainTab : 'SHIFT',
    studySubTab: state.studySubTab || 'EXAM',
    unlimitedScope: state.unlimitedScope || 'COURSE',
    unlimitedLessonCode: state.unlimitedLessonCode || '',
    unlimitedPointIdx: typeof state.unlimitedPointIdx === 'number' ? state.unlimitedPointIdx : null,
    updatedAt: new Date().toISOString()
  }).catch(() => {});
}

function recordStudyAttempt(entry) {
  const rec = {
    courseCode: String(state.activeCourse || 'AIS215').toUpperCase(),
    at: new Date().toISOString(),
    ...entry
  };
  state.studyHistory = [...(state.studyHistory || []), rec].slice(-120);
  persistLocal();
}

function activeElementIsInput() {
  const el = document.activeElement;
  return el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT');
}

function clearRoomListeners() {
  [
    unsubRoom,
    unsubTeacherPresence,
    unsubTeacherPods,
    unsubTeacherDeliverables,
    unsubTeacherArenaAnswers,
    unsubTeacherCollab,
    unsubStudentPod
  ].forEach((fn) => {
    if (typeof fn === 'function') fn();
  });
  unsubRoom = unsubTeacherPresence = unsubTeacherPods = unsubTeacherDeliverables = unsubTeacherArenaAnswers = unsubTeacherCollab = unsubStudentPod = null;
  collabResponsesRaw = [];
  if (collabFlushTimer) { clearTimeout(collabFlushTimer); collabFlushTimer = null; }
  if (collabResortTimer) { clearInterval(collabResortTimer); collabResortTimer = null; }
  if (heartbeatTimer) {
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
  if (autoUnlockTickTimer) {
    clearInterval(autoUnlockTickTimer);
    autoUnlockTickTimer = null;
  }
}

function scheduleCollabAggregateFlush(forceResort = false) {
  if (!state.isTeacher || !state.roomDoc?.liveCollab?.active || !state.activeRoomCode) return;
  const lc = state.roomDoc.liveCollab;
  const now = Date.now();
  // Dual-tab 4s aggregator lease so two open teacher tabs don't double-write summaries
  if (lc.aggTabId && lc.aggTabId !== MY_TAB_ID && now - Number(lc.aggAt || 0) < 4000) return;

  const runFlush = async () => {
    collabFlushTimer = null;
    if (!state.isTeacher || !state.roomDoc?.liveCollab?.active || !state.activeRoomCode) return;
    const curLc = state.roomDoc.liveCollab;
    const tsNow = Date.now();
    if (curLc.aggTabId && curLc.aggTabId !== MY_TAB_ID && tsNow - Number(curLc.aggAt || 0) < 4000) return;

    const doResort = !!(forceResort && (tsNow - collabLastResortMs >= 4000 || curLc.frozen));
    const prevSum = curLc.summary || null;
    const res = aggregateCollabResponses(curLc, collabResponsesRaw, prevSum, doResort || !prevSum?.items?.length);
    if (doResort) collabLastResortMs = tsNow;

    state.collabPendingList = res.pendingList || [];
    state.collabTeacherAuthors = res.teacherAuthorMap || {};

    const norm = (s) => (s ? JSON.stringify({ n: s.n || 0, items: s.items || [], dots: s.dots || [], centroid: s.centroid || null, counts: s.counts || [], totalVotes: s.totalVotes || 0 }) : '');
    const changed = norm(res.summary) !== norm(prevSum);
    const staleHeartbeat = tsNow - Number(curLc.aggAt || 0) > 5000;

    if (changed || doResort || staleHeartbeat) {
      const nextSum = { ...res.summary, ts: tsNow };
      try {
        await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
          'liveCollab.summary': nextSum,
          'liveCollab.aggTabId': MY_TAB_ID,
          'liveCollab.aggAt': tsNow
        });
      } catch (_) {}
    }
    if (!activeElementIsInput()) render();
  };

  if (forceResort && now - collabLastResortMs >= 4000) {
    if (collabFlushTimer) { clearTimeout(collabFlushTimer); collabFlushTimer = null; }
    runFlush();
    return;
  }
  if (collabFlushTimer) return;
  collabFlushTimer = setTimeout(runFlush, 1500);
}

function computeOnlineStudents(presenceArr) {
  const now = Date.now();
  return presenceArr.filter((p) => {
    if (p.online === false) return false;
    const seen = p.lastSeen ? Date.parse(p.lastSeen) : now;
    return isNaN(seen) || now - seen <= 180000; // 3-minute iOS-Safari-safe grace window
  });
}

async function pingStudentPresence(extraFields = {}) {
  if (!state.user || state.isTeacher || !state.activeRoomCode || !state.roomDoc) return;
  const uid = state.user.uid;
  const sc = state.roomDoc.sessionCode;
  const pRef = doc(db, 'rooms', state.activeRoomCode, 'presence', uid);
  const payload = {
    uid,
    displayName: (state.userProfile?.displayName || state.user.displayName || 'Trainee').slice(0, 75),
    traineeId: (state.userProfile?.traineeId || 'sla').slice(0, 36),
    cohortId: (state.rosterEnrollment?.cohortId || state.userProfile?.cohortId || '').slice(0, 64),
    cohortName: (state.rosterEnrollment?.cohortName || state.userProfile?.cohortName || '').slice(0, 40),
    online: true,
    currentStage: state.activePhase,
    stage1Done: !!(state.simResults[sc]?.slaPct >= 88),
    stage1Score: Number(state.simResults[sc]?.slaPct || 0),
    stage3Done: !!state.ticketSubmitted[sc],
    lastSeen: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...extraFields
  };
  try {
    await setDoc(pRef, payload, { merge: true });
  } catch (_) {}
}

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    pingStudentPresence();
  }
});

/**
 * Subscribe to a Live Classroom Shift Room (Spark-Safe Single-Aggregator Pattern)
 */
function connectToRoom(rawCode) {
  const raw = String(rawCode || '').trim();
  const isCohortId = raw.includes('_') || raw.includes('-');
  const code = isCohortId
    ? raw.toLowerCase().replace(/[^a-z0-9_-]/g, '')
    : raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (!code) return;
  clearRoomListeners();
  state.activeRoomCode = code;
  if (!isCohortId) persistLocal();

  const roomRef = doc(db, 'rooms', code);
  let lastTwistId = null;
  let lastQKey = null;

  // Enforce automatic timetable unlock even on already-open tabs with zero extra Firestore reads
  autoUnlockTickTimer = setInterval(() => {
    if (state.roomDoc && isRoomAutoUnlocked(state.roomDoc)) {
      if (!state.isTeacher) {
        if (state.privateWorkBackup) {
          state.labState = state.privateWorkBackup.labState;
          state.simChoices = state.privateWorkBackup.simChoices;
          state.simResults = state.privateWorkBackup.simResults;
          state.ticketDrafts = state.privateWorkBackup.ticketDrafts;
          state.ticketRulePick = state.privateWorkBackup.ticketRulePick;
          state.ticketSubmitted = state.privateWorkBackup.ticketSubmitted;
          state.privateWorkBackup = null;
          state.liveRunId = '';
        }
        state.roomDoc = null;
        clearRoomListeners();
        render();
      } else {
        render();
      }
    }
  }, 20000);

  unsubRoom = onSnapshot(
    roomRef,
    (snap) => {
      if (!snap.exists() || snap.data().isOpen === false || (!state.isTeacher && isRoomAutoUnlocked(snap.data()))) {
        state.roomDoc = null;
        // Restore student's private study working state when live class ends
        if (!state.isTeacher && state.privateWorkBackup) {
          state.labState = state.privateWorkBackup.labState;
          state.simChoices = state.privateWorkBackup.simChoices;
          state.simResults = state.privateWorkBackup.simResults;
          state.ticketDrafts = state.privateWorkBackup.ticketDrafts;
          state.ticketRulePick = state.privateWorkBackup.ticketRulePick;
          state.ticketSubmitted = state.privateWorkBackup.ticketSubmitted;
          state.privateWorkBackup = null;
          state.liveRunId = '';
        }
        render();
        return;
      }
      const data = snap.data();
      state.roomDoc = data;

      // Fresh live activity slate when teacher starts class or taps "Reset Class Activities"
      // (Never deletes student's private Study record or studyHistory!)
      if (!state.isTeacher && data.liveRunId && data.liveRunId !== state.liveRunId) {
        if (!state.privateWorkBackup) {
          state.privateWorkBackup = {
            labState: { ...state.labState },
            simChoices: { ...state.simChoices },
            simResults: { ...state.simResults },
            ticketDrafts: { ...state.ticketDrafts },
            ticketRulePick: { ...state.ticketRulePick },
            ticketSubmitted: { ...state.ticketSubmitted }
          };
        }
        state.liveRunId = data.liveRunId;
        state.labState = {};
        state.simChoices = {};
        state.simResults = {};
        state.ticketDrafts = {};
        state.ticketRulePick = {};
        state.ticketSubmitted = {};
        state.lastSyncedUnlimitedKey = '';
      }

      // If this live room belongs to another course:
      // - For teachers explicitly on a different course, detach the stale room instead of yanking them back!
      // - For students (or when no course is selected yet), follow the room and sync the URL.
      if (data.courseCode && findCourseByCode(data.courseCode) && data.courseCode.toUpperCase() !== String(state.activeCourse || '').toUpperCase()) {
        if (state.isTeacher && state.activeCourse) {
          clearRoomListeners();
          state.roomDoc = null;
          state.activeRoomCode = '';
          persistLocal();
          render();
          return;
        }
        const roomCourse = data.courseCode.toUpperCase();
        state.activeCourse = roomCourse;
        try {
          const targetPath = '/' + roomCourse.toLowerCase();
          if (window.location.pathname.toLowerCase() !== targetPath) {
            window.history.replaceState({ course: roomCourse }, '', targetPath);
          }
        } catch (_) {}
        ensureCourseLoaded(roomCourse).then(() => {
          const idx = getCur().sessions.findIndex((s) => s.code === data.sessionCode);
          if (idx >= 0) state.sessionIdx = idx;
          render();
        });
        return;
      }

      // Sync active lesson, tab, & step across BOTH students (locked when strictLock !== false) AND dual teacher devices
      const sesIdx = getCur().sessions.findIndex((s) => s.code === data.sessionCode);
      if (sesIdx >= 0) {
        state.sessionIdx = sesIdx;
      }
      if (!state.isTeacher && data.strictLock !== false) {
        if (data.activeTab && ['SHIFT', 'STUDY', 'PROJECT', 'ARCADE'].includes(data.activeTab)) {
          state.mainTab = data.activeTab;
        }
        if (data.phase) {
          state.activePhase = data.phase;
        }
        if (data.studySubTab && ['EXAM', 'UNLIMITED', 'MOCK', 'RECORD'].includes(data.studySubTab)) {
          state.studySubTab = data.studySubTab;
        }
        if (state.mainTab === 'STUDY' && state.studySubTab === 'UNLIMITED') {
          const tScope = String(data.unlimitedScope || 'COURSE').trim().toUpperCase();
          const normScope = tScope === 'ALL' ? 'COURSE' : ['LESSON', 'MIDTERM', 'FINAL', 'COURSE'].includes(tScope) ? tScope : 'COURSE';
          const tLesson = String(data.unlimitedLessonCode || '');
          const tPoint =
            typeof data.unlimitedPointIdx === 'number' && Number.isInteger(data.unlimitedPointIdx) && data.unlimitedPointIdx >= 0
              ? data.unlimitedPointIdx
              : null;
          const syncKey = `${normScope}|${tLesson}|${tPoint === null ? '' : tPoint}`;
          if (syncKey !== state.lastSyncedUnlimitedKey || !state.unlimitedSet) {
            const sessions = getCur()?.sessions || [];
            const targetSes =
              sessions.find((s) => s.code === tLesson) ||
              sessions[state.sessionIdx] ||
              sessions[0] ||
              null;
            state.lastSyncedUnlimitedKey = syncKey;
            state.unlimitedScope = normScope;
            state.unlimitedLessonCode = tLesson || targetSes?.code || '';
            state.unlimitedPointIdx = normScope === 'LESSON' ? tPoint : null;
            state.unlimitedRound = 0;
            state.unlimitedPicks = {};
            state.unlimitedSet = buildUnlimitedPracticeSet(getPractice150Q(), {
              scope: normScope,
              session: targetSes,
              pillarIdx: normScope === 'LESSON' ? tPoint : null,
              count: 5,
              round: 0
            });
          }
        }
      } else if (data.phase && state.mainTab === 'SHIFT') {
        state.activePhase = data.phase;
      }

      // Chime on new live workplace twist
      if (data.activeTwist?.id && data.activeTwist.id !== lastTwistId) {
        lastTwistId = data.activeTwist.id;
        playTone('twist');
      }

      // Track local countdown when a new Arena question opens
      const qKey = data.arena ? `${data.arena.status}_${data.arena.qIndex}_${data.arena.roundOpen}` : '';
      if (qKey !== lastQKey) {
        lastQKey = qKey;
        if (data.arena?.status === 'QUESTION' && data.arena.roundOpen) {
          state.arenaQuestionOpenedLocalMs = Date.now();
          const modeSec = ARENA_MODES[data.arena.mode]?.secondsPerQ || 20;
          startArenaLocalCountdown(modeSec);
          playTone('ok');
        } else if (data.arena?.status === 'PODIUM') {
          playTone('fanfare');
        }
      }

      if (!activeElementIsInput()) render();
    },
    () => {
      state.roomDoc = null;
      render();
    }
  );

  if (state.isTeacher) {
    // ONLY the Teacher Smartboard subscribes to collections (eliminating N^2 Spark read fan-out!)
    unsubTeacherPresence = onSnapshot(collection(db, 'rooms', code, 'presence'), (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push(d.data()));
      arr.sort((a, b) => (a.displayName || '').localeCompare(b.displayName || ''));
      state.presenceList = arr;
      state.onlineStudents = computeOnlineStudents(arr);
      if (!activeElementIsInput()) render();
    });

    unsubTeacherPods = onSnapshot(collection(db, 'rooms', code, 'pods'), (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push(d.data()));
      arr.sort((a, b) => (a.podId || '').localeCompare(b.podId || ''));
      state.allPods = arr;
      if (!activeElementIsInput()) render();
    });

    unsubTeacherDeliverables = onSnapshot(collection(db, 'rooms', code, 'deliverables'), (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push(d.data()));
      state.deliverablesList = arr;
      if (!activeElementIsInput()) render();
    });

    unsubTeacherArenaAnswers = onSnapshot(collection(db, 'rooms', code, 'arenaAnswers'), (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push(d.data()));
      state.arenaRoundAnswers = arr;
      const curQ = state.roomDoc?.arena?.qIndex ?? 0;
      state.currentRoundAnswerCount = arr.filter((a) => Number(a.qIndex) === Number(curQ)).length;
      if (!activeElementIsInput()) render();
    });

    // Spark-Safe Single-Aggregator Leaf Listener: ONLY Teacher/Board reads collabResponses!
    unsubTeacherCollab = onSnapshot(collection(db, 'rooms', code, 'collabResponses'), (snap) => {
      const arr = [];
      snap.forEach((d) => arr.push(d.data()));
      collabResponsesRaw = arr;
      scheduleCollabAggregateFlush(false);
    });

    if (collabResortTimer) clearInterval(collabResortTimer);
    collabResortTimer = setInterval(() => {
      if (state.roomDoc?.liveCollab?.active && !state.roomDoc.liveCollab.frozen) {
        scheduleCollabAggregateFlush(true);
      }
    }, 4500);
  } else if (state.user) {
    // Student subscribes ONLY to their own assigned Jigsaw Pod (via array-contains memberUids)
    const podQ = query(
      collection(db, 'rooms', code, 'pods'),
      where('memberUids', 'array-contains', state.user.uid)
    );
    unsubStudentPod = onSnapshot(podQ, (snap) => {
      let found = null;
      snap.forEach((d) => {
        found = d.data();
      });
      state.myPod = found;
      if (!activeElementIsInput()) render();
    });

    // Initial check-in + gentle 60s heartbeat
    setTimeout(() => pingStudentPresence({ joinedAt: new Date().toISOString() }), 600);
    heartbeatTimer = setInterval(() => pingStudentPresence(), 60000);
  }
}

function startArenaLocalCountdown(seconds) {
  if (arenaTickTimer) clearInterval(arenaTickTimer);
  state.arenaSecondsLeft = seconds;
  arenaTickTimer = setInterval(() => {
    state.arenaSecondsLeft = Math.max(0, state.arenaSecondsLeft - 1);
    const pill = document.getElementById('arenaCountdownPill');
    if (pill && state.roomDoc?.arena?.roundOpen) {
      pill.textContent = `⏱️ LIVE: ${state.arenaSecondsLeft}s`;
    }
    if (state.arenaSecondsLeft <= 0) {
      clearInterval(arenaTickTimer);
      arenaTickTimer = null;
    }
  }, 1000);
}

/**
 * Subscribe to Squad Project Workspace
 */
function connectToProjectSquad(squadId) {
  if (unsubProject) {
    unsubProject();
    unsubProject = null;
  }
  if (!squadId) {
    state.activeProject = null;
    render();
    return;
  }
  unsubProject = onSnapshot(
    doc(db, 'projects', squadId),
    (snap) => {
      state.activeProject = snap.exists() ? snap.data() : null;
      if (!activeElementIsInput()) render();
    },
    () => {
      state.activeProject = null;
      render();
    }
  );
}

// Subscribe to Auth State
function subscribeCorridor() {
  if (unsubCorridor) {
    unsubCorridor();
    unsubCorridor = null;
  }
  if (!state.user || !state.activeCourse) return;
  const docId = getCorridorDocId();
  unsubCorridor = onSnapshot(
    doc(db, 'corridor', docId),
    (snap) => {
      if (snap.exists()) {
        state.corridorDoc = snap.data();
      } else if (state.isTeacher) {
        setDoc(doc(db, 'corridor', docId), {
          era: 1,
          activeSession: getCur().sessions[0]?.code || 'L01',
          throughputPerHr: 420,
          coldChainIntegrity: 91.5,
          zatcaClearancePct: 93.2,
          sarSaved: 185000,
          botsDeployed: 2,
          overridesCaught: 8,
          maxUnlockedIdx: 0,
          updatedAt: new Date().toISOString()
        }).catch(() => {});
      }
      if (!activeElementIsInput()) render();
    },
    () => {}
  );
}

let unsubCohorts = null;

function subscribeCohorts(courseCode) {
  if (unsubCohorts) {
    unsubCohorts();
    unsubCohorts = null;
  }
  const code = String(courseCode || '').trim().toUpperCase();
  if (!code) {
    state.cohortsList = [];
    return;
  }
  unsubCohorts = onSnapshot(
    query(collection(db, 'cohorts'), where('courseCode', '==', code)),
    (snap) => {
      state.cohortsList = snap.docs.map((d) => ({ cohortId: d.id, ...d.data() }));
      if (state.isTeacher && state.activeCohortId && !state.cohortsList.some((c) => c.cohortId === state.activeCohortId)) {
        state.activeCohortId = '';
      }
      if (!activeElementIsInput()) render();
    },
    () => {}
  );
}

async function refreshRosterStudents(courseCode = state.activeCourse) {
  if (!state.isTeacher || !state.user || !courseCode) {
    state.rosterStudents = [];
    return;
  }
  try {
    const code = String(courseCode).trim().toUpperCase();
    const snap = await getDocs(collection(db, 'rosters', code, 'students'));
    state.rosterStudents = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    render();
  } catch (_) {
    state.rosterStudents = [];
  }
}

async function refreshStaffList() {
  if (!state.isAdmin || !state.user) {
    state.staffList = [];
    return;
  }
  try {
    const snap = await getDocs(collection(db, 'staff'));
    state.staffList = snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((x) => x.active !== false);
    render();
  } catch (_) {
    state.staffList = [];
  }
}

async function refreshAdminAllRosters() {
  if (!state.isAdmin || !state.user) {
    state.adminAllStudents = [];
    state.adminAllCohorts = [];
    return;
  }
  try {
    const codes = SLA_COURSES.map((c) => c.code.toUpperCase());
    const [cohortsSnap, ...rosterSnaps] = await Promise.all([
      getDocs(collection(db, 'cohorts')),
      ...codes.map((code) => getDocs(collection(db, 'rosters', code, 'students')))
    ]);
    state.adminAllCohorts = cohortsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    const merged = [];
    rosterSnaps.forEach((snap, idx) => {
      const code = codes[idx];
      snap.docs.forEach((d) => {
        const data = d.data() || {};
        merged.push({
          id: d.id,
          ...data,
          courseCode: data.courseCode || code
        });
      });
    });
    state.adminAllStudents = merged;
    render();
  } catch (err) {
    state.adminMsg = err.message || 'Could not load rosters.';
    state.adminMsgErr = true;
    render();
  }
}

async function commitRosterOps(ops) {
  for (let i = 0; i < ops.length; i += 400) {
    const batch = writeBatch(db);
    for (const op of ops.slice(i, i + 400)) {
      batch.set(op.ref, op.data);
    }
    await batch.commit();
  }
}

async function syncCohortCounts(cohortIds) {
  const uniqueIds = Array.from(new Set(cohortIds.filter(Boolean)));
  if (!uniqueIds.length) return;
  const counts = new Map();
  for (const s of state.adminAllStudents || []) {
    if (s.cohortId) counts.set(s.cohortId, (counts.get(s.cohortId) || 0) + 1);
  }
  const now = new Date().toISOString();
  await Promise.all(
    uniqueIds.map((cid) =>
      updateDoc(doc(db, 'cohorts', cid), {
        studentCount: Math.min(500, counts.get(cid) || 0),
        updatedAt: now
      }).catch(() => {})
    )
  );
}

async function refreshSubstitutes() {
  if (!state.isMainTeacher || !state.user) {
    state.substitutesList = [];
    return;
  }
  try {
    const snap = await getDocs(collection(db, 'substitutes'));
    state.substitutesList = snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((x) => x.active !== false);
    render();
  } catch (_) {
    state.substitutesList = [];
  }
}

async function loadStudentEnrollmentsAndRoute() {
  if (!state.user || state.isTeacher) return;
  const email = state.user.email || '';
  if (!email) {
    state.studentEnrollments = [];
    return;
  }
  state.enrollmentsLoading = true;
  render();
  try {
    const enrollments = await findAllStudentEnrollments(
      SLA_COURSES.map((c) => c.code),
      email
    );
    state.studentEnrollments = enrollments;
    // Auto-enter student's course when verified and sitting on `/`
    if (!state.activeCourse && state.user.emailVerified && enrollments.length > 0) {
      if (enrollments.length === 1) {
        state.rosterEnrollment = enrollments[0];
        window.AIS.selectCourse(enrollments[0].courseCode);
        return;
      }
      // Multiple courses: jump straight into whichever cohort currently has Live Pacing active
      const liveChecks = await Promise.all(
        enrollments.map(async (enr) => {
          if (!enr.cohortId) return null;
          try {
            const snap = await getDoc(doc(db, 'rooms', enr.cohortId));
            return snap.exists() && snap.data().isOpen === true ? enr : null;
          } catch (_) {
            return null;
          }
        })
      );
      const liveOne = liveChecks.find(Boolean);
      if (liveOne) {
        state.rosterEnrollment = liveOne;
        window.AIS.selectCourse(liveOne.courseCode);
        return;
      }
    }
  } finally {
    state.enrollmentsLoading = false;
    render();
  }
}

async function verifyActiveCourseRoster(courseCode) {
  const code = String(courseCode || '').trim().toUpperCase();
  const meta = findCourseByCode(code);
  if (!meta?.rosterLocked || state.isTeacher || !state.user) {
    state.rosterEnrollment = null;
    state.rosterChecking = false;
    return;
  }
  state.rosterChecking = true;
  render();
  try {
    const email = state.user.email || '';
    const enrolled = await checkCourseRosterEnrollment(code, email);
    state.rosterEnrollment = enrolled;
    // Automatically follow the teacher's live cohort pacing room (no room code needed!)
    // Preserve explicit ?room=XXXX temporary classroom links when present.
    const urlRoom = (new URLSearchParams(window.location.search).get('room') || '').trim();
    if (urlRoom) {
      connectToRoom(urlRoom);
    } else if (enrolled?.cohortId) {
      connectToRoom(enrolled.cohortId);
    }
  } finally {
    state.rosterChecking = false;
    if (state.user) subscribeCorridor();
    render();
  }
}

async function ensureCourseLoaded(courseCode) {
  const code = String(courseCode || '').trim().toUpperCase();
  if (!code) return null;
  state.activeCohortId = state.activeCohortByCourse?.[code] || '';
  state.rosterMsg = '';
  subscribeCohorts(code);
  if (isCourseLoaded(code)) {
    await loadCourseBundle(code);
    state.courseLoading = false;
    state.courseLoadError = '';
    const savedIdx = state.sessionIdxByCourse?.[code] ?? 0;
    const maxLen = Math.max(1, getCur().sessions.length);
    state.sessionIdx = Math.max(0, Math.min(savedIdx, maxLen - 1));
    state.studyFilter.unit = 'ALL';
    state.studyFilter.exam = 'ALL';
    state.studyFilter.search = '';
    if (state.user) {
      subscribeCorridor();
      if (state.isTeacher) {
        refreshRosterStudents(code);
        if (state.activeCohortId) connectToRoom(state.activeCohortId);
      } else {
        verifyActiveCourseRoster(code);
      }
    }
    render();
    return getCur();
  }
  state.courseLoading = true;
  state.courseLoadError = '';
  render();
  try {
    await loadCourseBundle(code);
    state.courseLoading = false;
    const savedIdx = state.sessionIdxByCourse?.[code] ?? 0;
    const maxLen = Math.max(1, getCur().sessions.length);
    state.sessionIdx = Math.max(0, Math.min(savedIdx, maxLen - 1));
    state.studyFilter.unit = 'ALL';
    state.studyFilter.exam = 'ALL';
    state.studyFilter.search = '';
    const sel = document.getElementById('glossLangSelect');
    if (sel) sel.innerHTML = '';
    if (state.user) {
      subscribeCorridor();
      if (state.isTeacher) {
        refreshRosterStudents(code);
        if (state.activeCohortId) connectToRoom(state.activeCohortId);
      } else {
        verifyActiveCourseRoster(code);
      }
    }
    render();
    return getCur();
  } catch (err) {
    state.courseLoading = false;
    state.courseLoadError = err?.message || `Failed to load ${code}`;
    return null;
  } finally {
    render();
  }
}

onAuthStateChanged(auth, async (user) => {
  state.authReady = true;
  state.user = user;
  const emailLower = String(user?.email || '').trim().toLowerCase();
  const isOwner = !!(user && emailLower === TEACHER_EMAIL.toLowerCase());
  state.isAdmin = isOwner;
  state.isMainTeacher = isOwner;
  state.isSubstitute = false;
  state.teacherCourses = [];
  if (user && !isOwner && emailLower && user.emailVerified) {
    const staff = await checkStaffAccount(emailLower);
    if (staff) {
      if (staff.role === 'admin') {
        state.isAdmin = true;
        state.isMainTeacher = true;
      } else {
        state.isSubstitute = true;
        state.teacherCourses = staff.courses || [];
      }
    }
  }
  state.isTeacher = state.isAdmin || state.isSubstitute || state.localSandboxTeacher;

  if (unsubUser) {
    unsubUser();
    unsubUser = null;
  }
  if (unsubCorridor) {
    unsubCorridor();
    unsubCorridor = null;
  }
  clearRoomListeners();

  if (user) {
    if (state.activeCourse && isCourseLoaded(state.activeCourse)) {
      subscribeCorridor();
    }

    if (!state.isTeacher) {
      unsubUser = onSnapshot(doc(db, 'users', user.uid), (snap) => {
        if (snap.exists()) {
          state.userProfile = snap.data();
          if (state.userProfile.projectSquadId && !state.activeProject) {
            connectToProjectSquad(state.userProfile.projectSquadId);
          }
          if (!activeElementIsInput()) render();
        }
      });
      if (state.activeCourse) {
        verifyActiveCourseRoster(state.activeCourse);
      } else {
        loadStudentEnrollmentsAndRoute();
      }
      loadMyExtraStudyProfileInternal();
      if (state.extraStudyOpen) ensureExtraStudyLoaded();
    } else {
      window.AIS.refreshAllProjects();
      window.AIS.refreshOpenRooms();
      if (state.isAdmin) refreshStaffList();
      if (state.extraStudyOpen) {
        ensureExtraStudyLoaded();
        if (state.extraStudyTab === 'TRACKER') refreshExtraStudyTrackerInternal();
      }
      if (state.activeCourse) {
        refreshRosterStudents(state.activeCourse);
        if (state.activeCohortId) connectToRoom(state.activeCohortId);
      }
    }
  } else {
    state.userProfile = null;
    state.activeProject = null;
    state.rosterEnrollment = null;
    state.studentEnrollments = [];
    state.rosterStudents = [];
    state.substitutesList = [];
    state.staffList = [];
    state.teacherCourses = [];
    state.isAdmin = false;
    state.adminViewOpen = false;
    state.extraStudyProfile = null;
    state.extraStudyAllStudents = [];
    state.extraStudyOpen = false;
  }

  render();
});

async function bumpCorridorTwin(deltas = {}) {
  if (!state.isTeacher || !state.user || state.user.email !== TEACHER_EMAIL) return;
  const cur = state.corridorDoc || {
    era: 1,
    throughputPerHr: 420,
    coldChainIntegrity: 91.5,
    zatcaClearancePct: 93.2,
    sarSaved: 185000,
    botsDeployed: 2,
    overridesCaught: 8
  };
  const ses = getCur().sessions[state.sessionIdx];
  if (!ses) return;
  try {
    await setDoc(
      doc(db, 'corridor', getCorridorDocId()),
      {
        era: ses.era,
        activeSession: ses.code,
        throughputPerHr: Math.min(1800, (cur.throughputPerHr || 420) + (deltas.throughput || 0)),
        coldChainIntegrity: Math.min(99.8, +((cur.coldChainIntegrity || 91.5) + (deltas.cold || 0)).toFixed(1)),
        zatcaClearancePct: Math.min(99.9, +((cur.zatcaClearancePct || 93.2) + (deltas.zatca || 0)).toFixed(1)),
        sarSaved: (cur.sarSaved || 185000) + (deltas.sar || 0),
        botsDeployed: (cur.botsDeployed || 2) + (deltas.bots || 0),
        overridesCaught: (cur.overridesCaught || 8) + (deltas.overrides || 0),
        maxUnlockedIdx: Math.max(
          typeof cur.maxUnlockedIdx === 'number' ? cur.maxUnlockedIdx : 0,
          typeof deltas.maxUnlockedIdx === 'number' ? deltas.maxUnlockedIdx : 0
        ),
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    );
  } catch (_) {}
}

// ============================================================================
// PUBLIC WINDOW ACTIONS (`window.AIS`)
// ============================================================================
window.AIS = {
  setAuthTab(tab) {
    state.authTab = tab;
    state.authError = '';
    render();
  },

  setStudentAuthSubTab(sub) {
    state.studentAuthSubTab = sub;
    state.authError = '';
    render();
  },

  async handleRosterStudentAuth(isActivation) {
    const studentNumber = document.getElementById('inpStudentNumber')?.value || '';
    const pin = document.getElementById('inpPin')?.value || '';
    const roomInput = (document.getElementById('inpJoinRoom')?.value || '').trim().toUpperCase();
    const courseCode = state.activeCourse || '';

    state.authBusy = true;
    state.authError = '';
    render();
    try {
      if (roomInput) state.activeRoomCode = roomInput;
      const res = await slaRosterStudentAuth({
        courseCode,
        courseCodes: SLA_COURSES.map((c) => c.code),
        studentNumber,
        pin,
        isActivation
      });
      state.rosterEnrollment = res.roster;
      state.studentEnrollments = res.enrollments || (res.roster ? [res.roster] : []);
      if (res.needsVerification) {
        state.authError = '';
      } else if (!state.activeCourse && state.studentEnrollments.length === 1) {
        this.selectCourse(state.studentEnrollments[0].courseCode);
      }
      playTone('ok');
    } catch (err) {
      state.authError = err.message || 'Sign-in failed. Check your student number and 6-character PIN.';
      playTone('err');
    } finally {
      state.authBusy = false;
      render();
    }
  },

  async handleResendVerification() {
    state.authBusy = true;
    state.authError = '';
    render();
    try {
      await resendStudentVerification();
      state.authError = `Verification email sent! Check ${state.user?.email || 'your email'} inbox.`;
      playTone('ok');
    } catch (err) {
      state.authError = err.message || 'Could not resend email right now. Wait a minute and try again.';
      playTone('err');
    } finally {
      state.authBusy = false;
      render();
    }
  },

  async handleRefreshVerification() {
    state.authBusy = true;
    state.authError = '';
    render();
    try {
      const ok = await refreshEmailVerificationStatus();
      if (!ok) {
        state.authError = `Email not verified yet. Open the link in ${state.user?.email || 'your email'} inbox first.`;
        playTone('warn');
      } else {
        playTone('ok');
        if (!state.activeCourse) {
          await loadStudentEnrollmentsAndRoute();
        }
      }
    } catch (err) {
      state.authError = err.message || 'Could not check status.';
    } finally {
      state.authBusy = false;
      render();
    }
  },

  // Teacher Cohort & Preloaded Roster Actions
  async createCohort() {
    if (!state.isTeacher || !state.activeCourse) return;
    const rawName = (document.getElementById('newCohortNameInput')?.value || '').trim().replace(/\s+/g, ' ');
    if (rawName.length < 2) {
      state.rosterMsg = 'Enter a cohort name (e.g. C16 M1).';
      state.rosterMsgErr = true;
      render();
      return;
    }
    const courseCode = state.activeCourse.toUpperCase();
    const slug = rawName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const cohortId = `${courseCode.toLowerCase()}_${slug}`;
    try {
      await setDoc(doc(db, 'cohorts', cohortId), {
        cohortId,
        courseCode,
        cohortName: rawName.slice(0, 40),
        studentCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      state.activeCohortId = cohortId;
      state.activeCohortByCourse = { ...(state.activeCohortByCourse || {}), [courseCode]: cohortId };
      persistLocal();
      state.rosterMsg = `Created cohort "${rawName}".`;
      state.rosterMsgErr = false;
      subscribeCorridor();
      playTone('ok');
    } catch (err) {
      state.rosterMsg = err.message || 'Could not create cohort.';
      state.rosterMsgErr = true;
      playTone('err');
    }
    render();
  },

  selectTeacherCohort(cohortId) {
    const courseCode = (state.activeCourse || 'AIS215').toUpperCase();
    state.activeCohortId = cohortId || '';
    state.activeCohortByCourse = { ...(state.activeCohortByCourse || {}), [courseCode]: state.activeCohortId };
    state.rosterMsg = '';
    persistLocal();
    subscribeCorridor();
    if (state.activeCohortId) {
      connectToRoom(state.activeCohortId);
    } else {
      clearRoomListeners();
      state.roomDoc = null;
    }
    render();
  },

  async addSubstituteTeacher() {
    if (!state.isMainTeacher) return;
    const email = (document.getElementById('subEmailInput')?.value || '').trim().toLowerCase();
    const displayName = (document.getElementById('subNameInput')?.value || '').trim();
    if (!email || !email.includes('@') || displayName.length < 2) {
      state.subMsg = 'Enter a valid Google email and name.';
      state.subMsgErr = true;
      render();
      return;
    }
    try {
      await setDoc(doc(db, 'substitutes', email), {
        email,
        displayName: displayName.slice(0, 100),
        active: true,
        addedBy: state.user.email || TEACHER_EMAIL,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      await refreshSubstitutes();
      state.subMsg = `Added substitute teacher: ${displayName}.`;
      state.subMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.subMsg = err.message || 'Could not add substitute teacher.';
      state.subMsgErr = true;
      playTone('err');
    }
    render();
  },

  async removeSubstituteTeacher(email) {
    if (!state.isMainTeacher || !email) return;
    try {
      await deleteDoc(doc(db, 'substitutes', email.toLowerCase()));
      await refreshSubstitutes();
      state.subMsg = `Removed ${email}.`;
      state.subMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.subMsg = err.message || 'Could not remove substitute.';
      state.subMsgErr = true;
    }
    render();
  },

  async deleteCohort(cohortId, cohortName) {
    if (!state.isTeacher || !cohortId) return;
    if (!window.confirm(`Delete cohort "${cohortName}"? Students in this cohort will need to be re-assigned.`)) return;
    try {
      await deleteDoc(doc(db, 'cohorts', cohortId));
      if (state.activeCohortId === cohortId) state.activeCohortId = '';
      state.rosterMsg = `Deleted cohort "${cohortName}".`;
      state.rosterMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.rosterMsg = err.message || 'Could not delete cohort.';
      state.rosterMsgErr = true;
    }
    render();
  },

  loadRosterCsvFile(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const box = document.getElementById('bulkRosterTextarea');
      if (box) box.value = String(reader.result || '');
    };
    reader.readAsText(file);
  },

  async bulkImportRoster() {
    if (!state.isTeacher || !state.activeCourse || !state.activeCohortId) return;
    const cohort = state.cohortsList.find((c) => c.cohortId === state.activeCohortId);
    if (!cohort) return;
    const raw = document.getElementById('bulkRosterTextarea')?.value || '';
    const parsed = parseBulkRosterText(raw);
    if (!parsed.length) {
      state.rosterMsg = 'No valid rows found. Use format: StudentNumber, Full Name';
      state.rosterMsgErr = true;
      render();
      return;
    }
    const courseCode = state.activeCourse.toUpperCase();
    try {
      for (let i = 0; i < parsed.length; i += 400) {
        const batch = writeBatch(db);
        parsed.slice(i, i + 400).forEach((s) => {
          batch.set(doc(db, 'rosters', courseCode, 'students', s.email), {
            courseCode,
            cohortId: cohort.cohortId,
            cohortName: cohort.cohortName,
            studentNumber: s.studentNumber,
            fullName: s.fullName,
            email: s.email,
            active: true,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        });
        await batch.commit();
      }
      await refreshRosterStudents(courseCode);
      const cnt = state.rosterStudents.filter((s) => s.cohortId === cohort.cohortId).length;
      await updateDoc(doc(db, 'cohorts', cohort.cohortId), {
        studentCount: cnt,
        updatedAt: new Date().toISOString()
      }).catch(() => {});
      state.rosterMsg = `Preloaded ${parsed.length} student(s) into ${cohort.cohortName}.`;
      state.rosterMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.rosterMsg = err.message || 'Bulk preload failed.';
      state.rosterMsgErr = true;
      playTone('err');
    }
    render();
  },

  async addSingleRosterStudent() {
    if (!state.isTeacher || !state.activeCourse) return;
    const courseCode = state.activeCourse.toUpperCase();
    const activeCohort = state.cohortsList.find((c) => c.cohortId === state.activeCohortId) || null;
    const fullName = document.getElementById('singleStudentName')?.value || '';
    const studentNumber = document.getElementById('singleStudentNum')?.value || '';
    const email = document.getElementById('singleStudentEmail')?.value || '';
    const cohortInput = document.getElementById('singleStudentCohort')?.value || '';

    let s;
    try {
      s = resolveSingleStudentInput({
        studentNumber,
        fullName,
        email,
        cohortName: cohortInput,
        fallbackCohort: activeCohort?.cohortName || 'General'
      });
    } catch (err) {
      state.rosterMsg = err.message || 'Check the student details.';
      state.rosterMsgErr = true;
      render();
      return;
    }

    const cohortId = makeCohortId(courseCode, s.cohortName);
    const now = new Date().toISOString();
    try {
      await setDoc(
        doc(db, 'cohorts', cohortId),
        {
          cohortId,
          courseCode,
          cohortName: s.cohortName,
          studentCount: 0,
          createdAt: now,
          updatedAt: now
        },
        { merge: true }
      );
      await setDoc(doc(db, 'rosters', courseCode, 'students', s.email), {
        courseCode,
        cohortId,
        cohortName: s.cohortName,
        studentNumber: s.studentNumber,
        fullName: s.fullName,
        email: s.email,
        active: true,
        createdAt: now,
        updatedAt: now
      });
      await refreshRosterStudents(courseCode);
      const cnt = state.rosterStudents.filter((x) => x.cohortId === cohortId).length;
      await updateDoc(doc(db, 'cohorts', cohortId), {
        studentCount: cnt,
        updatedAt: now
      }).catch(() => {});
      state.rosterMsg = `Added ${s.fullName} (${s.email}) to ${s.cohortName}.`;
      state.rosterMsgErr = false;
      playTone('ok');
      ['singleStudentName', 'singleStudentNum', 'singleStudentEmail'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    } catch (err) {
      state.rosterMsg = err.message || 'Could not add student.';
      state.rosterMsgErr = true;
      playTone('err');
    }
    render();
  },

  async removeRosterStudent(email, cohortId) {
    if (!state.isTeacher || !state.activeCourse || !email) return;
    const courseCode = state.activeCourse.toUpperCase();
    try {
      await deleteDoc(doc(db, 'rosters', courseCode, 'students', email.toLowerCase()));
      await refreshRosterStudents(courseCode);
      if (cohortId) {
        const cnt = state.rosterStudents.filter((x) => x.cohortId === cohortId).length;
        await updateDoc(doc(db, 'cohorts', cohortId), {
          studentCount: cnt,
          updatedAt: new Date().toISOString()
        }).catch(() => {});
      }
      state.rosterMsg = `Removed ${email}.`;
      state.rosterMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.rosterMsg = err.message || 'Could not remove student.';
      state.rosterMsgErr = true;
    }
    render();
  },

  async handleStudentAuth(isNew) {
    const traineeId = document.getElementById('inpTraineeId')?.value || '';
    const pin = document.getElementById('inpPin')?.value || '';
    const displayName = document.getElementById('inpFullName')?.value || '';
    const roomInput = (document.getElementById('inpJoinRoom')?.value || '').trim().toUpperCase();

    state.authBusy = true;
    state.authError = '';
    render();
    try {
      if (roomInput) state.activeRoomCode = roomInput;
      await studentLoginOrRegister({ traineeId, pin, displayName, isNewAccount: isNew });
      playTone('ok');
    } catch (err) {
      state.authError = err.message || 'Sign-in failed. Check your Trainee ID and PIN.';
      playTone('err');
    } finally {
      state.authBusy = false;
      render();
    }
  },

  openAdminPanel() {
    if (!state.isAdmin) return;
    state.adminViewOpen = true;
    state.adminMsg = '';
    refreshStaffList();
    refreshAdminAllRosters();
    render();
  },

  closeAdminPanel() {
    state.adminViewOpen = false;
    state.adminMsg = '';
    render();
  },

  setAdminTab(tab) {
    state.adminTab = tab === 'STUDENTS' ? 'STUDENTS' : 'STAFF';
    state.adminMsg = '';
    if (state.adminTab === 'STUDENTS' && !state.adminAllStudents.length) {
      refreshAdminAllRosters();
    }
    render();
  },

  refreshAdminAllRosters() {
    return refreshAdminAllRosters();
  },

  toggleAllAdminCourses(selectAll) {
    document.querySelectorAll('input[name="admStudentCourse"]').forEach((el) => {
      el.checked = !!selectAll;
    });
  },

  toggleAllAdminSingleCourses(selectAll) {
    document.querySelectorAll('input[name="admSingleCourse"]').forEach((el) => {
      el.checked = !!selectAll;
    });
  },

  selectAdminCoursesByGrouping(grouping) {
    const wantMajor = grouping === 'major';
    document.querySelectorAll('input[name="admStudentCourse"]').forEach((el) => {
      const meta = findCourseByCode(el.value);
      const isMajor = meta?.grouping === 'major';
      el.checked = wantMajor ? isMajor : !isMajor;
    });
    this.previewAdminRoster();
  },

  async adminAddSingleStudent() {
    if (!state.isAdmin || state.adminBusy) return;
    const courseCodes = Array.from(document.querySelectorAll('input[name="admSingleCourse"]:checked')).map((el) =>
      String(el.value).toUpperCase()
    );
    if (!courseCodes.length) {
      state.adminMsg = 'Select at least 1 course to enroll the student into.';
      state.adminMsgErr = true;
      render();
      return;
    }
    const fullName = document.getElementById('admSingleName')?.value || '';
    const studentNumber = document.getElementById('admSingleNum')?.value || '';
    const email = document.getElementById('admSingleEmail')?.value || '';
    const cohortName = document.getElementById('admSingleCohort')?.value || '';
    const major = document.getElementById('admSingleMajor')?.value || '';

    let s;
    try {
      s = resolveSingleStudentInput({
        studentNumber,
        fullName,
        email,
        cohortName,
        major,
        fallbackCohort: 'General'
      });
    } catch (err) {
      state.adminMsg = err.message || 'Check the student details.';
      state.adminMsgErr = true;
      render();
      return;
    }

    state.adminBusy = true;
    state.adminMsg = '';
    render();
    try {
      const now = new Date().toISOString();
      const ops = [];
      const affectedCohortIds = [];
      for (const code of courseCodes) {
        const cohortId = makeCohortId(code, s.cohortName);
        affectedCohortIds.push(cohortId);
        ops.push({
          ref: doc(db, 'cohorts', cohortId),
          data: {
            cohortId,
            courseCode: code,
            cohortName: s.cohortName.slice(0, 40),
            studentCount: 0,
            createdAt: now,
            updatedAt: now
          }
        });
        ops.push({
          ref: doc(db, 'rosters', code, 'students', s.email),
          data: {
            courseCode: code,
            cohortId,
            cohortName: s.cohortName.slice(0, 40),
            studentNumber: s.studentNumber.slice(0, 40),
            fullName: s.fullName.slice(0, 100),
            email: s.email.slice(0, 120),
            ...(s.major ? { major: s.major } : {}),
            active: true,
            createdAt: now,
            updatedAt: now
          }
        });
      }
      await commitRosterOps(ops);
      await refreshAdminAllRosters();
      await syncCohortCounts(affectedCohortIds);
      if (state.activeCourse && courseCodes.includes(state.activeCourse.toUpperCase())) {
        refreshRosterStudents(state.activeCourse);
      }
      state.adminMsg = `Added ${s.fullName} (${s.email}) in "${s.cohortName}" to ${courseCodes.join(', ')}.`;
      state.adminMsgErr = false;
      playTone('ok');
      ['admSingleName', 'admSingleNum', 'admSingleEmail', 'admSingleCohort', 'admSingleMajor'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
      });
    } catch (err) {
      state.adminMsg = err.message || 'Could not add student.';
      state.adminMsgErr = true;
      playTone('err');
    } finally {
      state.adminBusy = false;
      render();
    }
  },

  loadAdminRosterFile(inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const box = document.getElementById('admBulkRosterTextarea');
      if (box) box.value = String(reader.result || '');
      this.previewAdminRoster();
    };
    reader.readAsText(file);
  },

  downloadRosterTemplate() {
    const csv = [
      'Cohort,Major,Student Number,Full Name',
      'C16 M1,AISC,JD2616049,Mohammed Majed',
      'C16 M2,LSCM,JD2616023,Ibrahim Alnamlah',
      'C16 M1,HSE,JD2616055,Khalid Alharbi'
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SLA_Students_Template.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  previewAdminRoster() {
    const preview = document.getElementById('adminRosterPreview');
    if (!preview) return;
    const raw = document.getElementById('admBulkRosterTextarea')?.value || '';
    const defaultCohort = document.getElementById('admDefaultCohort')?.value || '';
    const majorPrefix = String(document.getElementById('admMajorGroupPrefix')?.value || '').trim().replace(/\s+/g, ' ');
    const autoRoute = document.getElementById('admAutoRouteMajors')?.checked !== false;
    const checkedCodes = Array.from(document.querySelectorAll('input[name="admStudentCourse"]:checked')).map((el) =>
      String(el.value).toUpperCase()
    );
    const checkedMajorCodes = checkedCodes.filter((cc) => findCourseByCode(cc)?.grouping === 'major');
    const formatMajorGroup = (majorCode) =>
      (majorPrefix ? `${majorPrefix} ${majorCode}` : `${majorCode} Major`).slice(0, 40);

    const rows = parseBulkRosterText(raw, defaultCohort);
    if (!rows.length) {
      preview.style.color = 'var(--muted)';
      preview.textContent = 'Paste rows or load a CSV file to see a live count before uploading.';
      return;
    }
    const summary = summarizeParsedRoster(rows);
    const cohortText = summary.cohorts.length
      ? `${summary.cohorts.length} cohort${summary.cohorts.length === 1 ? '' : 's'} (${summary.cohorts.slice(0, 6).join(', ')}${summary.cohorts.length > 6 ? ', …' : ''})`
      : 'no cohort detected';

    const parts = [];
    let isWarn = false;
    let isErr = false;

    if (summary.missingCohortCount > 0 && (!autoRoute || !summary.hasMajors || checkedCodes.some((cc) => findCourseByCode(cc)?.grouping !== 'major'))) {
      isErr = true;
      parts.push(`Parsed ${summary.count} student${summary.count === 1 ? '' : 's'} across ${cohortText} — ⚠ ${summary.missingCohortCount} row(s) missing a cohort. Fill "Default Cohort" or add a Cohort column.`);
    } else {
      parts.push(`Ready: ${summary.count} student${summary.count === 1 ? '' : 's'} across ${cohortText}.`);
    }

    if (autoRoute && summary.hasMajors) {
      const shownRoutes = checkedMajorCodes.length
        ? summary.activeMajorRoutes.filter((r) => checkedMajorCodes.includes(r.courseCode))
        : summary.activeMajorRoutes;
      if (shownRoutes.length) {
        parts.push(
          `Major routing: ${shownRoutes.map((r) => `${r.courseCode}: ${r.count} → "${formatMajorGroup(r.majorCode)}"`).join(' • ')}`
        );
      }
      if (summary.inactiveMajors.length) {
        parts.push(
          `Not yet on platform: ${summary.inactiveMajors.map((m) => `${m.majorCode} (${m.count})`).join(', ')}`
        );
      }
      if (summary.unmatchedMajors.length) {
        isWarn = true;
        parts.push(`⚠ Unmatched major value(s): ${summary.unmatchedMajors.slice(0, 5).join(', ')}`);
      }
    } else if (!summary.hasMajors && checkedMajorCodes.length && summary.cohorts.length > 1) {
      isWarn = true;
      parts.push(
        `⚠ ${checkedMajorCodes.join(', ')} is a Major (*215) course: ${summary.cohorts.length} cohorts will be kept in separate rooms unless you use a Major column or one shared Default Cohort.`
      );
    }

    preview.style.color = isErr ? '#991B1B' : isWarn ? '#92400E' : '#065F46';
    preview.textContent = parts.join('  |  ');
  },

  async adminBulkUploadStudents() {
    if (!state.isAdmin || state.adminBusy) return;
    const courseCodes = Array.from(document.querySelectorAll('input[name="admStudentCourse"]:checked')).map((el) =>
      String(el.value).toUpperCase()
    );
    const sharedCourses = courseCodes.filter((cc) => findCourseByCode(cc)?.grouping !== 'major');
    const checkedMajorCourses = courseCodes.filter((cc) => findCourseByCode(cc)?.grouping === 'major');
    const autoRoute = document.getElementById('admAutoRouteMajors')?.checked !== false;
    const majorPrefix = String(document.getElementById('admMajorGroupPrefix')?.value || '').trim().replace(/\s+/g, ' ');
    const formatMajorGroup = (majorCode) =>
      (majorPrefix ? `${majorPrefix} ${majorCode}` : `${majorCode} Major`).slice(0, 40);

    const raw = document.getElementById('admBulkRosterTextarea')?.value || '';
    const defaultCohort = document.getElementById('admDefaultCohort')?.value || '';
    const rows = parseBulkRosterText(raw, defaultCohort);
    if (!rows.length) {
      state.adminMsg = 'No valid student rows found. Use: Cohort, Major, Student Number, Full Name (or 2/3-col).';
      state.adminMsgErr = true;
      render();
      return;
    }
    const summary = summarizeParsedRoster(rows);
    const useMajorRouting = autoRoute && summary.hasMajors;

    if (!courseCodes.length && !(useMajorRouting && summary.activeMajorRoutes.length > 0)) {
      state.adminMsg = 'Select at least 1 course (or include a valid Major column with Auto-route enabled).';
      state.adminMsgErr = true;
      render();
      return;
    }
    const needsCohort = sharedCourses.length > 0 || (!useMajorRouting && checkedMajorCourses.length > 0);
    if (needsCohort && summary.missingCohortCount > 0) {
      state.adminMsg = `${summary.missingCohortCount} row(s) are missing a cohort. Enter a Default Cohort or include a Cohort column.`;
      state.adminMsgErr = true;
      render();
      return;
    }

    state.adminBusy = true;
    state.adminMsg = '';
    render();
    try {
      const now = new Date().toISOString();
      const ops = [];
      const affectedCohortIds = [];
      const seenCohorts = new Set();
      const touchedCourses = new Set();
      const routedCounts = new Map();

      const enqueueEnrollment = (code, groupName, r) => {
        const cleanGroup = String(groupName || '').trim().slice(0, 40) || 'General';
        const cohortId = makeCohortId(code, cleanGroup);
        touchedCourses.add(code);
        if (!seenCohorts.has(cohortId)) {
          seenCohorts.add(cohortId);
          affectedCohortIds.push(cohortId);
          ops.push({
            ref: doc(db, 'cohorts', cohortId),
            data: {
              cohortId,
              courseCode: code,
              cohortName: cleanGroup,
              studentCount: 0,
              createdAt: now,
              updatedAt: now
            }
          });
        }
        ops.push({
          ref: doc(db, 'rosters', code, 'students', r.email),
          data: {
            courseCode: code,
            cohortId,
            cohortName: cleanGroup,
            studentNumber: r.studentNumber.slice(0, 40),
            fullName: r.fullName.slice(0, 100),
            email: r.email.slice(0, 120),
            ...(r.majorCode ? { major: r.majorCode } : {}),
            active: true,
            createdAt: now,
            updatedAt: now
          }
        });
      };

      // 1. Cohort-based (shared) courses
      for (const code of sharedCourses) {
        for (const r of rows) {
          enqueueEnrollment(code, r.cohortName, r);
        }
      }

      // 2. Major-specific (*215) courses
      if (useMajorRouting) {
        for (const r of rows) {
          if (!r.majorActive || !r.majorCourseCode) continue;
          if (checkedMajorCourses.length > 0 && !checkedMajorCourses.includes(r.majorCourseCode)) continue;
          const groupName = formatMajorGroup(r.majorCode);
          enqueueEnrollment(r.majorCourseCode, groupName, r);
          const key = `${r.majorCourseCode}:${groupName}`;
          routedCounts.set(key, (routedCounts.get(key) || 0) + 1);
        }
      } else {
        for (const code of checkedMajorCourses) {
          for (const r of rows) {
            enqueueEnrollment(code, r.cohortName, r);
          }
        }
      }

      if (!ops.length) {
        state.adminMsg = 'No matching enrollments to write. Check selected courses or Major column values.';
        state.adminMsgErr = true;
        return;
      }

      await commitRosterOps(ops);
      await refreshAdminAllRosters();
      await syncCohortCounts(affectedCohortIds);
      if (state.activeCourse && touchedCourses.has(state.activeCourse.toUpperCase())) {
        refreshRosterStudents(state.activeCourse);
      }

      const msgParts = [];
      if (sharedCourses.length) {
        msgParts.push(`Enrolled ${summary.count} student(s) across ${summary.cohorts.length} cohort(s) into ${sharedCourses.join(', ')}`);
      }
      if (routedCounts.size) {
        const routeList = Array.from(routedCounts.entries())
          .sort((a, b) => a[0].localeCompare(b[0]))
          .map(([k, cnt]) => {
            const [cc, gn] = k.split(':');
            return `${cc} → "${gn}" (${cnt})`;
          });
        msgParts.push(`Major-routed: ${routeList.join(', ')}`);
      } else if (!useMajorRouting && checkedMajorCourses.length) {
        msgParts.push(`Enrolled ${summary.count} student(s) into ${checkedMajorCourses.join(', ')}`);
      }
      state.adminMsg = msgParts.join(' • ') + '.';
      state.adminMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.adminMsg = err.message || 'Bulk enrollment failed.';
      state.adminMsgErr = true;
      playTone('err');
    } finally {
      state.adminBusy = false;
      render();
    }
  },

  async adminCopyCohortToCourses() {
    if (!state.isAdmin || state.adminBusy) return;
    const rawGroup = String(document.getElementById('admCopyCohortSelect')?.value || '').trim();
    const isMajorCopy = rawGroup.startsWith('major:');
    const majorCode = isMajorCopy ? rawGroup.slice(6).trim().toUpperCase() : '';
    const targetGroupName = isMajorCopy ? `${majorCode} Major`.slice(0, 40) : rawGroup;
    const targetCourses = Array.from(document.querySelectorAll('input[name="admCopyCourse"]:checked')).map((el) =>
      String(el.value).toUpperCase()
    );
    if (!rawGroup || !targetCourses.length) {
      state.adminMsg = 'Pick a cohort or major group and check at least 1 target course.';
      state.adminMsgErr = true;
      render();
      return;
    }
    const uniqueStudents = new Map();
    for (const s of state.adminAllStudents || []) {
      const matched = isMajorCopy
        ? String(s.major || '').trim().toUpperCase() === majorCode
        : s.cohortName === rawGroup;
      if (matched && s.email) {
        uniqueStudents.set(s.email.toLowerCase(), {
          email: s.email.toLowerCase(),
          studentNumber: s.studentNumber,
          fullName: s.fullName,
          major: s.major ? String(s.major).trim().toUpperCase() : majorCode
        });
      }
    }
    const rows = Array.from(uniqueStudents.values());
    if (!rows.length) {
      state.adminMsg = `No students found in ${isMajorCopy ? `major "${majorCode}"` : `cohort "${rawGroup}"`}.`;
      state.adminMsgErr = true;
      render();
      return;
    }

    state.adminBusy = true;
    state.adminMsg = '';
    render();
    try {
      const now = new Date().toISOString();
      const ops = [];
      const affectedCohortIds = [];
      for (const code of targetCourses) {
        const cohortId = makeCohortId(code, targetGroupName);
        affectedCohortIds.push(cohortId);
        ops.push({
          ref: doc(db, 'cohorts', cohortId),
          data: {
            cohortId,
            courseCode: code,
            cohortName: targetGroupName.slice(0, 40),
            studentCount: 0,
            createdAt: now,
            updatedAt: now
          }
        });
        for (const r of rows) {
          ops.push({
            ref: doc(db, 'rosters', code, 'students', r.email),
            data: {
              courseCode: code,
              cohortId,
              cohortName: targetGroupName.slice(0, 40),
              studentNumber: String(r.studentNumber || '').slice(0, 40),
              fullName: String(r.fullName || '').slice(0, 100),
              email: r.email.slice(0, 120),
              ...(r.major ? { major: r.major } : {}),
              active: true,
              createdAt: now,
              updatedAt: now
            }
          });
        }
      }
      await commitRosterOps(ops);
      await refreshAdminAllRosters();
      await syncCohortCounts(affectedCohortIds);
      if (state.activeCourse && targetCourses.includes(state.activeCourse.toUpperCase())) {
        refreshRosterStudents(state.activeCourse);
      }
      state.adminMsg = `Enrolled ${targetGroupName} (${rows.length} students) into ${targetCourses.join(', ')}.`;
      state.adminMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.adminMsg = err.message || 'Could not copy cohort.';
      state.adminMsgErr = true;
      playTone('err');
    } finally {
      state.adminBusy = false;
      render();
    }
  },

  async adminRemoveStudentEnrollment(email, courseCode) {
    if (!state.isAdmin || !email || !courseCode) return;
    const em = email.toLowerCase();
    const code = courseCode.toUpperCase();
    const existing = (state.adminAllStudents || []).find(
      (s) => s.email?.toLowerCase() === em && s.courseCode === code
    );
    try {
      await deleteDoc(doc(db, 'rosters', code, 'students', em));
      await refreshAdminAllRosters();
      if (existing?.cohortId) await syncCohortCounts([existing.cohortId]);
      if (state.activeCourse && state.activeCourse.toUpperCase() === code) {
        refreshRosterStudents(code);
      }
      state.adminMsg = `Removed ${em} from ${code}.`;
      state.adminMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.adminMsg = err.message || 'Could not remove student.';
      state.adminMsgErr = true;
      playTone('err');
    }
    render();
  },

  async adminRemoveStudentAllCourses(email) {
    if (!state.isAdmin || !email) return;
    const em = email.toLowerCase();
    const matches = (state.adminAllStudents || []).filter((s) => s.email?.toLowerCase() === em);
    if (!matches.length) return;
    if (!window.confirm(`Remove ${em} from ALL ${matches.length} course(s)?`)) return;
    try {
      const affectedCohortIds = matches.map((m) => m.cohortId).filter(Boolean);
      await Promise.all(
        matches.map((m) => deleteDoc(doc(db, 'rosters', m.courseCode.toUpperCase(), 'students', em)))
      );
      await refreshAdminAllRosters();
      await syncCohortCounts(affectedCohortIds);
      if (state.activeCourse && matches.some((m) => m.courseCode === state.activeCourse.toUpperCase())) {
        refreshRosterStudents(state.activeCourse);
      }
      state.adminMsg = `Removed ${em} from ${matches.length} course(s).`;
      state.adminMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.adminMsg = err.message || 'Could not remove student.';
      state.adminMsgErr = true;
      playTone('err');
    }
    render();
  },

  setAdminStudentFilter(key, value) {
    if (key === 'search') state.adminStudentSearch = String(value || '');
    else if (key === 'course') state.adminStudentCourseFilter = String(value || 'ALL');
    else if (key === 'cohort') state.adminStudentCohortFilter = String(value || 'ALL');
    else if (key === 'major') state.adminStudentMajorFilter = String(value || 'ALL');
    render();
    if (key === 'search') {
      const inp = document.getElementById('admStudentSearchInput');
      if (inp) {
        inp.focus();
        const len = inp.value.length;
        try {
          inp.setSelectionRange(len, len);
        } catch (_) {}
      }
    }
  },

  setAdminRolePick(role) {
    state.adminRolePick = role === 'admin' ? 'admin' : 'teacher';
    render();
  },

  async saveStaffMember() {
    if (!state.isAdmin) return;
    const email = (document.getElementById('admEmailInput')?.value || '').trim().toLowerCase();
    const displayName = (document.getElementById('admNameInput')?.value || '').trim();
    const role = document.getElementById('admRoleSelect')?.value === 'admin' ? 'admin' : 'teacher';
    const checkedCourses = Array.from(document.querySelectorAll('input[name="admCourse"]:checked')).map((el) =>
      String(el.value).toUpperCase()
    );
    if (!email || !email.includes('@') || displayName.length < 2) {
      state.adminMsg = 'Enter a valid Google email and name.';
      state.adminMsgErr = true;
      render();
      return;
    }
    if (role === 'teacher' && !checkedCourses.length) {
      state.adminMsg = 'Select at least 1 course for this Teacher.';
      state.adminMsgErr = true;
      render();
      return;
    }
    try {
      await setDoc(doc(db, 'staff', email), {
        email,
        displayName: displayName.slice(0, 100),
        role,
        courses: role === 'admin' ? [] : checkedCourses,
        active: true,
        addedBy: state.user?.email || TEACHER_EMAIL,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      await refreshStaffList();
      state.adminMsg = `Saved ${displayName} as ${role === 'admin' ? 'Admin' : `Teacher (${checkedCourses.join(', ')})`}.`;
      state.adminMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.adminMsg = err.message || 'Could not save staff member.';
      state.adminMsgErr = true;
      playTone('err');
    }
    render();
  },

  async removeStaffMember(email) {
    if (!state.isAdmin || !email) return;
    if (!window.confirm(`Remove staff access for ${email}?`)) return;
    try {
      await deleteDoc(doc(db, 'staff', email.toLowerCase()));
      await refreshStaffList();
      state.adminMsg = `Removed ${email}.`;
      state.adminMsgErr = false;
      playTone('ok');
    } catch (err) {
      state.adminMsg = err.message || 'Could not remove staff member.';
      state.adminMsgErr = true;
    }
    render();
  },

  async handleTeacherGoogleAuth() {
    state.authBusy = true;
    state.authError = '';
    render();
    try {
      const res = await teacherGoogleLogin();
      const u = res.user;
      if (!res.isTeacher) {
        state.authError = `${u.email} is not authorized as a teacher or admin. Ask the platform admin (${TEACHER_EMAIL}) to add your email.`;
        playTone('err');
      } else {
        state.isAdmin = !!res.isAdmin;
        state.isMainTeacher = !!res.isAdmin;
        state.isSubstitute = !res.isAdmin;
        state.teacherCourses = res.courses || [];
        state.isTeacher = true;
        playTone('ok');
      }
    } catch (err) {
      state.authError = err.message || 'Google Sign-In cancelled or blocked by popup blocker.';
      playTone('err');
    } finally {
      state.authBusy = false;
      render();
    }
  },

  async handleQuickDemoMode() {
    state.authBusy = true;
    state.authError = '';
    render();
    try {
      await guestQuickDemoLogin('SLA Guest Trainee');
      playTone('ok');
    } catch (err) {
      state.authError = err.message || 'Could not start demo session.';
    } finally {
      state.authBusy = false;
      render();
    }
  },

  async handleSignOut() {
    // Release cohort live lock cleanly when teacher signs out so students return to Free Study Mode
    if (state.isTeacher && state.roomDoc?.isOpen && state.activeRoomCode) {
      try {
        await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
          isOpen: false,
          'arena.roundOpen': false,
          updatedAt: new Date().toISOString()
        });
      } catch (_) {}
    }
    clearRoomListeners();
    state.localSandboxTeacher = false;
    state.isMainTeacher = false;
    state.isSubstitute = false;
    state.activeCourse = null;
    try {
      if (window.location.pathname !== '/') {
        window.history.pushState({ course: null }, '', '/');
      }
    } catch (_) {}
    await signOut(auth);
    render();
  },

  joinLiveRoomByCode(codeOverride) {
    if (codeOverride) {
      const exact = String(codeOverride).trim();
      if (!exact) return;
      connectToRoom(exact);
      playTone('ok');
      return;
    }
    const val = document.getElementById('studentRoomCodeInput')?.value || '';
    const clean = val.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!clean) return;
    connectToRoom(clean);
    playTone('ok');
  },

  leaveLiveRoom() {
    clearRoomListeners();
    state.activeRoomCode = '';
    state.roomDoc = null;
    state.myPod = null;
    state.localBoardMode = 'SLIDES';
    state.localBoardAudioOpen = false;
    state.localUi = { ...(state.localUi || {}), showBoardQr: false };
    persistLocal();
    render();
  },

  setStudySubTab(tab) {
    if (!state.isTeacher && state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false) {
      playTone('err');
      return;
    }
    const allowed = new Set(['EXAM', 'UNLIMITED', 'MOCK', 'RECORD']);
    state.studySubTab = allowed.has(tab) ? tab : 'EXAM';
    if (state.studySubTab === 'UNLIMITED' && !state.unlimitedSet) {
      this.generateUnlimitedPractice(state.unlimitedScope || 'COURSE');
      return;
    }
    syncTeacherStudyStateToRoom();
    render();
  },

  openUnlimitedPractice() {
    if (!state.isTeacher && state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false) {
      if (state.mainTab === 'STUDY' && state.studySubTab === 'UNLIMITED') {
        this.generateUnlimitedPractice();
      } else {
        playTone('err');
      }
      return;
    }
    const curSes = getCurriculum()?.sessions?.[state.sessionIdx];
    state.mainTab = 'STUDY';
    state.studySubTab = 'UNLIMITED';
    state.unlimitedLessonCode = curSes?.code || '';
    state.unlimitedPointIdx = null;
    state.unlimitedRound = 0;
    this.generateUnlimitedPractice('LESSON');
  },

  setUnlimitedLesson(lessonCode) {
    if (!state.isTeacher && state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false) {
      playTone('err');
      return;
    }
    state.unlimitedLessonCode = String(lessonCode || '');
    state.unlimitedPointIdx = null;
    state.unlimitedRound = 0;
    this.generateUnlimitedPractice('LESSON');
  },

  setUnlimitedPoint(val) {
    if (!state.isTeacher && state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false) {
      playTone('err');
      return;
    }
    const clean = String(val ?? '').trim();
    state.unlimitedPointIdx = clean === '' ? null : Number(clean);
    state.unlimitedRound = 0;
    this.generateUnlimitedPractice('LESSON');
  },

  generateUnlimitedPractice(scopeArg = null) {
    const isLockedStudent = !state.isTeacher && state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false;
    let normalized;
    let switchingScope = false;

    if (isLockedStudent) {
      const roomScope = String(state.roomDoc.unlimitedScope || state.unlimitedScope || 'COURSE').trim().toUpperCase();
      normalized = roomScope === 'ALL' ? 'COURSE' : ['LESSON', 'MIDTERM', 'FINAL', 'COURSE'].includes(roomScope) ? roomScope : 'COURSE';
      state.unlimitedScope = normalized;
      state.unlimitedLessonCode = String(state.roomDoc.unlimitedLessonCode || state.unlimitedLessonCode || '');
      state.unlimitedPointIdx =
        normalized === 'LESSON' && typeof state.roomDoc.unlimitedPointIdx === 'number'
          ? state.roomDoc.unlimitedPointIdx
          : null;
    } else {
      const raw = String(scopeArg ?? state.unlimitedScope ?? 'COURSE').trim().toUpperCase();
      normalized = raw === 'ALL' ? 'COURSE' : ['LESSON', 'MIDTERM', 'FINAL', 'COURSE'].includes(raw) ? raw : 'COURSE';
      switchingScope = scopeArg !== null && normalized !== state.unlimitedScope;
      state.unlimitedScope = normalized;
      if (switchingScope && normalized !== 'LESSON') {
        state.unlimitedPointIdx = null;
      }
    }

    const sessions = getCurriculum()?.sessions || [];
    const targetSes =
      sessions.find((s) => s.code === state.unlimitedLessonCode) ||
      sessions[state.sessionIdx] ||
      sessions[0] ||
      null;
    if (normalized === 'LESSON' && targetSes?.code) {
      state.unlimitedLessonCode = targetSes.code;
    }
    const nextRound = switchingScope ? 0 : Number(state.unlimitedRound || 0) + 1;
    state.unlimitedRound = nextRound;
    state.unlimitedSet = buildUnlimitedPracticeSet(getPractice150Q(), {
      scope: normalized,
      session: targetSes,
      pillarIdx: normalized === 'LESSON' ? state.unlimitedPointIdx : null,
      count: 5,
      round: nextRound
    });
    state.unlimitedPicks = {};
    if (state.isTeacher && state.roomDoc?.isOpen && state.mainTab === 'STUDY' && state.studySubTab === 'UNLIMITED') {
      syncTeacherStudyStateToRoom();
    }
    playTone('click');
    render();
  },

  // --- 🎯 SINGLE-POINT FOCUS STUDIO ACTIONS ---
  openFocusPoint(idx) {
    const ses = getCur()?.sessions?.[state.sessionIdx];
    const pillars = ses?.stage1?.pillars || [];
    const num = Number(idx);
    if (!ses || !Number.isInteger(num) || num < 0 || num >= pillars.length) return;
    const fKey = `${ses.code}_${num}`;
    state.focusPointIdx[ses.code] = num;
    if (!state.focusDrill[fKey] || !Array.isArray(state.focusDrill[fKey].items) || !state.focusDrill[fKey].items.length) {
      state.focusDrill[fKey] = {
        round: 0,
        items: buildSinglePointDrill(ses, num, getPractice150Q(), { round: 0, count: 4 }),
        picks: {}
      };
    }
    playTone('click');
    render();
  },

  closeFocusPoint() {
    const ses = getCur()?.sessions?.[state.sessionIdx];
    if (!ses) return;
    state.focusPointIdx[ses.code] = null;
    playTone('click');
    render();
  },

  refreshFocusDrill() {
    const ses = getCur()?.sessions?.[state.sessionIdx];
    if (!ses) return;
    const pillars = ses.stage1?.pillars || [];
    const roomFocusRaw =
      state.roomDoc &&
      state.roomDoc.phase === 'BRIEFING' &&
      typeof state.roomDoc.focusPointIdx === 'number' &&
      state.roomDoc.focusPointIdx >= 0 &&
      state.roomDoc.focusPointIdx < pillars.length
        ? state.roomDoc.focusPointIdx
        : null;
    const idx =
      !state.isTeacher && roomFocusRaw !== null && state.roomDoc?.strictLock !== false
        ? roomFocusRaw
        : typeof state.focusPointIdx[ses.code] === 'number'
          ? state.focusPointIdx[ses.code]
          : roomFocusRaw;
    if (idx === null || !pillars[idx]) return;
    const fKey = `${ses.code}_${idx}`;
    const prevRound = Number(state.focusDrill[fKey]?.round || 0);
    const nextRound = prevRound + 1;
    state.focusDrill[fKey] = {
      round: nextRound,
      items: buildSinglePointDrill(ses, idx, getPractice150Q(), { round: nextRound, count: 4 }),
      picks: {}
    };
    playTone('click');
    render();
  },

  pickFocusAnswer(qIdx, optIdx) {
    const ses = getCur()?.sessions?.[state.sessionIdx];
    if (!ses) return;
    const pillars = ses.stage1?.pillars || [];
    const roomFocusRaw =
      state.roomDoc &&
      state.roomDoc.phase === 'BRIEFING' &&
      typeof state.roomDoc.focusPointIdx === 'number' &&
      state.roomDoc.focusPointIdx >= 0 &&
      state.roomDoc.focusPointIdx < pillars.length
        ? state.roomDoc.focusPointIdx
        : null;
    const idx =
      !state.isTeacher && roomFocusRaw !== null && state.roomDoc?.strictLock !== false
        ? roomFocusRaw
        : typeof state.focusPointIdx[ses.code] === 'number'
          ? state.focusPointIdx[ses.code]
          : roomFocusRaw;
    if (idx === null) return;
    const fKey = `${ses.code}_${idx}`;
    const drill = state.focusDrill[fKey];
    if (!drill || drill.picks[qIdx] !== undefined || !drill.items[qIdx]) return;
    drill.picks[qIdx] = optIdx;
    playTone(optIdx === drill.items[qIdx].answer ? 'ok' : 'err');
    render();
  },

  togglePointMastery(sc, idx) {
    const fKey = `${sc}_${idx}`;
    state.pointMastery[fKey] = !state.pointMastery[fKey];
    playTone(state.pointMastery[fKey] ? 'ok' : 'click');
    persistLocal();
    render();
  },

  async setRoomFocusPoint(idxOrNull) {
    if (!state.isTeacher || !state.roomDoc) return;
    const ses = getCur()?.sessions?.[state.sessionIdx];
    const nextIdx =
      idxOrNull === null || idxOrNull === undefined || idxOrNull === ''
        ? null
        : Number(idxOrNull);
    if (nextIdx !== null && ses) {
      const pillars = ses.stage1?.pillars || [];
      if (!Number.isInteger(nextIdx) || nextIdx < 0 || nextIdx >= pillars.length) return;
      state.focusPointIdx[ses.code] = nextIdx;
      const fKey = `${ses.code}_${nextIdx}`;
      if (!state.focusDrill[fKey]?.items?.length) {
        state.focusDrill[fKey] = {
          round: 0,
          items: buildSinglePointDrill(ses, nextIdx, getPractice150Q(), { round: 0, count: 4 }),
          picks: {}
        };
      }
      state.activePhase = 'BRIEFING';
    } else if (ses) {
      state.focusPointIdx[ses.code] = null;
    }
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      phase: 'BRIEFING',
      focusPointIdx: nextIdx,
      updatedAt: new Date().toISOString()
    });
    playTone('ok');
    render();
  },

  pickUnlimitedAnswer(qIdx, optIdx) {
    if (!state.unlimitedSet || state.unlimitedPicks[qIdx] !== undefined) return;
    state.unlimitedPicks[qIdx] = optIdx;
    const q = state.unlimitedSet[qIdx];
    playTone(optIdx === q.answer ? 'ok' : 'err');
    render();
  },

  startOnlineMockExam(examType = 'Midterm') {
    if (mockTickTimer) clearInterval(mockTickTimer);
    state.mockExam = buildOnlineMockExam(getPractice150Q(), { exam: examType });
    mockTickTimer = setInterval(() => {
      if (!state.mockExam || state.mockExam.submitted) {
        clearInterval(mockTickTimer);
        mockTickTimer = null;
        return;
      }
      state.mockExam.secondsLeft = Math.max(0, state.mockExam.secondsLeft - 1);
      const sp = document.getElementById('mockTimerSpan');
      if (sp) {
        const m = Math.floor(state.mockExam.secondsLeft / 60);
        const s = state.mockExam.secondsLeft % 60;
        sp.textContent = `⏱️ ${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      }
      if (state.mockExam.secondsLeft === 0) this.submitOnlineMockExam();
    }, 1000);
    playTone('ok');
    render();
  },

  pickMockMcq(qIdx, optIdx) {
    if (!state.mockExam || state.mockExam.submitted) return;
    state.mockExam.mcqPicks[qIdx] = optIdx;
    render();
  },

  setMockWrittenDraft(wIdx, text) {
    if (!state.mockExam || state.mockExam.submitted) return;
    state.mockExam.writtenDrafts[wIdx] = String(text || '');
  },

  submitOnlineMockExam() {
    if (!state.mockExam || state.mockExam.submitted) return;
    if (mockTickTimer) {
      clearInterval(mockTickTimer);
      mockTickTimer = null;
    }
    let right = 0;
    state.mockExam.mcqs.forEach((q, qi) => {
      if (state.mockExam.mcqPicks[qi] === q.answer) right += 1;
    });
    state.mockExam.mcqScore = right;
    state.mockExam.submitted = true;
    const courseCode = state.activeCourse || 'AIS215';
    state.studyHistory = [
      ...(state.studyHistory || []),
      {
        courseCode,
        sessionCode: state.mockExam.exam,
        type: 'Online Mock Exam',
        score: `${right}/${state.mockExam.mcqs.length} MCQs`,
        rule: 'Self-check written answers',
        at: new Date().toISOString()
      }
    ].slice(-120);
    persistLocal();
    playTone('ok');
    render();
  },

  resetOnlineMockExam() {
    if (mockTickTimer) {
      clearInterval(mockTickTimer);
      mockTickTimer = null;
    }
    state.mockExam = null;
    render();
  },

  setAudioSpeed(rate) {
    state.audioSpeed = Number(rate) || 1.0;
    const el = document.getElementById('lessonAudioPlayer');
    if (el) el.playbackRate = state.audioSpeed;
    render();
  },

  tapBuilderWord(sc, ii, wi) {
    const k = `${sc}_${ii}`;
    const cur = [...(state.builderState[k] || [])];
    if (!cur.includes(wi)) cur.push(wi);
    state.builderState = { ...state.builderState, [k]: cur };
    playTone('click');
    render();
  },

  resetBuilderItem(sc, ii) {
    const k = `${sc}_${ii}`;
    state.builderState = { ...state.builderState, [k]: [] };
    render();
  },

  async startLiveMixer(mode) {
    if (!state.isTeacher || !state.roomDoc || !state.activeRoomCode) return;
    const cur = getCur();
    const ses = cur.sessions[state.sessionIdx] || cur.sessions[0];
    const online = state.onlineStudents || [];
    const prev = state.roomDoc.liveMixer || {};
    const nextRound = prev.mode === mode ? (Number(prev.round || 1) + 1) : 1;

    let payload = null;
    if (mode === 'SPEED_PAIRS') {
      if (online.length < 2) {
        window.alert('Wait until at least 2 students are online to deal random pairs!');
        return;
      }
      payload = buildSpeedPairsMixer({ onlineStudents: online, ses, round: nextRound, prevPairs: prev.mode === 'SPEED_PAIRS' ? (prev.pairHistory || []) : [] });
    } else if (mode === 'HALF_MATCH') {
      if (online.length < 2) {
        window.alert('Wait until at least 2 students are online to deal half-sentences!');
        return;
      }
      payload = buildHalfMatchMixer({ onlineStudents: online, ses });
    } else if (mode === 'BINGO') {
      if (online.length < 1) {
        window.alert('No students are online yet.');
        return;
      }
      payload = buildFindSomeoneBingoMixer({ onlineStudents: online, ses });
    } else if (mode === 'WORD_BOMB') {
      const unlockedCodes = new Set(cur.sessions.slice(0, getMaxUnlockedSessionIdx() + 1).map((s) => s.code));
      const bombs = (cur.arcade?.wordBombs || []).filter((b) => unlockedCodes.has(b.s));
      payload = buildWordBombMixer({ ses, wordBombs: bombs.length ? bombs : cur.arcade?.wordBombs || [], round: nextRound });
    }
    if (!payload) return;
    state.mixerLocal = { halfMatched: false, halfErr: '', bingoCells: {}, bingoErr: '' };
    state.localBoardMode = 'STAGE';
    state.localUi = { ...(state.localUi || {}), showBoardQr: false };
    state.roomDoc = { ...state.roomDoc, liveMixer: payload, boardMode: 'STAGE' };
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), { liveMixer: payload, boardMode: 'STAGE', updatedAt: serverTimestamp() });
    playTone('ok');
  },

  async stopLiveMixer() {
    if (!state.isTeacher || !state.roomDoc || !state.activeRoomCode) return;
    state.localBoardMode = 'SLIDES';
    state.roomDoc = { ...state.roomDoc, liveMixer: { active: false }, boardMode: 'SLIDES' };
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), { liveMixer: { active: false }, boardMode: 'SLIDES', updatedAt: serverTimestamp() });
    playTone('click');
  },

  // === LIVE CLASSROOM COLLABORATION STUDIO V1 (Spark-Safe Single-Aggregator) ===
  async startLiveCollabPreset(presetKey) {
    if (!state.isTeacher || !state.roomDoc || !state.activeRoomCode) return;
    const cur = getCur();
    const ses = cur.sessions[state.sessionIdx] || cur.sessions[0];
    state.activeGlossary = cur.glossary || [];
    const { presets } = buildCollabPresets(ses, cur);
    const preset = presets.find((p) => p.key === presetKey) || presets[0];
    if (!preset) return;
    const prevRound = Number(state.roomDoc.liveCollab?.roundId || 0);
    const nextRound = Math.min(99999, prevRound + 1);
    const payload = {
      active: true,
      open: true,
      frozen: false,
      roundId: nextRound,
      mode: preset.mode,
      presetKey: preset.key,
      prompt: preset.prompt,
      cols: preset.cols || [],
      axes: preset.axes || null,
      options: preset.options || [],
      isSpectrum: !!preset.isSpectrum,
      correctAns: typeof preset.correctAns === 'number' ? preset.correctAns : -1,
      rationale: preset.rationale || '',
      revealAns: false,
      holdMode: state.roomDoc.liveCollab?.holdMode !== undefined ? !!state.roomDoc.liveCollab.holdMode : true,
      vocabChips: preset.vocabChips || [],
      seeds: preset.seeds || [],
      pinnedIds: [],
      hiddenIds: [],
      approvedIds: [],
      aggTabId: MY_TAB_ID,
      aggAt: Date.now(),
      summary: { n: 0, items: [], dots: [], centroid: null, counts: (preset.options || []).map(() => 0), totalVotes: 0, ts: Date.now() }
    };
    state.collabPendingList = [];
    state.collabTeacherAuthors = {};
    state.localUi = { ...(state.localUi || {}), remoteCollabOpen: true, collabPeekOpen: false, showBoardQr: false };
    state.localBoardMode = 'STAGE';
    state.roomDoc = { ...state.roomDoc, liveCollab: payload, boardMode: 'STAGE' };
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), { liveCollab: payload, boardMode: 'STAGE', updatedAt: serverTimestamp() });
    setTimeout(() => scheduleCollabAggregateFlush(true), 200);
    playTone('ok');
  },

  async startLiveCollabCustom() {
    if (!state.isTeacher || !state.roomDoc || !state.activeRoomCode) return;
    const cur = getCur();
    const ses = cur.sessions[state.sessionIdx] || cur.sessions[0];
    const promptTxt = cleanCollabText(document.getElementById('collabCustomPrompt')?.value || '', 140);
    const modePick = document.getElementById('collabCustomMode')?.value || 'cloud';
    if (!promptTxt) {
      window.alert('Enter a short prompt first (e.g., Biggest delay at Jeddah Port?).');
      return;
    }
    const { vocabChips } = buildCollabPresets(ses, cur);
    const prevRound = Number(state.roomDoc.liveCollab?.roundId || 0);
    const nextRound = Math.min(99999, prevRound + 1);
    const isBoard2 = modePick === 'board2';
    const mode = modePick.startsWith('board') ? 'board' : modePick;
    const payload = {
      active: true,
      open: true,
      frozen: false,
      roundId: nextRound,
      mode,
      presetKey: 'CUSTOM',
      prompt: promptTxt,
      cols: isBoard2 ? ['Problem / Risk', 'Best Fix'] : mode === 'board' ? ['Class Ideas'] : [],
      axes: mode === 'matrix' ? { xLow: 'Low Effort', xHigh: 'High Effort', yLow: 'Low Impact', yHigh: 'High Impact' } : null,
      options: [],
      isSpectrum: false,
      correctAns: -1,
      rationale: '',
      revealAns: false,
      holdMode: true,
      vocabChips: mode === 'cloud' || mode === 'board' ? vocabChips : [],
      seeds: [],
      pinnedIds: [],
      hiddenIds: [],
      approvedIds: [],
      aggTabId: MY_TAB_ID,
      aggAt: Date.now(),
      summary: { n: 0, items: [], dots: [], centroid: null, counts: [], totalVotes: 0, ts: Date.now() }
    };
    state.collabPendingList = [];
    state.collabTeacherAuthors = {};
    state.localUi = { ...(state.localUi || {}), collabCustomOpen: false, collabPeekOpen: false, showBoardQr: false };
    state.localBoardMode = 'STAGE';
    state.roomDoc = { ...state.roomDoc, liveCollab: payload, boardMode: 'STAGE' };
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), { liveCollab: payload, boardMode: 'STAGE', updatedAt: serverTimestamp() });
    setTimeout(() => scheduleCollabAggregateFlush(true), 200);
    playTone('ok');
  },

  async stopLiveCollab() {
    if (!state.isTeacher || !state.roomDoc || !state.activeRoomCode) return;
    state.localBoardMode = 'SLIDES';
    state.roomDoc = { ...state.roomDoc, boardMode: 'SLIDES', liveCollab: { ...(state.roomDoc.liveCollab || {}), active: false, open: false } };
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.active': false,
      'liveCollab.open': false,
      boardMode: 'SLIDES',
      updatedAt: serverTimestamp()
    });
    playTone('click');
  },

  async toggleCollabFreeze() {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode) return;
    const nextFrozen = !state.roomDoc.liveCollab.frozen;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.frozen': nextFrozen,
      updatedAt: serverTimestamp()
    });
    if (nextFrozen) setTimeout(() => scheduleCollabAggregateFlush(true), 150);
    playTone('click');
  },

  async toggleCollabHoldMode() {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode) return;
    const nextHold = !(state.roomDoc.liveCollab.holdMode !== false);
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.holdMode': nextHold,
      updatedAt: serverTimestamp()
    });
    setTimeout(() => scheduleCollabAggregateFlush(true), 150);
    playTone('click');
  },

  async clearLiveCollabRound() {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode) return;
    const lc = state.roomDoc.liveCollab;
    const nextRound = Math.min(99999, Number(lc.roundId || 0) + 1);
    state.collabPendingList = [];
    state.collabTeacherAuthors = {};
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.roundId': nextRound,
      'liveCollab.frozen': false,
      'liveCollab.revealAns': false,
      'liveCollab.pinnedIds': [],
      'liveCollab.hiddenIds': [],
      'liveCollab.approvedIds': [],
      'liveCollab.aggTabId': MY_TAB_ID,
      'liveCollab.aggAt': Date.now(),
      'liveCollab.summary': { n: 0, items: [], dots: [], centroid: null, counts: (lc.options || []).map(() => 0), totalVotes: 0, ts: Date.now() },
      updatedAt: serverTimestamp()
    });
    playTone('ok');
  },

  async revealCollabPoll() {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode) return;
    const nextRev = !state.roomDoc.liveCollab.revealAns;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.revealAns': nextRev,
      'liveCollab.frozen': nextRev ? true : state.roomDoc.liveCollab.frozen,
      updatedAt: serverTimestamp()
    });
    playTone('ok');
  },

  async approveCollabEntry(entryId) {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode || !entryId) return;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.approvedIds': arrayUnion(entryId),
      updatedAt: serverTimestamp()
    });
    setTimeout(() => scheduleCollabAggregateFlush(true), 120);
    playTone('ok');
  },

  async approveAllCollabPending() {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode) return;
    const ids = (state.collabPendingList || []).map((p) => p.id).filter(Boolean);
    if (!ids.length) return;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.approvedIds': arrayUnion(...ids),
      updatedAt: serverTimestamp()
    });
    state.localUi = { ...(state.localUi || {}), collabPeekOpen: false };
    setTimeout(() => scheduleCollabAggregateFlush(true), 120);
    playTone('ok');
  },

  async hideCollabEntry(entryId) {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode || !entryId) return;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.hiddenIds': arrayUnion(entryId),
      updatedAt: serverTimestamp()
    });
    setTimeout(() => scheduleCollabAggregateFlush(true), 120);
    playTone('click');
  },

  async pinCollabEntry(entryId) {
    if (!state.isTeacher || !state.roomDoc?.liveCollab || !state.activeRoomCode || !entryId) return;
    const pinned = state.roomDoc.liveCollab.pinnedIds || [];
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'liveCollab.pinnedIds': pinned.includes(entryId) ? arrayRemove(entryId) : arrayUnion(entryId),
      updatedAt: serverTimestamp()
    });
    setTimeout(() => scheduleCollabAggregateFlush(true), 120);
    playTone('click');
  },

  toggleCollabAnon(checked) {
    state.collabLocal = { ...(state.collabLocal || {}), anon: !!checked };
  },

  setCollabStudentCol(colIdx) {
    state.collabLocal = { ...(state.collabLocal || {}), col: Number(colIdx) === 1 ? 1 : 0 };
    render();
  },

  submitCollabFromInput() {
    const inp = document.getElementById('collabTextInput');
    const txt = inp ? inp.value : '';
    const col = Number(state.collabLocal?.col || 0);
    if (!cleanCollabText(txt, 120)) return;
    window.AIS.submitCollabEntry(txt, col, false);
    if (inp) inp.value = '';
  },

  async submitCollabEntry(rawText, col = 0, isChip = false) {
    const uid = state.user?.uid;
    const lc = state.roomDoc?.liveCollab;
    if (!uid || !state.activeRoomCode || !lc?.active || !lc.open || lc.frozen) return;
    const roundId = Number(lc.roundId || 1);
    const maxLen = lc.mode === 'cloud' ? 40 : 120;
    const text = cleanCollabText(rawText, maxLen);
    if (!text) return;

    const prev = state.collabLocal && Number(state.collabLocal.roundId) === roundId ? state.collabLocal : { roundId, anon: true, col: 0, entries: [], echoIds: [], choice: -1, xy: null };
    const entryId = `e_${uid.slice(0, 6)}_${Date.now().toString(36).slice(-5)}`;
    const nextEntries = [...(prev.entries || []), { id: entryId, text, col: col === 1 ? 1 : 0, isChip: !!isChip }].slice(-3);
    state.collabLocal = { ...prev, roundId, entries: nextEntries };
    const payload = {
      uid,
      roundId,
      anon: prev.anon !== false,
      displayName: String(state.userProfile?.displayName || state.user?.displayName || 'Student').slice(0, 80),
      entries: nextEntries,
      echoIds: (prev.echoIds || []).slice(0, 8),
      updatedAt: serverTimestamp()
    };
    if (typeof prev.choice === 'number' && prev.choice >= 0) payload.choice = prev.choice;
    if (Array.isArray(prev.xy) && prev.xy.length === 2) payload.xy = prev.xy;
    await setDoc(doc(db, 'rooms', state.activeRoomCode, 'collabResponses', uid), payload, { merge: true }).catch(() => {});
    playTone('ok');
    render();
  },

  async toggleCollabEcho(itemId) {
    const uid = state.user?.uid;
    const lc = state.roomDoc?.liveCollab;
    if (!uid || !state.activeRoomCode || !lc?.active || !lc.open || lc.frozen || !itemId) return;
    const roundId = Number(lc.roundId || 1);
    const prev = state.collabLocal && Number(state.collabLocal.roundId) === roundId ? state.collabLocal : { roundId, anon: true, col: 0, entries: [], echoIds: [], choice: -1, xy: null };
    const set = new Set(prev.echoIds || []);
    if (set.has(itemId)) set.delete(itemId);
    else if (set.size < 8) set.add(itemId);
    const nextEcho = [...set].slice(0, 8);
    state.collabLocal = { ...prev, roundId, echoIds: nextEcho };
    await setDoc(doc(db, 'rooms', state.activeRoomCode, 'collabResponses', uid), {
      uid,
      roundId,
      anon: prev.anon !== false,
      displayName: String(state.userProfile?.displayName || state.user?.displayName || 'Student').slice(0, 80),
      entries: (prev.entries || []).slice(0, 3),
      echoIds: nextEcho,
      updatedAt: serverTimestamp()
    }, { merge: true }).catch(() => {});
    playTone('click');
    render();
  },

  async submitCollabVote(choiceIdx) {
    const uid = state.user?.uid;
    const lc = state.roomDoc?.liveCollab;
    if (!uid || !state.activeRoomCode || !lc?.active || !lc.open || lc.frozen) return;
    const roundId = Number(lc.roundId || 1);
    const prev = state.collabLocal && Number(state.collabLocal.roundId) === roundId ? state.collabLocal : { roundId, anon: true, col: 0, entries: [], echoIds: [], choice: -1, xy: null };
    const c = Math.max(0, Math.min(10, Number(choiceIdx)));
    state.collabLocal = { ...prev, roundId, choice: c };
    await setDoc(doc(db, 'rooms', state.activeRoomCode, 'collabResponses', uid), {
      uid,
      roundId,
      anon: prev.anon !== false,
      displayName: String(state.userProfile?.displayName || state.user?.displayName || 'Student').slice(0, 80),
      choice: c,
      updatedAt: serverTimestamp()
    }, { merge: true }).catch(() => {});
    playTone('ok');
    render();
  },

  handleCollabMatrixPointerUp(evt) {
    const pad = document.getElementById('collabMatrixPad');
    if (!pad) return;
    const now = Date.now();
    if (now - collabLastMatrixWriteMs < 800) return; // Spark-safe 800ms cooldown, pointerup ONLY!
    collabLastMatrixWriteMs = now;
    const rect = pad.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, Math.round(((evt.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(0, Math.min(100, Math.round((1 - (evt.clientY - rect.top) / rect.height) * 100)));
    window.AIS.submitCollabMatrixDot(x, y);
  },

  async submitCollabMatrixDot(x, y) {
    const uid = state.user?.uid;
    const lc = state.roomDoc?.liveCollab;
    if (!uid || !state.activeRoomCode || !lc?.active || !lc.open || lc.frozen) return;
    const roundId = Number(lc.roundId || 1);
    const prev = state.collabLocal && Number(state.collabLocal.roundId) === roundId ? state.collabLocal : { roundId, anon: true, col: 0, entries: [], echoIds: [], choice: -1, xy: null };
    const xy = [Math.max(0, Math.min(100, Math.round(x))), Math.max(0, Math.min(100, Math.round(y)))];
    state.collabLocal = { ...prev, roundId, xy };
    await setDoc(doc(db, 'rooms', state.activeRoomCode, 'collabResponses', uid), {
      uid,
      roundId,
      anon: prev.anon !== false,
      displayName: String(state.userProfile?.displayName || state.user?.displayName || 'Student').slice(0, 80),
      xy,
      updatedAt: serverTimestamp()
    }, { merge: true }).catch(() => {});
    playTone('ok');
    render();
  },

  async markMixerPairDone() {
    const uid = state.user?.uid;
    if (!uid || !state.activeRoomCode || !state.roomDoc?.liveMixer) return;
    const prev = state.roomDoc.liveMixer.doneUids || [];
    if (prev.includes(uid)) return;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), { 'liveMixer.doneUids': [...prev, uid] }).catch(() => {});
    playTone('ok');
  },

  async verifyHalfMatchCode() {
    const uid = state.user?.uid;
    const me = state.roomDoc?.liveMixer?.assignments?.[uid];
    if (!me) return;
    const typed = (document.getElementById('halfPartnerCodeInput')?.value || '').trim().toUpperCase();
    if (!typed || !me.matchCodes?.includes(typed)) {
      state.mixerLocal = { ...state.mixerLocal, halfErr: `Not a match yet — keep asking classmates aloud!` };
      playTone('err');
      render();
      return;
    }
    state.mixerLocal = { ...state.mixerLocal, halfMatched: true, halfErr: '' };
    const prev = state.roomDoc.liveMixer.matchedUids || [];
    if (!prev.includes(uid)) {
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), { 'liveMixer.matchedUids': [...prev, uid] }).catch(() => {});
    }
    playTone('ok');
    render();
  },

  async verifyBingoCellCode(cellIdx) {
    const uid = state.user?.uid;
    const mixer = state.roomDoc?.liveMixer;
    const me = mixer?.assignments?.[uid];
    if (!me) return;
    const typed = (document.getElementById(`bingoCode_${cellIdx}`)?.value || '').trim().toUpperCase();
    const allowSelf = false;
    if (!typed || (!allowSelf && typed === me.myCode) || !mixer.validCodes?.[typed]) {
      state.mixerLocal = {
        ...state.mixerLocal,
        bingoErr: mixer.smallClassMode
          ? 'Ask a classmate or your instructor (Code: T1) for a 2-letter code!'
          : 'Ask a classmate for their 2-letter code!'
      };
      playTone('err');
      render();
      return;
    }
    const usedElsewhere =
      !mixer.smallClassMode &&
      Object.entries(state.mixerLocal?.bingoCells || {}).some(([k, name]) => Number(k) !== cellIdx && name === mixer.validCodes[typed]);
    if (usedElsewhere) {
      state.mixerLocal = { ...state.mixerLocal, bingoErr: 'Ask a DIFFERENT classmate for this box!' };
      playTone('err');
      render();
      return;
    }
    const nextCells = { ...(state.mixerLocal?.bingoCells || {}), [cellIdx]: mixer.validCodes[typed] };
    state.mixerLocal = { ...state.mixerLocal, bingoCells: nextCells, bingoErr: '' };
    if (Object.keys(nextCells).length >= 4) {
      const prev = mixer.bingoUids || [];
      if (!prev.includes(uid)) {
        await updateDoc(doc(db, 'rooms', state.activeRoomCode), { 'liveMixer.bingoUids': [...prev, uid] }).catch(() => {});
      }
    }
    playTone('ok');
    render();
  },

  startEngArcade(kind) {
    const cur = getCur();
    const maxIdx = getMaxUnlockedSessionIdx();
    const allowedCodes = new Set(cur.sessions.slice(0, maxIdx + 1).map((s) => s.code));
    const mix = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const filterPool = (arr) => {
      const f = (arr || []).filter((x) => allowedCodes.has(x.s));
      return mix(f.length >= 2 ? f : arr || []);
    };
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);

    if (kind === 'taboo') {
      state.arcade = { active: 'taboo', pool: filterPool(cur.arcade?.tabooCards), idx: 0, score: 0, streak: 0, time: 45, showHint: false, over: false };
    } else if (kind === 'bomb') {
      state.arcade = { active: 'bomb', pool: filterPool(cur.arcade?.wordBombs), idx: 0, score: 0, streak: 0, time: 15, over: false };
    } else if (kind === 'scramble') {
      const pool = filterPool(cur.arcade?.wordScrambles);
      const word = String(pool[0]?.word || 'SHIFT');
      state.arcade = { active: 'scramble', pool, idx: 0, score: 0, streak: 0, letters: mix(word.split('')), builtIdx: [], showHint: false, over: false };
    } else {
      state.arcade = { active: 'truths', pool: filterPool(cur.arcade?.twoTruths), idx: 0, score: 0, streak: 0, picked: null, over: false };
    }

    if (kind === 'taboo' || kind === 'bomb') {
      arcadeTickTimer = setInterval(() => {
        if (!state.arcade || state.arcade.over) return;
        state.arcade.time = Math.max(0, state.arcade.time - 1);
        const sp = document.getElementById('arcTimerSpan');
        if (sp) sp.textContent = `${state.arcade.time}s`;
        if (state.arcade.time === 0) {
          if (kind === 'bomb') {
            playTone('err');
            state.arcade.time = 15;
            state.arcade.idx += 1;
            render();
          } else {
            state.arcade.over = true;
            clearInterval(arcadeTickTimer);
            playTone('ok');
            render();
          }
        }
      }, 1000);
    }
    playTone('ok');
    render();
  },

  engArcadeAction(action, payload) {
    const a = state.arcade;
    if (!a) return;
    if (action === 'taboo_hit') { a.score += 1; a.idx += 1; a.showHint = false; playTone('ok'); }
    else if (action === 'taboo_skip') { a.idx += 1; a.showHint = false; playTone('click'); }
    else if (action === 'taboo_hint') { a.showHint = !a.showHint; }
    else if (action === 'bomb_next') { a.idx += 1; a.time = 15; playTone('ok'); }
    else if (action === 'scr_tap') {
      if (!a.builtIdx.includes(payload)) {
        a.builtIdx = [...a.builtIdx, payload];
        const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
        if (a.builtIdx.map((i) => a.letters[i]).join('') === String(card.word || '')) {
          a.score += 1;
          playTone('ok');
        } else {
          playTone('click');
        }
      }
    } else if (action === 'scr_reset') { a.builtIdx = []; }
    else if (action === 'scr_next') {
      a.idx += 1;
      a.builtIdx = [];
      a.showHint = false;
      const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
      a.letters = String(card.word || 'SHIFT').split('').sort(() => Math.random() - 0.5);
    } else if (action === 'truth_pick') {
      if (a.picked !== null) return;
      a.picked = payload;
      const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
      if (payload === card.bugIdx) { a.score += 1; a.streak += 1; playTone('ok'); }
      else { a.streak = 0; playTone('err'); }
    } else if (action === 'truth_next') {
      a.idx += 1;
      a.picked = null;
    }
    render();
  },

  setPaperFilter(key, val) {
    if (key === 'scope') state.paperFilterScope = val;
    if (key === 'cat') state.paperFilterCat = val;
    render();
  },

  async resetLiveClassActivities() {
    if (!state.isTeacher || !state.roomDoc || !state.activeRoomCode) return;
    if (!window.confirm('Reset live class activities for all students? Their private Study record will stay safe.')) return;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      liveRunId: String(Date.now()),
      extraTimeBoard: null,
      liveCollab: { active: false, open: false },
      liveMixer: { active: false },
      boardMode: 'SLIDES',
      boardAudioOpen: false,
      updatedAt: new Date().toISOString()
    });
    state.localBoardMode = 'SLIDES';
    state.localBoardAudioOpen = false;
    state.localProjectedExtraTime = null;
    state.collabPendingList = [];
    state.collabTeacherAuthors = {};
    collabResponsesRaw = [];
    playTone('ok');
  },

  switchMainTab(tab) {
    if (!state.isTeacher && state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false) {
      playTone('err');
      return;
    }
    if (state.isTeacher && ['COHORTS', 'PAPER', 'EXTRA_TIME'].includes(tab)) {
      state.studentPreviewMode = false;
    }
    state.mainTab = tab;
    if (tab !== 'ARCADE' && arcadeTickTimer) {
      clearInterval(arcadeTickTimer);
      arcadeTickTimer = null;
    }
    if (state.isTeacher && state.roomDoc?.isOpen && state.activeRoomCode && ['SHIFT', 'STUDY', 'PROJECT', 'ARCADE'].includes(tab)) {
      syncTeacherStudyStateToRoom();
    }
    render();
  },

  selectSession(idx) {
    if (!state.isTeacher) {
      if (isStudentLockedToLiveRoomSession()) {
        playTone('err');
        return;
      }
      if (idx > getMaxUnlockedSessionIdx()) {
        playTone('err');
        return;
      }
    }
    state.sessionIdx = idx;
    state.localBoardMode = 'SLIDES';
    state.localBoardAudioOpen = false;
    state.localUi = { ...(state.localUi || {}), showBoardQr: false };
    if (state.activeCourse) {
      state.sessionIdxByCourse = { ...(state.sessionIdxByCourse || {}), [state.activeCourse]: idx };
    }
    persistLocal();
    const ses = getCur().sessions[idx];
      if (state.isTeacher) {
        // Auto-unlock this lesson for the cohort on /corridor/global so future lessons remain locked until taught!
        const curMax = typeof state.corridorDoc?.maxUnlockedIdx === 'number' ? state.corridorDoc.maxUnlockedIdx : 0;
        if (idx > curMax) {
          bumpCorridorTwin({ maxUnlockedIdx: idx });
        }
      }
      if (state.isTeacher && state.roomDoc && state.activeRoomCode) {
        updateDoc(doc(db, 'rooms', state.activeRoomCode), {
          sessionCode: ses.code,
          ramadanMode: !!ses.isRamadanDefault,
          phase: 'BRIEFING',
          boardMode: 'SLIDES',
          boardAudioOpen: false,
          focusPointIdx: null,
          maxUnlockedPhase: 1,
          eyesUpLocked: false,
          activeTwist: null,
          extraTimeBoard: null,
          liveCollab: null,
          liveMixer: null,
          updatedAt: new Date().toISOString()
        }).catch(() => {});
      }
      state.localProjectedExtraTime = null;
      render();
    },

  goPhase(phaseId) {
    const lockedToTeacher = !state.isTeacher && !!state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false;
    if (lockedToTeacher && phaseId !== state.roomDoc.phase) {
      playTone('err');
      return;
    }
    const targetNum = PHASE_ORDER[phaseId] || 1;
    if (!state.isTeacher && targetNum > getMaxUnlockedPhaseNum()) {
      playTone('err');
      return;
    }
    state.activePhase = phaseId;
    if (state.isTeacher && state.roomDoc && state.activeRoomCode) {
      window.AIS.setRoomPhase(phaseId);
    } else {
      pingStudentPresence({ currentStage: phaseId });
      render();
    }
  },

  adjustScale(delta) {
    state.scale = Math.max(0.85, Math.min(1.3, +(state.scale + delta).toFixed(2)));
    document.documentElement.style.setProperty('--scale', state.scale);
    persistLocal();
  },

  toggleSoundBtn() {
    toggleSound();
    render();
  },

  // Teacher Smartboard Room Actions
  async createLiveRoom(forceTemp = false) {
    if (!state.isTeacher || !state.user) return;
    const activeCohortObj = !forceTemp
      ? state.cohortsList.find((c) => c.cohortId === state.activeCohortId) || null
      : null;
    const custom = (document.getElementById('customRoomInput')?.value || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const autoCode = Array.from({ length: 4 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
    // Cohort rooms use deterministic cohortId (zero room code, isolated per cohort).
    // Temp classrooms use a unique 4-letter code so simultaneous teachers never collide!
    const isTempRoom = !activeCohortObj || !!forceTemp;
    const roomCode = isTempRoom ? (custom.length >= 3 && !forceTemp ? custom : autoCode) : activeCohortObj.cohortId;
    const ses = getCur().sessions[state.sessionIdx];
    const ramadanMode = !!ses.isRamadanDefault;
    const unlock = computeAutoUnlock(ramadanMode);

    await setDoc(doc(db, 'rooms', roomCode), {
      roomCode,
      isTempRoom,
      courseCode: state.activeCourse || 'AIS215',
      cohortId: isTempRoom ? '' : activeCohortObj.cohortId,
      cohortName: isTempRoom ? `Temp Class ${roomCode}` : activeCohortObj.cohortName,
      hostEmail: state.user.email || '',
      activeTab: state.mainTab === 'COHORTS' || state.mainTab === 'PAPER' || state.mainTab === 'EXTRA_TIME' ? 'SHIFT' : state.mainTab,
      liveRunId: String(Date.now()),
      teacherUid: state.user.uid,
      sessionCode: ses.code,
      isOpen: true,
      ramadanMode,
      autoUnlockAt: unlock.autoUnlockAt,
      autoUnlockLabel: unlock.autoUnlockLabel,
      phase: state.activePhase || 'BRIEFING',
      boardMode: 'SLIDES',
      boardAudioOpen: false,
      maxUnlockedPhase: PHASE_ORDER[state.activePhase] || 1,
      strictLock: true,
      eyesUpLocked: false,
      activeTwist: null,
      arena: {
        mode: ses.recommendedArena || 'BLITZ',
        status: 'LOBBY',
        qIndex: 0,
        totalQ: ramadanMode ? 8 : 10,
        roundOpen: false,
        raidSla: 78
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    const curMax = typeof state.corridorDoc?.maxUnlockedIdx === 'number' ? state.corridorDoc.maxUnlockedIdx : 0;
    if (state.sessionIdx > curMax) {
      await bumpCorridorTwin({ maxUnlockedIdx: state.sessionIdx });
    }
    connectToRoom(roomCode);
    playTone('ok');
  },

  async extendLiveRoomAutoUnlock(extraMins = 15) {
    if (!state.isTeacher || !state.roomDoc || !state.activeRoomCode) return;
    const curMs = Date.parse(state.roomDoc.autoUnlockAt || '');
    const baseMs = Number.isFinite(curMs) && curMs > Date.now() ? curMs : Date.now();
    const nextMs = baseMs + extraMins * 60 * 1000;
    const clock = formatRiyadhClock(nextMs);
    const patch = {
      autoUnlockAt: new Date(nextMs).toISOString(),
      autoUnlockLabel: `Auto-unlocks ${clock} (extended)`,
      updatedAt: new Date().toISOString()
    };
    state.roomDoc = { ...state.roomDoc, ...patch };
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), patch);
    playTone('ok');
    render();
  },

  async closeLiveRoom() {
    if (!state.isTeacher || !state.activeRoomCode) return;
    try {
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        isOpen: false,
        'arena.roundOpen': false,
        updatedAt: new Date().toISOString()
      });
    } catch (_) {}
    window.AIS.leaveLiveRoom();
  },

  async toggleRoomRamadan() {
    if (!state.isTeacher || !state.roomDoc) return;
    const nextRamadan = !state.roomDoc.ramadanMode;
    const unlock = computeAutoUnlock(nextRamadan);
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      ramadanMode: nextRamadan,
      autoUnlockAt: unlock.autoUnlockAt,
      autoUnlockLabel: unlock.autoUnlockLabel,
      updatedAt: new Date().toISOString()
    });
  },

  toggleRosterDrawer() {
    state.showRosterDrawer = !state.showRosterDrawer;
    render();
  },

  setTeacherViewMode(mode) {
    state.studentPreviewMode = false;
    state.teacherViewMode = mode === 'MOBILE' ? 'MOBILE' : 'PROJECTOR';
    state.mainTab = 'SHIFT';
    render();
  },

  openTeacherPortal() {
    if (!state.isTeacher) return;
    state.studentPreviewMode = false;
    state.mainTab = 'SHIFT';
    state.teacherViewMode = window.innerWidth <= 860 ? 'MOBILE' : 'PROJECTOR';
    render();
  },

  setRemoteTab(tab) {
    state.remoteTab = tab;
    render();
  },

  setRemoteProgressFilter(f) {
    state.remoteProgressFilter = f;
    render();
  },

  setExtraTimeSubTab(sub) {
    state.extraTimeSubTab = sub;
    render();
  },

  async projectExtraTimeCard(kind, idx = 0) {
    if (!state.isTeacher) return;
    const ses = getCur().sessions[state.sessionIdx];
    const pocket = getTeacherPocket()?.[ses?.code] || {};
    const existing = state.roomDoc?.extraTimeBoard || state.localProjectedExtraTime || null;
    const payload = buildExtraTimeBoardPayload(ses, pocket.extraTime, kind, idx, existing, null);
    if (!payload) return;
    if (state.roomDoc?.isOpen && state.activeRoomCode) {
      state.localBoardMode = 'STAGE';
      state.localUi = { ...(state.localUi || {}), showBoardQr: false };
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        extraTimeBoard: payload,
        boardMode: 'STAGE',
        updatedAt: new Date().toISOString()
      });
    } else {
      state.localProjectedExtraTime = payload;
    }
    playTone('ok');
    render();
  },

  async pushExtraTimeTwist(kind, idx = 0, twistIdx = 0) {
    if (!state.isTeacher) return;
    const ses = getCur().sessions[state.sessionIdx];
    const pocket = getTeacherPocket()?.[ses?.code] || {};
    const existing = state.roomDoc?.extraTimeBoard || state.localProjectedExtraTime || null;
    const payload = buildExtraTimeBoardPayload(ses, pocket.extraTime, kind, idx, existing, twistIdx);
    if (!payload) return;
    if (state.roomDoc?.isOpen && state.activeRoomCode) {
      state.localBoardMode = 'STAGE';
      state.localUi = { ...(state.localUi || {}), showBoardQr: false };
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        extraTimeBoard: payload,
        boardMode: 'STAGE',
        updatedAt: new Date().toISOString()
      });
    } else {
      state.localProjectedExtraTime = payload;
    }
    playTone('ok');
    render();
  },

  async clearExtraTimeBoard() {
    if (!state.isTeacher) return;
    state.localProjectedExtraTime = null;
    state.localBoardMode = 'SLIDES';
    if (state.roomDoc?.isOpen && state.activeRoomCode) {
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        extraTimeBoard: null,
        boardMode: 'SLIDES',
        updatedAt: new Date().toISOString()
      });
    }
    render();
  },

  printExtraTimeLessonSheet() {
    if (!state.isTeacher) return;
    const cur = getCur();
    const ses = cur.sessions[state.sessionIdx];
    const et = getTeacherPocket()?.[ses?.code]?.extraTime;
    if (!ses || !et) return;
    let printRoot = document.getElementById('extraTimePrintRoot');
    if (!printRoot) {
      printRoot = document.createElement('div');
      printRoot.id = 'extraTimePrintRoot';
      document.body.appendChild(printRoot);
    }
    printRoot.innerHTML = renderExtraTimePrintSheetHtml(ses, et, cur.courseCode || state.activeCourse || '');
    document.body.classList.add('printing-extra-time-sheet');
    const cleanup = () => {
      document.body.classList.remove('printing-extra-time-sheet');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
    setTimeout(cleanup, 1500);
  },

  async refreshOpenRooms() {
    if (!state.isTeacher) return;
    const curCourse = String(state.activeCourse || '').toUpperCase();
    if (!curCourse) {
      state.openTeacherRooms = [];
      return;
    }
    try {
      const qRooms = query(collection(db, 'rooms'), where('isOpen', '==', true));
      const snap = await getDocs(qRooms);
      const list = [];
      snap.forEach((d) => {
        const data = d.data();
        if (isRoomAutoUnlocked(data)) return;
        if (String(data.courseCode || '').toUpperCase() !== curCourse) return;
        list.push(data);
      });
      state.openTeacherRooms = list;
      // NEVER hijack another teacher's simultaneous cohort room!
      // Only auto-connect when our explicitly selected cohort matches an open room.
      if (!state.activeRoomCode && state.activeCohortId) {
        const exact = list.find((r) => r.cohortId === state.activeCohortId);
        if (exact) {
          connectToRoom(exact.roomCode);
          return;
        }
      }
      render();
    } catch (_) {}
  },

  async setRoomPhase(phaseId) {
    state.activePhase = phaseId;
    if (state.isTeacher && state.roomDoc) {
      const targetNum = PHASE_ORDER[phaseId] || 1;
      const prevMax = Number(state.roomDoc.maxUnlockedPhase || 1);
      const patch = {
        phase: phaseId,
        maxUnlockedPhase: Math.max(prevMax, targetNum),
        eyesUpLocked: false,
        updatedAt: new Date().toISOString()
      };
      if (phaseId !== 'BRIEFING') patch.focusPointIdx = null;
      if (phaseId === 'ARENA') {
        patch.boardMode = 'STAGE';
        state.localBoardMode = 'STAGE';
        state.localUi = { ...(state.localUi || {}), showBoardQr: false };
      }
      // Optimistically update local roomDoc so the Remote step cockpit switches immediately!
      state.roomDoc = { ...state.roomDoc, ...patch };
      render();
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), patch);
      return;
    }
    render();
  },

  async toggleRoomStrictLock() {
    if (!state.isTeacher || !state.roomDoc) return;
    const curStrict = state.roomDoc.strictLock !== false;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      strictLock: !curStrict,
      updatedAt: new Date().toISOString()
    });
    playTone('ok');
  },

  // Dynamic N-Online Jigsaw Orchestration
  async generateLiveJigsawPods() {
    if (!state.isTeacher || !state.roomDoc) return;
    const ses = getCur().sessions[state.sessionIdx];
    const online = state.onlineStudents.length > 0 ? state.onlineStudents : state.presenceList;
    if (online.length === 0) {
      alert('No students are online yet! Ask students to scan the QR code or sign in at slaksa.web.app.');
      return;
    }

    const pods = buildDynamicJigsawPods(online, ses, !!state.roomDoc.ramadanMode);
    const batch = writeBatch(db);

    // Clear previous pods first
    (state.allPods || []).forEach((old) => {
      batch.delete(doc(db, 'rooms', state.activeRoomCode, 'pods', old.podId));
    });

    pods.forEach((p) => {
      batch.set(doc(db, 'rooms', state.activeRoomCode, 'pods', p.podId), {
        ...p,
        updatedAt: new Date().toISOString()
      });
      p.members.forEach((m) => {
        batch.set(
          doc(db, 'rooms', state.activeRoomCode, 'presence', m.uid),
          { uid: m.uid, podId: p.podId, role: m.roleTitle.slice(0, 55), updatedAt: new Date().toISOString() },
          { merge: true }
        );
      });
    });

    batch.update(doc(db, 'rooms', state.activeRoomCode), {
      phase: 'JIGSAW',
      podCount: pods.length,
      updatedAt: new Date().toISOString()
    });

    await batch.commit();
    state.activePhase = 'JIGSAW';
    playTone('ok');
  },

  async slotUnassignedStudents() {
    if (!state.isTeacher || !state.roomDoc) return;
    const pods = [...(state.allPods || [])];
    if (pods.length === 0) {
      return window.AIS.generateLiveJigsawPods();
    }
    const assigned = new Set();
    pods.forEach((p) => (p.memberUids || []).forEach((u) => assigned.add(u)));
    const unassigned = state.onlineStudents.filter((s) => !assigned.has(s.uid));
    if (unassigned.length === 0) {
      alert('All currently online trainees are already assigned to an active pod!');
      return;
    }

    const ses = getCur().sessions[state.sessionIdx];
    const batch = writeBatch(db);
    unassigned.forEach((stu) => {
      pods.sort((a, b) => (a.memberUids?.length || 0) - (b.memberUids?.length || 0));
      const smallest = pods[0];
      const seatRoleIdx = (smallest.memberUids?.length || 0) % 4;
      const packet = mergeRolesForSeat(ses.liveJigsaw.roles, [seatRoleIdx]);
      smallest.memberUids = [...(smallest.memberUids || []), stu.uid];
      smallest.members = [
        ...(smallest.members || []),
        {
          uid: stu.uid,
          displayName: (stu.displayName || 'Trainee').slice(0, 75),
          traineeId: (stu.traineeId || '').slice(0, 36),
          roleKey: packet.roleKey,
          roleTitle: packet.title.slice(0, 90)
        }
      ];
      smallest.assignments = { ...(smallest.assignments || {}), [stu.uid]: packet };

      batch.set(doc(db, 'rooms', state.activeRoomCode, 'pods', smallest.podId), {
        ...smallest,
        updatedAt: new Date().toISOString()
      });
      batch.set(
        doc(db, 'rooms', state.activeRoomCode, 'presence', stu.uid),
        { uid: stu.uid, podId: smallest.podId, role: packet.title.slice(0, 55), updatedAt: new Date().toISOString() },
        { merge: true }
      );
    });
    await batch.commit();
    playTone('ok');
  },

  async toggleEyesUpLock() {
    if (!state.isTeacher || !state.roomDoc) return;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      eyesUpLocked: !state.roomDoc.eyesUpLocked,
      updatedAt: new Date().toISOString()
    });
  },

  async toggleGlobalEyesUp() {
    if (!state.isTeacher || !state.roomDoc) return;
    const next = !state.roomDoc.eyesUpLocked;
    state.roomDoc = { ...state.roomDoc, eyesUpLocked: next };
    render();
    try {
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        eyesUpLocked: next,
        updatedAt: new Date().toISOString()
      });
    } catch (e) {
      console.warn('toggleGlobalEyesUp failed:', e);
    }
  },

  async setBoardMode(mode) {
    const allowed = ['SLIDES', 'VIDEO_0', 'VIDEO_1', 'AUDIO', 'STAGE'];
    const clean = allowed.includes(mode) ? mode : 'SLIDES';
    state.localBoardMode = clean;
    state.localUi = { ...(state.localUi || {}), showBoardQr: false };
    if (state.roomDoc) {
      state.roomDoc = { ...state.roomDoc, boardMode: clean };
    }
    render();
    if (state.isTeacher && state.roomDoc && state.activeRoomCode) {
      try {
        await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
          boardMode: clean,
          updatedAt: new Date().toISOString()
        });
      } catch (e) {
        console.warn('setBoardMode failed:', e);
      }
    }
  },

  async toggleBoardAudio(forceState) {
    const curOpen = state.roomDoc
      ? !!(state.roomDoc.boardAudioOpen || state.roomDoc.boardMode === 'AUDIO')
      : !!state.localBoardAudioOpen;
    const next = typeof forceState === 'boolean' ? forceState : !curOpen;
    state.localBoardAudioOpen = next;
    if (!next) state.smartboardAudioScriptOpen = false;
    const patch = { boardAudioOpen: next };
    if (next) {
      state.localUi = { ...(state.localUi || {}), showBoardQr: false };
      if (state.localBoardMode === 'VIDEO_0' || state.localBoardMode === 'VIDEO_1' || state.localBoardMode === 'AUDIO') {
        state.localBoardMode = 'SLIDES';
      }
      if (state.roomDoc && ['VIDEO_0', 'VIDEO_1', 'AUDIO'].includes(state.roomDoc.boardMode)) {
        patch.boardMode = 'SLIDES';
      }
    } else if (state.roomDoc?.boardMode === 'AUDIO') {
      patch.boardMode = 'SLIDES';
    }
    if (state.roomDoc) {
      state.roomDoc = { ...state.roomDoc, ...patch };
    }
    render();
    if (state.isTeacher && state.roomDoc && state.activeRoomCode) {
      try {
        await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
          ...patch,
          updatedAt: new Date().toISOString()
        });
      } catch (e) {
        console.warn('toggleBoardAudio failed:', e);
      }
    }
  },

  setSmartboardAudioSpeed(rate) {
    const clean = Number(rate) === 0.85 ? 0.85 : 1.0;
    state.smartboardAudioSpeed = clean;
    const el = document.getElementById('smartboardAudioEl');
    if (el) el.playbackRate = clean;
    const b085 = document.getElementById('sbAudioSpd085');
    const b100 = document.getElementById('sbAudioSpd100');
    if (b085) b085.classList.toggle('is-active', clean < 1);
    if (b100) b100.classList.toggle('is-active', clean >= 1);
  },

  toggleBoardAudioScript(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !state.smartboardAudioScriptOpen;
    state.smartboardAudioScriptOpen = next;
    const box = document.getElementById('smartboardAudioScriptBox');
    if (box) box.style.display = next ? 'block' : 'none';
    const btn = document.getElementById('sbAudioScriptBtn');
    if (btn) {
      btn.classList.toggle('is-active', next);
      btn.textContent = next ? '📄 Hide Script' : '📄 Script';
    }
  },

  openSoloArenaPreview(sessionCode) {
    state.studentPreviewMode = true;
    state.mainTab = 'SHIFT';
    state.activePhase = 'ARENA';
    window.AIS.startSoloArena(sessionCode);
  },

  toggleSmartboardFullscreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
      return;
    }
    const el = document.getElementById('smartboardStage');
    if (el?.requestFullscreen) el.requestFullscreen();
  },

  async toggleStudentSlides() {
    if (!state.isTeacher || !state.roomDoc) return;
    const next = !state.roomDoc.showSlidesOnStudentPhones;
    state.roomDoc = { ...state.roomDoc, showSlidesOnStudentPhones: next };
    render();
    try {
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        showSlidesOnStudentPhones: next,
        updatedAt: new Date().toISOString()
      });
    } catch (e) {
      console.warn('toggleStudentSlides failed:', e);
    }
  },

  toggleStudentPreview() {
    if (!state.isTeacher) return;
    state.studentPreviewMode = !state.studentPreviewMode;
    if (state.studentPreviewMode && (state.mainTab === 'COHORTS' || state.mainTab === 'PAPER' || state.mainTab === 'EXTRA_TIME')) {
      state.mainTab = 'SHIFT';
    }
    render();
  },

  async broadcastWorkplaceTwist() {
    if (!state.isTeacher || !state.roomDoc) return;
    const ses = getCur().sessions[state.sessionIdx];
    const nextTwist = state.roomDoc.activeTwist
      ? null
      : { id: 'tw_' + Date.now(), text: ses.liveJigsaw.twistAlert };
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      activeTwist: nextTwist,
      updatedAt: new Date().toISOString()
    });
  },

  async healPod(podId) {
    if (!state.isTeacher || !state.roomDoc) return;
    const pod = state.allPods.find((p) => p.podId === podId);
    if (!pod) return;
    const heal = buildHealedPodPayload(pod, new Set(pod.loggedUids || []));
    await updateDoc(doc(db, 'rooms', state.activeRoomCode, 'pods', podId), {
      ...heal,
      updatedAt: new Date().toISOString()
    });
    playTone('ok');
  },

  // Student Jigsaw Verification & Consensus
  async verifyMyJigsawStation(optIdx) {
    if (!state.myPod || !state.user || !state.activeRoomCode) return;
    const uid = state.user.uid;
    const packet = (state.myPod.assignments || {})[uid];
    if (!packet) return;

    if (optIdx !== packet.verifyAns) {
      playTone('err');
      alert('Re-read your station bullet clues carefully and pick the exact fact from your desk!');
      return;
    }

    playTone('ok');
    const podRef = doc(db, 'rooms', state.activeRoomCode, 'pods', state.myPod.podId);
    const clueRef = doc(db, 'rooms', state.activeRoomCode, 'pods', state.myPod.podId, 'clues', uid);

    await setDoc(clueRef, {
      uid,
      displayName: (state.userProfile?.displayName || 'Trainee').slice(0, 75),
      role: packet.roleKey.slice(0, 75),
      roleTitle: packet.title.slice(0, 95),
      choice: optIdx,
      clueText: (packet.facts?.[0] || '').slice(0, 500),
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });

    const nextLogged = Array.from(new Set([...(state.myPod.loggedUids || []), uid])).slice(0, 12);
    await updateDoc(podRef, {
      loggedUids: nextLogged,
      updatedAt: new Date().toISOString()
    });
    await pingStudentPresence({ stage2Done: true });
  },

  async submitPodConsensus(choiceIdx) {
    if (!state.myPod || !state.user || !state.activeRoomCode) return;
    const ses = getCur().sessions[state.sessionIdx];
    const isBest = choiceIdx === ses.liveJigsaw.bestDecision;
    playTone(isBest ? 'fanfare' : 'warn');

    const podRef = doc(db, 'rooms', state.activeRoomCode, 'pods', state.myPod.podId);
    await updateDoc(podRef, {
      podDecision: { choiceIdx, isOptimal: isBest },
      decisionByUid: state.user.uid,
      decisionByName: (state.userProfile?.displayName || 'Podmate').slice(0, 75),
      solved: isBest,
      updatedAt: new Date().toISOString()
    });
  },

  // Stage 1 Interactive Labs & 100-Shipment AI Simulator
  toggleUiFlag(key) {
    state.localUi[key] = !state.localUi[key];
    render();
  },

  tapLabOrder(sc, origIdx) {
    const k = 'ord_' + sc;
    const cur = Array.isArray(state.labState[k]) ? [...state.labState[k]] : [];
    const pos = cur.indexOf(origIdx);
    if (pos >= 0) cur.splice(pos, 1);
    else cur.push(origIdx);
    state.labState[k] = cur;
    persistLocal();
    render();
  },

  resetLab(sc) {
    const token = `_${sc}_`;
    const suffix = `_${sc}`;
    Object.keys(state.labState || {}).forEach((k) => {
      if (k === `exit_chk_${sc}`) return;
      if (k.includes(token) || k.endsWith(suffix)) {
        delete state.labState[k];
      }
    });
    persistLocal();
    playTone('ok');
    render();
  },

  resetSim(sc) {
    delete state.simChoices[sc];
    delete state.simResults[sc];
    persistLocal();
    playTone('ok');
    render();
  },

  resetJigsawLocal(sc) {
    Object.keys(state.localUi || {}).forEach((k) => {
      if (k.startsWith(`jg`) && k.includes(sc)) {
        delete state.localUi[k];
      }
    });
    Object.keys(state.labState || {}).forEach((k) => {
      if (k.startsWith(`jg_`) && k.includes(sc)) {
        delete state.labState[k];
      }
    });
    persistLocal();
    playTone('ok');
    render();
  },

  resetTicket(sc) {
    delete state.ticketSubmitted[sc];
    delete state.ticketDrafts[sc];
    delete state.ticketRulePick[sc];
    delete state.labState[`exit_chk_${sc}`];
    delete state.localUi[`opt_note_${sc}`];
    delete state.localUi[`bp_mod_${sc}`];
    persistLocal();
    playTone('ok');
    render();
  },

  resetLessonActivities(sc) {
    if (!window.confirm(`Reset all Step 1–4 activities for ${sc}? Your private Study record stays safe.`)) return;
    const token = `_${sc}_`;
    const suffix = `_${sc}`;
    Object.keys(state.labState || {}).forEach((k) => {
      if (k.includes(token) || k.endsWith(suffix)) {
        delete state.labState[k];
      }
    });
    delete state.simChoices[sc];
    delete state.simResults[sc];
    delete state.ticketSubmitted[sc];
    delete state.ticketDrafts[sc];
    delete state.ticketRulePick[sc];
    Object.keys(state.localUi || {}).forEach((k) => {
      if ((k.startsWith('jg') || k.startsWith('opt_note_') || k.startsWith('bp_mod_')) && k.includes(sc)) {
        delete state.localUi[k];
      }
    });
    if (state.soloArena?.sessionCode === sc) state.soloArena = null;
    persistLocal();
    playTone('ok');
    render();
  },

  tapLabChoice(key, val) {
    state.labState[key] = val;
    persistLocal();
    playTone('ok');
    render();
  },

  tapLabToggle(key) {
    state.labState[key] = !state.labState[key];
    persistLocal();
    render();
  },

  toggleGridCell(sc, sIdx, cellIdx, maxPick = 3) {
    const pk = `gr_pick_${sc}_${sIdx}`;
    const ck = `gr_chk_${sc}_${sIdx}`;
    delete state.labState[ck];
    const cur = Array.isArray(state.labState[pk]) ? [...state.labState[pk]] : [];
    const pos = cur.indexOf(cellIdx);
    if (pos >= 0) cur.splice(pos, 1);
    else if (cur.length < Math.max(1, maxPick)) cur.push(cellIdx);
    else {
      cur.shift();
      cur.push(cellIdx);
    }
    state.labState[pk] = cur;
    persistLocal();
    playTone('ok');
    render();
  },

  checkGridScenario(sc, sIdx) {
    state.labState[`gr_chk_${sc}_${sIdx}`] = true;
    persistLocal();
    playTone('ok');
    render();
  },

  resetGridScenario(sc, sIdx) {
    delete state.labState[`gr_pick_${sc}_${sIdx}`];
    delete state.labState[`gr_chk_${sc}_${sIdx}`];
    persistLocal();
    render();
  },

  pickSimControl(sc, ctrlIdx, optIdx) {
    const cur = state.simChoices[sc] ? [...state.simChoices[sc]] : [0, 0, 0];
    cur[ctrlIdx] = optIdx;
    state.simChoices[sc] = cur;
    persistLocal();
    render();
  },

  async run100ShipmentSim(sc) {
    const ses = getCur().sessions.find((s) => s.code === sc);
    if (!ses) return;
    const sim = ses.aiSim;
    const picks = state.simChoices[sc] || [0, 0, 0];
    let rightSwitches = 0;
    sim.controls.forEach((c, idx) => {
      if (picks[idx] === c.best) rightSwitches++;
    });

    const slaPct = [48, 68, 84, 98][rightSwitches];
    const errPct = [19.4, 11.2, 4.8, 0.6][rightSwitches];
    const sarSaved = [0, 18500, 46000, 92000][rightSwitches];

    const logs =
      rightSwitches === 3
        ? [
            `[00.4s] Batch 01–35 (${ses.corridorHub}): Clean intake verified • 0 data silos.`,
            `[01.2s] Batch 36–70: Smart rule processed normal traffic automatically at 12× manual speed.`,
            `[02.1s] Shipment #JED-409 Edge Case Flagged → Routed safely to Human-in-the-Loop Supervisor!`,
            `[02.9s] RESULT: ${sim.goodOutcome}`
          ]
        : [
            `[00.6s] Batch 01–40 (${ses.corridorHub}): Running with ${3 - rightSwitches} uncalibrated switch(es)...`,
            `[01.7s] ⚠️ WARNING on Shipment #RYD-218: ${sim.trapNote}`,
            `[02.8s] Tune your ${3 - rightSwitches} suboptimal switch(es) above and re-run to hit ≥95% Corridor SLA!`
          ];

    state.simResults[sc] = { slaPct, errPct, sarSaved, rightSwitches, logs };
    recordStudyAttempt({
      sessionCode: sc,
      type: 'Simulation Test',
      score: `${slaPct}% (${rightSwitches}/3)`,
      rule: sim.title || '',
      note: ''
    });
    playTone(rightSwitches === 3 ? 'fanfare' : 'warn');
    render();

    if (rightSwitches === 3) {
      await pingStudentPresence({ stage1Done: true, stage1Score: slaPct });
      await bumpCorridorTwin({ throughput: 25, cold: 0.3, sar: 12000 });
    }
  },

  // Phase 4 Exit Check (Paper Sketch + 3 Tap Checks + Rule Tap + Optional Short Note)
  toggleExitCheck(sc, idx) {
    const key = 'exit_chk_' + sc;
    const cur = { ...(state.labState[key] || {}) };
    cur[idx] = !cur[idx];
    state.labState[key] = cur;
    persistLocal();
    playTone('ok');
    render();
  },

  pickTicketRule(sc, val) {
    state.ticketRulePick[sc] = val;
    persistLocal();
    playTone('ok');
    render();
  },

  appendTicketKeyword(sc, kw) {
    const cur = (state.ticketDrafts[sc] || '').trim();
    const next = cur ? `${cur} ${kw}` : kw;
    state.ticketDrafts[sc] = next;
    persistLocal();
    render();
    const box = document.getElementById(`exitNoteBox_${sc}`);
    if (box) box.focus();
  },

  inputTicketText(sc, val) {
    state.ticketDrafts[sc] = val;
    persistLocal();
  },

  async submitWorkTicket(sc) {
    const checkedMap = state.labState['exit_chk_' + sc] || {};
    const checkedCount = [0, 1, 2].filter((i) => !!checkedMap[i]).length;
    const txt = (state.ticketDrafts[sc] || '').trim();
    if (checkedCount < 3 && txt.length < 10) {
      playTone('warn');
      alert('Please draw your 4 boxes on blank A4 paper and tap all 3 checkboxes above first!');
      return;
    }
    const ses = getCur().sessions.find((s) => s.code === sc);
    const rule = state.ticketRulePick[sc] || ses?.liveJigsaw?.decisions?.[0] || '';
    const finalNote = txt || `Checked all 3 A4 paper sketch boxes (${checkedCount}/3)`;
    state.ticketSubmitted[sc] = true;
    recordStudyAttempt({
      sessionCode: sc,
      type: 'Exit Check',
      score: `${checkedCount}/3 checks`,
      rule: rule.slice(0, 140),
      note: txt.slice(0, 200)
    });
    playTone('ok');

    if (state.user && state.activeRoomCode && !state.isTeacher) {
      try {
        await setDoc(doc(db, 'rooms', state.activeRoomCode, 'deliverables', state.user.uid), {
          uid: state.user.uid,
          displayName: (state.userProfile?.displayName || 'Trainee').slice(0, 75),
          traineeId: (state.userProfile?.traineeId || '').slice(0, 36),
          sessionCode: sc,
          selectedOption: rule.slice(0, 450),
          ticketText: finalNote.slice(0, 2000),
          submittedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });
        await pingStudentPresence({ stage3Done: true });
      } catch (_) {}
    }

    // Award +50 XP to student account
    if (state.user && !state.isTeacher && state.userProfile) {
      const doneList = Array.isArray(state.userProfile.completedSessions)
        ? [...state.userProfile.completedSessions]
        : [];
      if (!doneList.includes(sc)) doneList.push(sc);
      const nextXp = (state.userProfile.xp || 0) + 50;
      const rank =
        nextXp >= 600
          ? 'Autonomous Corridor Governor'
          : nextXp >= 250
            ? 'AI Copilot Specialist'
            : 'Connected Ops Analyst';
      updateDoc(doc(db, 'users', state.user.uid), {
        xp: nextXp,
        eraRank: rank,
        completedSessions: doneList.slice(0, 45),
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    }

    render();
  },

  // Phase 5 Live Multiplayer Showdown Arena (Teacher Host + Student Tactile Client)
  async selectArenaMode(modeId) {
    if (!state.isTeacher || !state.roomDoc) return;
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'arena.mode': modeId,
      'arena.status': 'LOBBY',
      'arena.roundOpen': false,
      updatedAt: new Date().toISOString()
    });
  },

  async startArenaShowdown(modeId) {
    if (!state.isTeacher || !state.roomDoc) return;
    const ses = getCur().sessions[state.sessionIdx];
    state.arenaDeck = buildArenaDeck(ses, modeId, !!state.roomDoc.ramadanMode);
    state.arenaScoresMap = {};
    state.arenaStreaksMap = {};

    // Clear previous arenaAnswers in batch
    const oldSnap = await getDocs(collection(db, 'rooms', state.activeRoomCode, 'arenaAnswers'));
    if (!oldSnap.empty) {
      const b = writeBatch(db);
      oldSnap.forEach((d) => b.delete(d.ref));
      await b.commit();
    }

    const firstPrompt = buildPublicQuestionPrompt(state.arenaDeck[0], 0, state.arenaDeck.length, modeId);
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      phase: 'ARENA',
      boardMode: 'STAGE',
      arena: {
        mode: modeId,
        status: 'QUESTION',
        qIndex: 0,
        totalQ: state.arenaDeck.length,
        roundOpen: true,
        questionPrompt: firstPrompt,
        revealAnswer: null,
        leaderboardTop: [],
        podLeaderboard: [],
        raidSla: 78
      },
      updatedAt: new Date().toISOString()
    });
    state.activePhase = 'ARENA';
    state.localBoardMode = 'STAGE';
    state.localUi = { ...(state.localUi || {}), showBoardQr: false };
  },

  async revealArenaRound() {
    if (!state.isTeacher || !state.roomDoc?.arena) return;
    const ses = getCur().sessions[state.sessionIdx];
    const arena = state.roomDoc.arena;
    if (!state.arenaDeck.length) {
      state.arenaDeck = buildArenaDeck(ses, arena.mode, !!state.roomDoc.ramadanMode);
    }
    const qIdx = arena.qIndex || 0;
    const item = state.arenaDeck[qIdx];
    if (!item) return;

    // Build uid -> pod lookup from current pods
    const podLookup = {};
    (state.allPods || []).forEach((p) => {
      (p.memberUids || []).forEach((u) => {
        podLookup[u] = { podName: p.podName, hubBadge: p.hubBadge };
      });
    });

    const scored = scoreArenaRound({
      item,
      qIndex: qIdx,
      modeId: arena.mode,
      roundAnswers: state.arenaRoundAnswers,
      prevScores: state.arenaScoresMap,
      prevStreaks: state.arenaStreaksMap,
      podLookup,
      prevRaidSla: arena.raidSla || 78
    });

    state.arenaScoresMap = scored.nextScores;
    state.arenaStreaksMap = scored.nextStreaks;

    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'arena.status': 'REVEAL',
      'arena.roundOpen': false,
      'arena.revealAnswer': scored.revealPayload,
      'arena.leaderboardTop': scored.leaderboardTop,
      'arena.podLeaderboard': scored.podLeaderboard,
      'arena.raidSla': scored.nextRaidSla,
      updatedAt: new Date().toISOString()
    });

    if (item.kind === 'ROGUE_AI' && scored.correctCount > 0) {
      await bumpCorridorTwin({ overrides: scored.correctCount, zatca: 0.4, sar: 15000 });
    }
  },

  async nextArenaRound() {
    if (!state.isTeacher || !state.roomDoc?.arena) return;
    const ses = getCur().sessions[state.sessionIdx];
    const arena = state.roomDoc.arena;
    if (!state.arenaDeck.length) {
      state.arenaDeck = buildArenaDeck(ses, arena.mode, !!state.roomDoc.ramadanMode);
    }
    const nextIdx = (arena.qIndex || 0) + 1;
    if (nextIdx >= state.arenaDeck.length) {
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        'arena.status': 'PODIUM',
        'arena.roundOpen': false,
        updatedAt: new Date().toISOString()
      });
      await bumpCorridorTwin({ throughput: 40, bots: ses.era === 3 ? 1 : 0, sar: 25000 });
      return;
    }

    const prompt = buildPublicQuestionPrompt(
      state.arenaDeck[nextIdx],
      nextIdx,
      state.arenaDeck.length,
      arena.mode
    );
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      'arena.status': 'QUESTION',
      'arena.qIndex': nextIdx,
      'arena.roundOpen': true,
      'arena.questionPrompt': prompt,
      'arena.revealAnswer': null,
      updatedAt: new Date().toISOString()
    });
  },

  async tapLiveArenaAnswer(qIdx, choiceIdx) {
    if (!state.user || !state.activeRoomCode || !state.roomDoc?.arena?.roundOpen) return;
    const tapKey = `${state.activeRoomCode}_${qIdx}`;
    if (state.myArenaTaps[tapKey] !== undefined) return;

    state.myArenaTaps[tapKey] = choiceIdx;
    playTone('ok');
    render();

    const answerId = `${Math.trunc(qIdx)}_${state.user.uid}`;
    const responseMs = Math.max(
      250,
      Math.min(120000, Math.round(Date.now() - state.arenaQuestionOpenedLocalMs))
    );

    try {
      await setDoc(doc(db, 'rooms', state.activeRoomCode, 'arenaAnswers', answerId), {
        uid: state.user.uid,
        qIndex: Math.trunc(qIdx),
        choice: Math.trunc(choiceIdx),
        responseMs,
        displayName: (state.userProfile?.displayName || state.user.displayName || 'Trainee').slice(0, 75),
        traineeId: (state.userProfile?.traineeId || '').slice(0, 36),
        mode: String(state.roomDoc.arena.mode || 'BLITZ'),
        submittedAt: serverTimestamp()
      });
    } catch (err) {
      delete state.myArenaTaps[tapKey];
      render();
    }
  },

  startSoloArena(sc, modeId) {
    const ses = getCur().sessions.find((s) => s.code === sc);
    if (!ses) return;
    const deck = buildArenaDeck(ses, modeId, false);
    state.soloArena = { sessionCode: sc, mode: modeId, deck, idx: 0, score: 0, correct: 0, streak: 0, picked: null, done: false };
    render();
  },

  tapSoloArena(choiceIdx) {
    const solo = state.soloArena;
    if (!solo || solo.picked !== null) return;
    solo.picked = choiceIdx;
    const cur = solo.deck[solo.idx];
    if (choiceIdx === cur.ans) {
      solo.streak++;
      solo.correct++;
      solo.score += 700 + solo.streak * 100;
      playTone('ok');
    } else {
      solo.streak = 0;
      playTone('err');
    }
    render();
  },

  nextSoloArena() {
    const solo = state.soloArena;
    if (!solo) return;
    solo.idx++;
    solo.picked = null;
    if (solo.idx >= solo.deck.length) {
      solo.done = true;
      playTone('fanfare');
    }
    render();
  },

  // Day-1 Midterm & Final Study Hub Actions
  setStudyFilter(key, val) {
    state.studyFilter[key] = val;
    if (key !== 'limit') state.studyFilter.limit = 25;
    render();
  },

  filterStudyUnit(unitName) {
    state.studyFilter.unit = unitName;
    state.studyFilter.limit = 25;
    render();
  },

  async answerStudyMcq(qId, choiceIdx) {
    const q = getPractice150Q().find((x) => x.id === qId);
    if (!q) return;
    const ok = choiceIdx === q.answer;
    playTone(ok ? 'ok' : 'err');
    const statKey = getPracticeStatKey(qId);
    if (!state.userProfile) state.userProfile = { practiceStats: {} };
    const nextStats = { ...(state.userProfile.practiceStats || {}), [statKey]: { choice: choiceIdx, ok } };
    state.userProfile.practiceStats = nextStats;
    render();

    if (state.user && !state.isTeacher) {
      updateDoc(doc(db, 'users', state.user.uid), {
        practiceStats: capPracticeStatsForFirestore(nextStats),
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    }
  },

  resetStudyItem(qId) {
    const statKey = getPracticeStatKey(qId);
    if (!state.userProfile) state.userProfile = { practiceStats: {} };
    const nextStats = { ...(state.userProfile.practiceStats || {}) };
    delete nextStats[statKey];
    delete nextStats[qId];
    state.userProfile.practiceStats = nextStats;
    render();
  },

  inputStudyWritten(qId, val) {
    const statKey = getPracticeStatKey(qId);
    state.writtenPracticeDrafts[statKey] = val;
    render();
  },

  async saveStudyWritten(qId) {
    const q = getPractice150Q().find((x) => x.id === qId);
    if (!q) return;
    const statKey = getPracticeStatKey(qId);
    const text = (state.writtenPracticeDrafts[statKey] || state.writtenPracticeDrafts[qId] || '').trim();
    const wc = text ? text.split(/\s+/).length : 0;
    const kws = q.keywords || [];
    const hits = kws.filter((k) => text.toLowerCase().includes(k.toLowerCase()));
    const ok = wc >= (q.minWords || 15) && hits.length >= Math.min(2, kws.length);
    playTone(ok ? 'ok' : 'warn');

    if (!state.userProfile) state.userProfile = { practiceStats: {} };
    const nextStats = {
      ...(state.userProfile.practiceStats || {}),
      [statKey]: { ok, text: text.slice(0, 400) }
    };
    state.userProfile.practiceStats = nextStats;
    state.studyReveal[qId] = true;
    render();

    if (state.user && !state.isTeacher) {
      updateDoc(doc(db, 'users', state.user.uid), {
        practiceStats: capPracticeStatsForFirestore(nextStats),
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    }
  },

  toggleStudyModel(qId) {
    state.studyReveal[qId] = !state.studyReveal[qId];
    render();
  },

  // 20-Mark Practical Project Studio Actions
  async createProjectSquad() {
    if (!state.user) return;
    const squadName = (document.getElementById('newSquadName')?.value || '').trim() || 'SLA Smart Logistics Squad';
    const scenarioId = document.getElementById('newSquadScenario')?.value || getCur().projectScenarios[0].id;
    const scen = getCur().projectScenarios.find((s) => s.id === scenarioId) || getCur().projectScenarios[0];
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const squadId = 'SLA' + Array.from({ length: 3 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');

    const uid = state.user.uid;
    const myName = (state.userProfile?.displayName || state.user.displayName || 'Lead').slice(0, 75);
    const myId = (state.userProfile?.traineeId || 'SLA').slice(0, 36);

    const payload = {
      squadId,
      squadName: squadName.slice(0, 90),
      scenarioId,
      hubLocation: scen.hub.slice(0, 90),
      createdBy: uid,
      memberUids: [uid],
      memberProfiles: {
        [uid]: { displayName: myName, traineeId: myId, partRole: 'Part 1 Lead' }
      },
      part1: {
        slowTask: scen.painSummary,
        beforeSteps: ['', '', '', ''],
        dataColumns: scen.suggestedColumns,
        privacyRisk: ''
      },
      part2: {
        steps: (() => {
          const tools = getProjectTools();
          return [
            { tool: tools[0] || '', action: '' },
            { tool: tools[Math.min(2, tools.length - 1)] || '', action: '' },
            { tool: tools[Math.min(5, tools.length - 1)] || '', action: '' },
            { tool: tools[tools.length - 1] || '', action: '' }
          ];
        })()
      },
      part3: { role: '', context: '', format: '', hitlRule: '' },
      part4: { qaReadyNote: '' },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await setDoc(doc(db, 'projects', squadId), payload);
    if (!state.isTeacher) {
      await updateDoc(doc(db, 'users', uid), {
        projectSquadId: squadId,
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    }
    connectToProjectSquad(squadId);
    playTone('ok');
  },

  async joinProjectSquad() {
    if (!state.user) return;
    const code = (document.getElementById('joinSquadInput')?.value || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9_-]/g, '');
    if (!code) return;

    const pRef = doc(db, 'projects', code);
    const snap = await getDoc(pRef);
    if (!snap.exists()) {
      alert('No squad found with code ' + code + '. Double-check the 6-character code from your teammate!');
      return;
    }

    const data = snap.data();
    const uid = state.user.uid;
    const curMembers = [...(data.memberUids || [])];
    if (!curMembers.includes(uid)) {
      if (curMembers.length >= 5) {
        alert('This squad already has 5 members (maximum allowed).');
        return;
      }
      curMembers.push(uid);
      const profiles = {
        ...(data.memberProfiles || {}),
        [uid]: {
          displayName: (state.userProfile?.displayName || state.user.displayName || 'Teammate').slice(0, 75),
          traineeId: (state.userProfile?.traineeId || 'SLA').slice(0, 36),
          partRole: `Part ${Math.min(4, curMembers.length)} Lead`
        }
      };
      await updateDoc(pRef, {
        memberUids: curMembers,
        memberProfiles: profiles,
        updatedAt: new Date().toISOString()
      });
    }

    if (!state.isTeacher) {
      await updateDoc(doc(db, 'users', uid), {
        projectSquadId: code,
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    }
    connectToProjectSquad(code);
    playTone('ok');
  },

  openSquadByCode(code) {
    connectToProjectSquad(code);
  },

  leaveSquadView() {
    if (unsubProject) {
      unsubProject();
      unsubProject = null;
    }
    state.activeProject = null;
    render();
  },

  async refreshAllProjects() {
    if (!state.isTeacher) return;
    try {
      const snap = await getDocs(collection(db, 'projects'));
      const list = [];
      snap.forEach((d) => list.push(d.data()));
      state.allProjects = list;
      render();
    } catch (_) {}
  },

  async changeProjectScenario(scenId) {
    if (!state.activeProject) return;
    const scen = getCur().projectScenarios.find((s) => s.id === scenId);
    if (!scen) return;
    await updateDoc(doc(db, 'projects', state.activeProject.squadId), {
      scenarioId: scen.id,
      hubLocation: scen.hub.slice(0, 90),
      updatedAt: new Date().toISOString()
    });
  },

  async saveProjectPart1() {
    if (!state.activeProject) return;
    const editor = (state.userProfile?.displayName || state.user?.displayName || 'Squadmate').slice(0, 60);
    const part1 = {
      slowTask: (document.getElementById('p1_slowTask')?.value || '').slice(0, 1500),
      dataColumns: (document.getElementById('p1_columns')?.value || '').slice(0, 600),
      privacyRisk: (document.getElementById('p1_risk')?.value || '').slice(0, 800),
      beforeSteps: [0, 1, 2, 3].map((i) => (document.getElementById(`p1_bstep_${i}`)?.value || '').slice(0, 400)),
      lastEditedBy: editor
    };
    await updateDoc(doc(db, 'projects', state.activeProject.squadId), {
      part1,
      updatedAt: new Date().toISOString()
    });
    playTone('ok');
  },

  async saveProjectPart2() {
    if (!state.activeProject) return;
    const editor = (state.userProfile?.displayName || state.user?.displayName || 'Squadmate').slice(0, 60);
    const steps = [0, 1, 2, 3].map((i) => ({
      tool: (document.getElementById(`p2_tool_${i}`)?.value || '').slice(0, 120),
      action: (document.getElementById(`p2_act_${i}`)?.value || '').slice(0, 500)
    }));
    await updateDoc(doc(db, 'projects', state.activeProject.squadId), {
      part2: { steps, lastEditedBy: editor },
      updatedAt: new Date().toISOString()
    });
    playTone('fanfare');
  },

  async saveProjectPart3() {
    if (!state.activeProject) return;
    const editor = (state.userProfile?.displayName || state.user?.displayName || 'Squadmate').slice(0, 60);
    const part3 = {
      role: (document.getElementById('p3_role')?.value || '').slice(0, 400),
      context: (document.getElementById('p3_context')?.value || '').slice(0, 1200),
      format: (document.getElementById('p3_format')?.value || '').slice(0, 500),
      hitlRule: (document.getElementById('p3_hitl')?.value || '').slice(0, 1000),
      lastEditedBy: editor
    };
    await updateDoc(doc(db, 'projects', state.activeProject.squadId), {
      part3,
      updatedAt: new Date().toISOString()
    });
    playTone('ok');
  },

  async saveProjectPart4() {
    if (!state.activeProject) return;
    const qaReadyNote = (document.getElementById('p4_notes')?.value || '').slice(0, 2000);
    await updateDoc(doc(db, 'projects', state.activeProject.squadId), {
      part4: { qaReadyNote },
      updatedAt: new Date().toISOString()
    });
    playTone('ok');
  },

  startShowcaseTimer(memberCount = 4) {
    if (showcaseTimer) clearInterval(showcaseTimer);
    let left = 300;
    const per = Math.round(300 / Math.max(1, memberCount));
    const el = document.getElementById('showcaseTimerBanner');
    if (el) el.style.display = 'block';
    const tick = () => {
      const b = document.getElementById('showcaseTimerBanner');
      if (!b) {
        clearInterval(showcaseTimer);
        return;
      }
      const speakerNum = Math.min(memberCount, Math.floor((300 - left) / per) + 1);
      const mm = String(Math.floor(left / 60)).padStart(2, '0');
      const ss = String(left % 60).padStart(2, '0');
      b.textContent = `🎙️ LIVE 5-MINUTE SHOWCASE: ${mm}:${ss} remaining • Spotlight Speaker #${speakerNum} of ${memberCount}`;
      if (left > 0 && (300 - left) % per === 0 && left < 300) playTone('twist');
      if (left <= 0) {
        clearInterval(showcaseTimer);
        b.textContent = '🏁 5:00 Complete! Open Floor for Quick Instructor Q&A!';
        playTone('fanfare');
      }
      left--;
    };
    tick();
    showcaseTimer = setInterval(tick, 1000);
  },

  async submitTeacherProjectGrade() {
    if (!state.isTeacher || !state.activeProject) return;
    const isHse = String(state.activeCourse || '').toUpperCase() === 'HSE215';
    const p1 = Math.max(0, Math.min(5, Number(document.getElementById('gr_p1')?.value || 0)));
    const p2 = Math.max(0, Math.min(isHse ? 5 : 6, Number(document.getElementById('gr_p2')?.value || 0)));
    const p3 = Math.max(0, Math.min(5, Number(document.getElementById('gr_p3')?.value || 0)));
    const p4 = Math.max(0, Math.min(isHse ? 5 : 4, Number(document.getElementById('gr_p4')?.value || 0)));
    const feedback = (document.getElementById('gr_fb')?.value || '').slice(0, 600);
    await updateDoc(doc(db, 'projects', state.activeProject.squadId), {
      rubricGrade: { p1, p2, p3, p4, total: p1 + p2 + p3 + p4, feedback },
      updatedAt: new Date().toISOString()
    });
    playTone('fanfare');
    window.AIS.refreshAllProjects();
  },

  startFtoArcade(kind) {
    const cur = getCur();
    const maxIdx = getMaxUnlockedSessionIdx();
    const allowedCodes = new Set(cur.sessions.slice(0, maxIdx + 1).map((s) => s.code));
    const mix = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const filterPool = (arr) => {
      const f = (arr || []).filter((x) => allowedCodes.has(x.s));
      return mix(f.length >= 2 ? f : arr || []);
    };
    const fa = cur.arcade?.ftoArcade || {};
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);

    if (kind === 'cargo') {
      state.arcade = { active: 'cargo', pool: filterPool(fa.cargoMatch), idx: 0, score: 0, streak: 0, time: 45, msg: '', over: false };
      arcadeTickTimer = setInterval(() => {
        if (!state.arcade || state.arcade.over) return;
        state.arcade.time = Math.max(0, state.arcade.time - 1);
        const sp = document.getElementById('arcTimerSpan');
        if (sp) sp.textContent = `${state.arcade.time}s`;
        if (state.arcade.time === 0) {
          state.arcade.over = true;
          clearInterval(arcadeTickTimer);
          playTone('ok');
          render();
        }
      }, 1000);
    } else if (kind === 'customs') {
      state.arcade = { active: 'customs', pool: filterPool(fa.customsStamp), idx: 0, score: 0, streak: 0, msg: '', over: false };
    } else {
      state.arcade = { active: 'quote', pool: filterPool(fa.quoteDuel), idx: 0, score: 0, streak: 0, picked: null, over: false };
    }
    playTone('ok');
    render();
  },

  ftoArcadeAction(action, payload) {
    const a = state.arcade;
    if (!a) return;
    const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
    if (action === 'cargo_pick') {
      const ok = Number(payload) === Number(card.modeIdx);
      if (ok) { a.score += 10; a.streak += 1; a.msg = `✅ ${card.why || 'Right mode!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Try another mode!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'customs_pick') {
      const ok = Boolean(payload) === Boolean(card.isClear);
      if (ok) { a.score += 1; a.streak += 1; a.msg = `✅ ${card.why || 'Right stamp!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Check the customs rule!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'quote_pick') {
      if (a.picked !== null) return;
      a.picked = payload;
      if (payload === card.best) { a.score += 1; a.streak += 1; playTone('ok'); }
      else { a.streak = 0; playTone('err'); }
    } else if (action === 'quote_next') {
      a.idx += 1;
      a.picked = null;
    }
    render();
  },

  startRloArcade(kind) {
    const cur = getCur();
    const maxIdx = getMaxUnlockedSessionIdx();
    const allowedCodes = new Set(cur.sessions.slice(0, maxIdx + 1).map((s) => s.code));
    const mix = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const filterPool = (arr) => {
      const f = (arr || []).filter((x) => allowedCodes.has(x.s));
      return mix(f.length >= 2 ? f : arr || []);
    };
    const ra = cur.arcade?.rloArcade || {};
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);

    if (kind === 'bot') {
      state.arcade = { active: 'bot', pool: filterPool(ra.botMatch), idx: 0, score: 0, streak: 0, time: 45, msg: '', over: false };
    } else if (kind === 'interlock') {
      state.arcade = { active: 'interlock', pool: filterPool(ra.interlockCheck), idx: 0, score: 0, streak: 0, time: 45, msg: '', over: false };
    } else {
      state.arcade = { active: 'fault', pool: filterPool(ra.faultHunter), idx: 0, score: 0, streak: 0, picked: null, over: false };
    }
    if (kind === 'bot' || kind === 'interlock') {
      arcadeTickTimer = setInterval(() => {
        if (!state.arcade || state.arcade.over) return;
        state.arcade.time = Math.max(0, state.arcade.time - 1);
        const sp = document.getElementById('arcTimerSpan');
        if (sp) sp.textContent = `${state.arcade.time}s`;
        if (state.arcade.time === 0) {
          state.arcade.over = true;
          clearInterval(arcadeTickTimer);
          playTone('ok');
          render();
        }
      }, 1000);
    }
    playTone('ok');
    render();
  },

  rloArcadeAction(action, payload) {
    const a = state.arcade;
    if (!a) return;
    const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
    if (action === 'bot_pick') {
      const ok = Number(payload) === Number(card.botIdx);
      if (ok) { a.score += 10; a.streak += 1; a.msg = `✅ ${card.why || 'Right machine!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Check the robot spec!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'int_pick') {
      const ok = Boolean(payload) === Boolean(card.isSafe);
      if (ok) { a.score += 10; a.streak += 1; a.msg = `✅ ${card.why || 'Safe call!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Check safety interlock!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'fault_pick') {
      if (a.picked !== null) return;
      a.picked = payload;
      if (payload === card.best) { a.score += 1; a.streak += 1; playTone('ok'); }
      else { a.streak = 0; playTone('err'); }
    } else if (action === 'fault_next') {
      a.idx += 1;
      a.picked = null;
    }
    render();
  },

  startScmArcade(kind) {
    const cur = getCur();
    const maxIdx = getMaxUnlockedSessionIdx();
    const allowedCodes = new Set(cur.sessions.slice(0, maxIdx + 1).map((s) => s.code));
    const mix = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const filterPool = (arr) => {
      const f = (arr || []).filter((x) => allowedCodes.has(x.s));
      return mix(f.length >= 2 ? f : arr || []);
    };
    const sa = cur.arcade?.scmArcade || {};
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);

    if (kind === 'scor') {
      state.arcade = { active: 'scor', pool: filterPool(sa.scorSprint), idx: 0, score: 0, streak: 0, time: 45, msg: '', over: false };
      arcadeTickTimer = setInterval(() => {
        if (!state.arcade || state.arcade.over) return;
        state.arcade.time = Math.max(0, state.arcade.time - 1);
        const sp = document.getElementById('arcTimerSpan');
        if (sp) sp.textContent = `${state.arcade.time}s`;
        if (state.arcade.time === 0) {
          state.arcade.over = true;
          clearInterval(arcadeTickTimer);
          playTone('ok');
          render();
        }
      }, 1000);
    } else if (kind === 'waste') {
      state.arcade = { active: 'waste', pool: filterPool(sa.wasteSpot), idx: 0, score: 0, streak: 0, picked: null, over: false };
    } else {
      state.arcade = { active: 'esg', pool: filterPool(sa.esgPitch), idx: 0, score: 0, streak: 0, picked: null, over: false };
    }
    playTone('ok');
    render();
  },

  scmArcadeAction(action, payload) {
    const a = state.arcade;
    if (!a) return;
    const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
    if (action === 'scor_pick') {
      const ok = Number(payload) === Number(card.stageIdx);
      if (ok) { a.score += 10; a.streak += 1; a.msg = `✅ ${card.why || 'Exact SCOR stage!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Check the SCOR stage!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'waste_pick' || action === 'esg_pick') {
      if (a.picked !== null) return;
      a.picked = payload;
      if (payload === card.best) { a.score += 1; a.streak += 1; playTone('ok'); }
      else { a.streak = 0; playTone('err'); }
    } else if (action === 'waste_next' || action === 'esg_next') {
      a.idx += 1;
      a.picked = null;
    }
    render();
  },

  startHseArcade(kind) {
    const cur = getCur();
    const maxIdx = getMaxUnlockedSessionIdx();
    const allowedCodes = new Set(cur.sessions.slice(0, maxIdx + 1).map((s) => s.code));
    const mix = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const filterPool = (arr) => {
      const f = (arr || []).filter((x) => allowedCodes.has(x.s));
      return mix(f.length >= 2 ? f : arr || []);
    };
    const ha = cur.arcade?.hseArcade || {};
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);

    if (kind === 'ptwgate') {
      state.arcade = { active: 'ptwgate', pool: filterPool(ha.ptwGate), idx: 0, score: 0, streak: 0, time: 45, msg: '', over: false };
      arcadeTickTimer = setInterval(() => {
        if (!state.arcade || state.arcade.over) return;
        state.arcade.time = Math.max(0, state.arcade.time - 1);
        const sp = document.getElementById('arcTimerSpan');
        if (sp) sp.textContent = `${state.arcade.time}s`;
        if (state.arcade.time === 0) {
          state.arcade.over = true;
          clearInterval(arcadeTickTimer);
          playTone('ok');
          render();
        }
      }, 1000);
    } else if (kind === 'kpi') {
      state.arcade = { active: 'kpi', pool: filterPool(ha.kpiTriager), idx: 0, score: 0, streak: 0, picked: null, over: false };
    } else {
      state.arcade = { active: 'ecospill', pool: filterPool(ha.ecoSpill), idx: 0, score: 0, streak: 0, picked: null, over: false };
    }
    playTone('ok');
    render();
  },

  hseArcadeAction(action, payload) {
    const a = state.arcade;
    if (!a) return;
    const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
    if (action === 'ptw_pick') {
      const ok = Boolean(payload) === Boolean(card.clear);
      if (ok) { a.score += 10; a.streak += 1; a.msg = `✅ ${card.why || 'Safe gate call!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Check the PTW / safety rule!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'kpi_pick' || action === 'eco_pick') {
      if (a.picked !== null) return;
      a.picked = payload;
      if (payload === card.best) { a.score += 1; a.streak += 1; playTone('ok'); }
      else { a.streak = 0; playTone('err'); }
    } else if (action === 'kpi_next' || action === 'eco_next') {
      a.idx += 1;
      a.picked = null;
    }
    render();
  },

  startOhsArcade(kind) {
    const cur = getCur();
    const maxIdx = getMaxUnlockedSessionIdx();
    const allowedCodes = new Set(cur.sessions.slice(0, maxIdx + 1).map((s) => s.code));
    const mix = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const filterPool = (arr) => {
      const f = (arr || []).filter((x) => allowedCodes.has(x.s));
      return mix(f.length >= 2 ? f : arr || []);
    };
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);

    if (kind === 'stopwork') {
      state.arcade = { active: 'stopwork', pool: filterPool(cur.arcade?.stopWorkCards), idx: 0, score: 0, streak: 0, time: 45, msg: '', over: false };
      arcadeTickTimer = setInterval(() => {
        if (!state.arcade || state.arcade.over) return;
        state.arcade.time = Math.max(0, state.arcade.time - 1);
        const sp = document.getElementById('arcTimerSpan');
        if (sp) sp.textContent = `${state.arcade.time}s`;
        if (state.arcade.time === 0) {
          state.arcade.over = true;
          clearInterval(arcadeTickTimer);
          playTone('ok');
          render();
        }
      }, 1000);
    } else if (kind === 'crisis') {
      state.arcade = { active: 'crisis', pool: filterPool(cur.arcade?.emergencyDrills), idx: 0, score: 0, streak: 0, picked: null, over: false };
    } else {
      state.arcade = { active: 'gear', pool: filterPool(cur.arcade?.gearMatches), idx: 0, score: 0, streak: 0, picked: null, over: false };
    }
    playTone('ok');
    render();
  },

  ohsArcadeAction(action, payload) {
    const a = state.arcade;
    if (!a) return;
    if (action === 'sw_pick') {
      const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
      const ok = !!payload === !!card.isSafe;
      if (ok) { a.score += 10; a.streak += 1; a.msg = `✅ ${card.why || 'Safe call!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Check safety rule!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'cr_pick' || action === 'gr_pick') {
      if (a.picked !== null) return;
      a.picked = payload;
      const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
      if (payload === card.best) { a.score += 1; a.streak += 1; playTone('ok'); }
      else { a.streak = 0; playTone('err'); }
    } else if (action === 'cr_next' || action === 'gr_next') {
      a.idx += 1;
      a.picked = null;
    }
    render();
  },

  startSskArcade(kind) {
    const cur = getCur();
    const maxIdx = getMaxUnlockedSessionIdx();
    const allowedCodes = new Set(cur.sessions.slice(0, maxIdx + 1).map((s) => s.code));
    const mix = (arr) => [...arr].sort(() => Math.random() - 0.5);
    const filterPool = (arr) => {
      const f = (arr || []).filter((x) => allowedCodes.has(x.s));
      return mix(f.length >= 2 ? f : arr || []);
    };
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);

    if (kind === 'flags') {
      state.arcade = { active: 'flags', pool: filterPool(cur.arcade?.vibeFlags), idx: 0, score: 0, streak: 0, time: 45, msg: '', over: false };
    } else if (kind === 'drama') {
      state.arcade = { active: 'drama', pool: filterPool(cur.arcade?.dramaFixes), idx: 0, score: 0, streak: 0, picked: null, over: false };
    } else {
      state.arcade = { active: 'hotseat', pool: filterPool(cur.arcade?.hotSeat), idx: 0, score: 0, streak: 0, time: 15, over: false };
    }

    if (kind === 'flags' || kind === 'hotseat') {
      arcadeTickTimer = setInterval(() => {
        if (!state.arcade || state.arcade.over) return;
        state.arcade.time = Math.max(0, state.arcade.time - 1);
        const sp = document.getElementById('arcTimerSpan');
        if (sp) sp.textContent = `${state.arcade.time}s`;
        if (state.arcade.time === 0) {
          if (kind === 'hotseat') {
            playTone('err');
            state.arcade.time = 15;
            state.arcade.idx += 1;
            render();
          } else {
            state.arcade.over = true;
            clearInterval(arcadeTickTimer);
            playTone('ok');
            render();
          }
        }
      }, 1000);
    }
    playTone('ok');
    render();
  },

  sskArcadeAction(action, payload) {
    const a = state.arcade;
    if (!a) return;
    if (action === 'flag_pick') {
      const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
      const ok = !!payload === !!card.isGreen;
      if (ok) { a.score += 10; a.streak += 1; a.msg = `✅ ${card.why || 'Spot on!'}`; playTone('ok'); }
      else { a.streak = 0; a.msg = `❌ ${card.why || 'Check the better habit!'}`; playTone('err'); }
      a.idx += 1;
    } else if (action === 'drama_pick') {
      if (a.picked !== null) return;
      a.picked = payload;
      const card = a.pool[a.idx % Math.max(1, a.pool.length)] || {};
      if (payload === card.best) { a.score += 1; a.streak += 1; playTone('ok'); }
      else { a.streak = 0; playTone('err'); }
    } else if (action === 'drama_next') {
      a.idx += 1;
      a.picked = null;
    } else if (action === 'hot_next') {
      a.idx += 1;
      a.time = 15;
      playTone('ok');
    }
    render();
  },

  // Unwind Arcade Mini-Games
  startArcade(kind) {
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);
    if (kind === 'belt') {
      state.arcade = {
        active: 'belt',
        pool: [...getCur().arcade.beltRush].sort(() => Math.random() - 0.5),
        idx: 0,
        score: 0,
        streak: 0,
        lives: 3,
        time: 60,
        over: false,
        msg: 'Sort each parcel into the right tech lane!'
      };
      arcadeTickTimer = setInterval(() => {
        state.arcade.time--;
        const s = document.getElementById('arcTimerSpan');
        if (s) s.textContent = state.arcade.time + 's';
        if (state.arcade.time <= 0) {
          clearInterval(arcadeTickTimer);
          state.arcade.over = true;
          render();
        }
      }, 1000);
    } else if (kind === 'blitz') {
      state.arcade = {
        active: 'blitz',
        pool: [...getCur().arcade.mythBlitz].sort(() => Math.random() - 0.5),
        idx: 0,
        score: 0,
        streak: 0,
        lives: 3,
        time: 45,
        over: false,
        msg: 'Tap TRUE or FALSE fast!'
      };
      arcadeTickTimer = setInterval(() => {
        state.arcade.time--;
        const s = document.getElementById('arcTimerSpan');
        if (s) s.textContent = state.arcade.time + 's';
        if (state.arcade.time <= 0) {
          clearInterval(arcadeTickTimer);
          state.arcade.over = true;
          render();
        }
      }, 1000);
    } else {
      state.arcade = {
        active: 'rescue',
        pool: [...getCur().arcade.hubRescue],
        idx: 0,
        score: 0,
        picked: null,
        over: false
      };
    }
    render();
  },

  tapArcadeBelt(lane) {
    const arc = state.arcade;
    if (arc.over) return;
    const cur = arc.pool[arc.idx % arc.pool.length];
    if (lane === cur.lane) {
      arc.streak++;
      arc.score += 10 + arc.streak * 2;
      arc.msg = `✅ +${10 + arc.streak * 2} pts! ${cur.why}`;
      playTone('ok');
    } else {
      arc.streak = 0;
      arc.lives--;
      arc.msg = `❌ ${cur.why}`;
      playTone('err');
      if (arc.lives <= 0) {
        arc.over = true;
        if (arcadeTickTimer) clearInterval(arcadeTickTimer);
      }
    }
    arc.idx++;
    render();
  },

  tapArcadeBlitz(val) {
    const arc = state.arcade;
    if (arc.over) return;
    const cur = arc.pool[arc.idx % arc.pool.length];
    if (val === cur.isTrue) {
      arc.streak++;
      arc.score += 10 + arc.streak * 3;
      arc.msg = `✅ ${cur.why}`;
      playTone('ok');
    } else {
      arc.streak = 0;
      arc.msg = `❌ Trap! ${cur.why}`;
      playTone('err');
    }
    arc.idx++;
    render();
  },

  tapArcadeRescue(ci) {
    const arc = state.arcade;
    if (arc.picked !== null) return;
    const cur = arc.pool[arc.idx];
    arc.picked = ci;
    if (ci === cur.ans) {
      arc.score++;
      playTone('ok');
    } else playTone('err');
    render();
  },

  nextArcadeRescue() {
    const arc = state.arcade;
    arc.idx++;
    arc.picked = null;
    if (arc.idx >= arc.pool.length) arc.over = true;
    render();
  },

  // Offline 20-Language Glossary Modal
  openGlossaryModal(searchTerm = '') {
    const modal = document.getElementById('glossaryModal');
    if (!modal) return;
    modal.classList.add('open');
    renderGlossaryModalBody(searchTerm);
  },

  openTerm(termKey) {
    window.AIS.openGlossaryModal(termKey);
  },

  changeGlossLang(langCode) {
    state.glossLang = langCode;
    persistLocal();
    renderGlossaryModalBody('');
  },

  closeModal(id) {
    document.getElementById(id)?.classList.remove('open');
  },

  goHome() {
    clearRoomListeners();
    state.roomDoc = null;
    state.activeRoomCode = '';
    state.myPod = null;
    state.presenceList = [];
    state.onlineStudents = [];
    state.allPods = [];
    state.deliverablesList = [];
    state.activeCourse = null;
    state.extraStudyOpen = false;
    state.adminViewOpen = false;
    state.authError = '';
    document.title = 'SLA Courses — Saudi Logistics Academy';
    try {
      if (window.location.pathname !== '/') {
        window.history.pushState({ course: null }, '', '/');
      }
    } catch (_) {}
    persistLocal();
    render();
  },

  selectCourse(courseCode) {
    const found = findCourseByCode(courseCode) || SLA_COURSES[0];
    clearRoomListeners();
    state.roomDoc = null;
    state.activeRoomCode = '';
    state.myPod = null;
    state.presenceList = [];
    state.onlineStudents = [];
    state.allPods = [];
    state.deliverablesList = [];
    state.activeCourse = found.code;
    state.localBoardMode = 'SLIDES';
    state.localBoardAudioOpen = false;
    state.activePhase = 'BRIEFING';
    state.localProjectedExtraTime = null;
    state.localUi = { ...(state.localUi || {}), showBoardQr: false };
    state.extraStudyOpen = false;
    state.adminViewOpen = false;
    state.authError = '';
    state.unlimitedSet = null;
    state.unlimitedPicks = {};
    state.unlimitedLessonCode = '';
    state.unlimitedPointIdx = null;
    state.unlimitedRound = 0;
    state.lastSyncedUnlimitedKey = '';
    state.focusPointIdx = {};
    state.focusDrill = {};
    if (mockTickTimer) {
      clearInterval(mockTickTimer);
      mockTickTimer = null;
    }
    state.mockExam = null;
    document.title = `${found.code} — ${found.title}`;
    try {
      const targetPath = '/' + found.code.toLowerCase() + (window.location.search || '');
      if (window.location.pathname.toLowerCase() !== '/' + found.code.toLowerCase()) {
        window.history.pushState({ course: found.code }, '', targetPath);
      }
    } catch (_) {}
    persistLocal();
    render();
    if (found.active) {
      ensureCourseLoaded(found.code);
    }
  },

  updateCourseSearch(val) {
    state.courseSearch = String(val || '');
    const gridMount = document.getElementById('courseGridMount');
    const countLabel = document.getElementById('courseCountLabel');
    const clearBtn = document.getElementById('courseSearchClearBtn');
    if (gridMount) {
      gridMount.innerHTML = renderCourseCardsHtml(state);
    }
    if (countLabel) {
      const cnt = filterCourses(state.courseSearch, state.courseStatusFilter, state.courseTrackFilter).length;
      countLabel.textContent = `Showing ${cnt} of ${SLA_COURSES.length} courses:`;
    }
    if (clearBtn) {
      clearBtn.style.display = state.courseSearch ? 'inline-flex' : 'none';
    }
  },

  setCourseStatusFilter(status) {
    state.courseStatusFilter = status || 'ALL';
    render();
  },

  setCourseTrackFilter(track) {
    state.courseTrackFilter = track || 'ALL';
    render();
  },

  resetCourseFilters() {
    state.courseSearch = '';
    state.courseStatusFilter = 'ALL';
    state.courseTrackFilter = 'ALL';
    render();
  },

  async quickJoinRoomFromHome() {
    const inp = document.getElementById('homeRoomCodeInput');
    const clean = (inp?.value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!clean) {
      inp?.focus();
      return;
    }
    state.activeRoomCode = clean;
    persistLocal();
    let targetCode = SLA_COURSES.find((c) => c.active)?.code || 'AIS215';
    if (state.user) {
      try {
        const snap = await getDoc(doc(db, 'rooms', clean));
        if (snap.exists() && snap.data().courseCode && findCourseByCode(snap.data().courseCode)) {
          targetCode = snap.data().courseCode.toUpperCase();
        }
      } catch (_) {}
    }
    this.selectCourse(targetCode);
    if (state.user) {
      connectToRoom(clean);
    }
  },

  // ========================================================================
  // EXTRA STUDY HUB (STEP Grammar, LogiBridge, IELTS Lab & Teacher Tracker)
  // ========================================================================
  async openExtraStudy(tab = '') {
    state.extraStudyOpen = true;
    state.adminViewOpen = false;
    state.activeCourse = null;
    state.extraStudyBanner = '';
    if (tab && (tab !== 'TRACKER' || state.isTeacher)) {
      state.extraStudyTab = tab;
    }
    try {
      if (window.location.pathname.toLowerCase() !== '/extra-study') {
        window.history.pushState({ extraStudy: true }, '', '/extra-study');
      }
    } catch (_) {}
    render();
    await ensureExtraStudyLoaded();
    if (state.user && !state.isTeacher) await loadMyExtraStudyProfileInternal();
    if (state.isTeacher && state.extraStudyTab === 'TRACKER') await refreshExtraStudyTrackerInternal();
    render();
  },

  closeExtraStudy() {
    state.extraStudyOpen = false;
    state.extraStudyBanner = '';
    this.goHome();
  },

  async setExtraStudyTab(tab) {
    if (tab === 'TRACKER' && !state.isTeacher) return;
    state.extraStudyTab = tab || 'STEP';
    state.extraStudyBanner = '';
    if (state.extraStudyTab === 'TRACKER') {
      await refreshExtraStudyTrackerInternal();
    }
    render();
  },

  toggleExtraAr() {
    state.extraShowAr = state.extraShowAr === false;
    render();
  },

  openExtraStepUnit(num) {
    state.extraStepUnit = Number(num || 0);
    state.extraStepStage = 'RULES';
    state.extraStepCheatOpen = false;
    state.extraStudyBanner = '';
    render();
  },

  setExtraStepStage(stage) {
    state.extraStepStage = stage || 'RULES';
    render();
  },

  toggleExtraStepCheat() {
    state.extraStepCheatOpen = !state.extraStepCheatOpen;
    render();
  },

  answerStepGate(unitNum, idx, choice) {
    state.extraStepState[`gate_${unitNum}_${idx}`] = choice;
    playTone('click');
    render();
  },

  answerStepPick(unitNum, idx, choice) {
    state.extraStepState[`pick_${unitNum}_${idx}`] = choice;
    const bank = getStepData()?.STEP_BANKS?.[unitNum];
    playTone(bank?.picks?.[idx]?.[3] === choice ? 'ok' : 'err');
    render();
  },

  addStepBuildWord(unitNum, idx, word) {
    const k = `build_${unitNum}_${idx}`;
    state.extraStepState[k] = [...(state.extraStepState[k] || []), word];
    delete state.extraStepState[`build_chk_${unitNum}_${idx}`];
    render();
  },

  removeStepBuildWord(unitNum, idx, wi) {
    const k = `build_${unitNum}_${idx}`;
    const arr = [...(state.extraStepState[k] || [])];
    arr.splice(wi, 1);
    state.extraStepState[k] = arr;
    delete state.extraStepState[`build_chk_${unitNum}_${idx}`];
    render();
  },

  clearStepBuild(unitNum, idx) {
    state.extraStepState[`build_${unitNum}_${idx}`] = [];
    delete state.extraStepState[`build_chk_${unitNum}_${idx}`];
    render();
  },

  checkStepBuild(unitNum, idx) {
    state.extraStepState[`build_chk_${unitNum}_${idx}`] = true;
    const bank = getStepData()?.STEP_BANKS?.[unitNum];
    const target = String(bank?.builds?.[idx]?.[0] || '').split(/\s+/).filter(Boolean).join(' ');
    const cur = (state.extraStepState[`build_${unitNum}_${idx}`] || []).join(' ');
    playTone(cur === target ? 'ok' : 'err');
    render();
  },

  setStepFixInput(unitNum, idx, val) {
    state.extraStepState[`fix_val_${unitNum}_${idx}`] = String(val || '');
  },

  revealStepFix(unitNum, idx) {
    const k = `fix_rev_${unitNum}_${idx}`;
    state.extraStepState[k] = !state.extraStepState[k];
    render();
  },

  answerStepMcq(unitNum, idx, oi) {
    state.extraStepState[`mcq_${unitNum}_${idx}`] = Number(oi);
    const bank = getStepData()?.STEP_BANKS?.[unitNum];
    playTone(bank?.mcqs?.[idx]?.[2] === Number(oi) ? 'ok' : 'err');
    render();
  },

  async saveExtraStepUnit(unitNum) {
    const step = getStepData();
    const unit = step?.STEP_UNITS?.find((u) => u.num === unitNum);
    const bank = step?.STEP_BANKS?.[unitNum];
    if (!unit || !bank) return;
    let total = 0;
    let correct = 0;
    const missed = [];
    (bank.gate?.[2] || []).forEach((it, idx) => {
      const pick = state.extraStepState[`gate_${unitNum}_${idx}`];
      if (pick) {
        total++;
        if (pick === it[2]) correct++;
        else missed.push(`Gate: ${it[0]} — ${it[3] || ''}`.slice(0, 120));
      }
    });
    (bank.picks || []).forEach((p, idx) => {
      const pick = state.extraStepState[`pick_${unitNum}_${idx}`];
      if (pick) {
        total++;
        if (pick === p[3]) correct++;
        else missed.push(`Pick: ${p[0]} ___ ${p[1]} → ${p[3]}`.slice(0, 120));
      }
    });
    (bank.builds || []).forEach((b, idx) => {
      if (state.extraStepState[`build_chk_${unitNum}_${idx}`]) {
        total++;
        const target = String(b[0]).split(/\s+/).filter(Boolean).join(' ');
        const got = (state.extraStepState[`build_${unitNum}_${idx}`] || []).join(' ');
        if (got === target) correct++;
        else missed.push(`Build: ${target}`.slice(0, 120));
      }
    });
    (bank.mcqs || []).forEach((m, idx) => {
      const pick = state.extraStepState[`mcq_${unitNum}_${idx}`];
      if (pick !== undefined) {
        total++;
        if (pick === m[2]) correct++;
        else missed.push(`STEP Check: ${m[0].slice(0, 75)} → ${m[1][m[2]]}`.slice(0, 120));
      }
    });
    if (total === 0) {
      state.extraStudyBanner = 'Answer at least a few practice items before saving this unit.';
      state.extraStudyBannerErr = true;
      render();
      return;
    }
    await recordExtraStudyResultInternal({
      track: 'STEP',
      moduleId: unit.id,
      title: `STEP Unit ${unit.num}: ${unit.title}`,
      correct,
      total,
      missedItems: missed.slice(0, 8)
    });
  },

  setExtraLogiSub(sub) {
    state.extraLogiSub = sub || 'UNITS';
    state.extraLogiUnitId = '';
    state.extraStudyBanner = '';
    render();
  },

  openExtraLogiUnit(unitId) {
    state.extraLogiUnitId = unitId || '';
    state.extraLogiQIdx = 0;
    state.extraStudyBanner = '';
    render();
  },

  setExtraLogiQIdx(idx) {
    state.extraLogiQIdx = Math.max(0, Number(idx || 0));
    render();
  },

  toggleLogiTranscript(qKey) {
    state.extraLogiState[`tr_${qKey}`] = !state.extraLogiState[`tr_${qKey}`];
    render();
  },

  answerLogiChoice(unitId, qi, choice) {
    const q = getLogiData()?.LOGI_UNITS?.find((u) => u.id === unitId)?.questions?.[qi];
    if (!q) return;
    state.extraLogiState[`ans_${unitId}_${qi}`] = choice;
    playTone(choice === q.correctAnswer ? 'ok' : 'err');
    render();
  },

  pickLogiPairLeft(unitId, qi, left) {
    state.extraLogiState[`pickL_${unitId}_${qi}`] = left;
    render();
  },

  pickLogiPairRight(unitId, qi, targetLeft) {
    const k = `${unitId}_${qi}`;
    const pickL = state.extraLogiState[`pickL_${k}`];
    if (!pickL) return;
    if (pickL === targetLeft) {
      const m = [...(state.extraLogiState[`matched_${k}`] || []), targetLeft];
      state.extraLogiState[`matched_${k}`] = m;
      state.extraLogiState[`pickL_${k}`] = '';
      const pairs = getLogiData()?.LOGI_UNITS?.find((u) => u.id === unitId)?.questions?.[qi]?.pairs || [];
      if (m.length >= pairs.length) state.extraLogiState[`ans_${k}`] = 'MATCHED_OK';
      playTone('ok');
    } else {
      state.extraLogiState[`pickL_${k}`] = '';
      playTone('err');
    }
    render();
  },

  addLogiWord(unitId, qi, w) {
    const k = `built_${unitId}_${qi}`;
    state.extraLogiState[k] = [...(state.extraLogiState[k] || []), w];
    render();
  },

  removeLogiWord(unitId, qi, wi) {
    const k = `built_${unitId}_${qi}`;
    const arr = [...(state.extraLogiState[k] || [])];
    arr.splice(wi, 1);
    state.extraLogiState[k] = arr;
    render();
  },

  clearLogiBuild(unitId, qi) {
    state.extraLogiState[`built_${unitId}_${qi}`] = [];
    delete state.extraLogiState[`ans_${unitId}_${qi}`];
    render();
  },

  checkLogiBuild(unitId, qi) {
    const k = `${unitId}_${qi}`;
    const q = getLogiData()?.LOGI_UNITS?.find((u) => u.id === unitId)?.questions?.[qi];
    if (!q) return;
    const expected = (q.correctOrder || []).join(' ').trim().toLowerCase();
    const got = (state.extraLogiState[`built_${k}`] || []).join(' ').trim().toLowerCase();
    state.extraLogiState[`ans_${k}`] = got === expected ? 'BUILD_OK' : 'BUILD_ERR';
    playTone(got === expected ? 'ok' : 'err');
    render();
  },

  async saveExtraLogiUnit(unitId) {
    const u = getLogiData()?.LOGI_UNITS?.find((x) => x.id === unitId);
    if (!u) return;
    let total = 0;
    let correct = 0;
    const missed = [];
    (u.questions || []).forEach((q, qi) => {
      const a = state.extraLogiState[`ans_${unitId}_${qi}`];
      if (!a) return;
      total++;
      if (a === 'MATCHED_OK' || a === 'BUILD_OK' || a === q.correctAnswer) correct++;
      else missed.push(`${u.title}: ${(q.prompt || '').slice(0, 75)}`.slice(0, 120));
    });
    if (total === 0) {
      state.extraStudyBanner = 'Complete at least one task before saving this unit.';
      state.extraStudyBannerErr = true;
      render();
      return;
    }
    await recordExtraStudyResultInternal({
      track: 'LOGI',
      moduleId: `logi_${u.id}`,
      title: `LogiBridge: ${u.title}`,
      correct,
      total,
      missedItems: missed.slice(0, 8)
    });
  },

  selectExtraLogiRp(rpId) {
    state.extraLogiRpId = rpId;
    render();
  },

  answerExtraLogiRp(rpId, ti, ci) {
    state.extraLogiRpState[`${rpId}_${ti}`] = Number(ci);
    const rp = getLogiData()?.LOGI_ROLEPLAYS?.find((r) => r.id === rpId);
    playTone(rp?.turns?.[ti]?.choices?.[ci]?.best ? 'ok' : 'err');
    render();
  },

  async saveExtraLogiRp(rpId) {
    const rp = getLogiData()?.LOGI_ROLEPLAYS?.find((r) => r.id === rpId);
    if (!rp) return;
    let total = 0;
    let correct = 0;
    const missed = [];
    rp.turns.forEach((t, ti) => {
      const ci = state.extraLogiRpState[`${rpId}_${ti}`];
      if (ci === undefined) return;
      total++;
      if (t.choices[ci]?.best) correct++;
      else missed.push(`Roleplay (${rp.title}) Turn ${ti + 1}`);
    });
    if (!total) return;
    await recordExtraStudyResultInternal({
      track: 'LOGI',
      moduleId: `logi_rp_${rp.id}`,
      title: `Roleplay: ${rp.title}`,
      correct,
      total,
      missedItems: missed
    });
  },

  setExtraIeltsSub(sub) {
    state.extraIeltsSub = sub || 'LISTENING';
    state.extraStudyBanner = '';
    render();
  },

  setIeltsInput(key, val) {
    state.extraIeltsState[key] = val;
    if (key.startsWith('calc') || key === 'write_draft') render();
  },

  checkIeltsListening(idx) {
    state.extraIeltsState[`list_chk_${idx}`] = true;
    const l = getIeltsData()?.IELTS_DATA?.listeningDrills?.[idx];
    const val = String(state.extraIeltsState[`list_val_${idx}`] || '').trim().toLowerCase();
    playTone(l?.accepted?.some((a) => a.toLowerCase() === val) ? 'ok' : 'err');
    render();
  },

  answerIeltsReading(idx, opt, evId) {
    state.extraIeltsState[`read_${idx}`] = opt;
    state.extraIeltsState.read_ev = evId || '';
    const r = getIeltsData()?.IELTS_DATA?.readingDrillItems?.[idx];
    playTone(r?.answer === opt ? 'ok' : 'err');
    render();
  },

  nextIeltsCueCard() {
    state.extraIeltsState.cueIdx = Number(state.extraIeltsState.cueIdx || 0) + 1;
    render();
  },

  setIeltsBandPick(b) {
    state.extraIeltsState.bandPick = b;
    render();
  },

  answerIeltsTrap(idx, oi) {
    state.extraIeltsState[`trap_${idx}`] = Number(oi);
    const q = getIeltsData()?.IELTS_DATA?.quizQuestions?.[idx];
    playTone(q?.answer === Number(oi) ? 'ok' : 'err');
    render();
  },

  async saveIeltsModule(moduleId) {
    const d = getIeltsData()?.IELTS_DATA;
    if (!d) return;
    let total = 0;
    let correct = 0;
    const missed = [];
    let title = 'IELTS Practice';
    if (moduleId === 'ielts_listening') {
      title = 'IELTS: Listening Precision';
      (d.listeningDrills || []).forEach((l, idx) => {
        if (!state.extraIeltsState[`list_chk_${idx}`]) return;
        total++;
        const val = String(state.extraIeltsState[`list_val_${idx}`] || '').trim().toLowerCase();
        if (l.accepted.some((a) => a.toLowerCase() === val)) correct++;
        else missed.push(`Listening: ${l.prompt.slice(0, 70)}`);
      });
    } else if (moduleId === 'ielts_reading') {
      title = 'IELTS: Reading T/F/NG';
      (d.readingDrillItems || []).forEach((r, idx) => {
        const p = state.extraIeltsState[`read_${idx}`];
        if (!p) return;
        total++;
        if (p === r.answer) correct++;
        else missed.push(`Reading: ${r.statement.slice(0, 70)} → ${r.answer}`);
      });
    } else if (moduleId === 'ielts_traps') {
      title = 'IELTS: 6 High-Cost Traps';
      (d.quizQuestions || []).forEach((q, idx) => {
        const p = state.extraIeltsState[`trap_${idx}`];
        if (p === undefined) return;
        total++;
        if (p === q.answer) correct++;
        else missed.push(`Trap: ${q.q.slice(0, 70)}`);
      });
    } else if (moduleId === 'ielts_speaking') {
      title = 'IELTS: Speaking Part 2';
      total = 1; correct = 1;
    } else if (moduleId === 'ielts_writing') {
      title = 'IELTS: Writing Task 2';
      const words = String(state.extraIeltsState.write_draft || '').trim().split(/\s+/).filter(Boolean).length;
      total = 1; correct = words >= 50 ? 1 : 0;
      if (words < 50) missed.push('Writing draft shorter than 50 words');
    }
    if (!total) {
      state.extraStudyBanner = 'Complete at least one item before saving.';
      state.extraStudyBannerErr = true;
      render();
      return;
    }
    await recordExtraStudyResultInternal({ track: 'IELTS', moduleId, title, correct, total, missedItems: missed });
  },

  speakExtraText(text, rate = 1.0) {
    try {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(String(text || ''));
      utter.lang = 'en-US';
      utter.rate = Number(rate) || 1.0;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  },

  async refreshExtraStudyTracker() {
    await refreshExtraStudyTrackerInternal();
    render();
  },

  setExtraTeacherFilter(key, val) {
    if (key === 'search') state.extraTeacherSearch = String(val || '');
    if (key === 'cohort') state.extraTeacherCohort = String(val || 'ALL');
    render();
  },

  selectExtraTeacherStudent(uid) {
    state.extraTeacherSelectedUid = uid || '';
    const st = (state.extraStudyAllStudents || []).find((s) => s.uid === uid);
    state.extraWsModules = st ? Object.keys(st.modules || {}).slice(0, 4) : [];
    state.extraWsNote = '';
    state.extraWsMode = 'WORKSHEET';
    render();
  },

  toggleExtraWsModule(modId) {
    const set = new Set(state.extraWsModules || []);
    if (set.has(modId)) set.delete(modId);
    else set.add(modId);
    state.extraWsModules = Array.from(set);
    render();
  },

  addExtraWsModuleFromSelect() {
    const sel = document.getElementById('extraWsAddSelect');
    const val = sel?.value;
    if (!val) return;
    const set = new Set(state.extraWsModules || []);
    set.add(val);
    state.extraWsModules = Array.from(set);
    render();
  },

  setExtraWsNote(val) {
    state.extraWsNote = String(val || '');
  },

  setExtraWsMode(mode) {
    state.extraWsMode = mode === 'GUIDE' ? 'GUIDE' : 'WORKSHEET';
    render();
  },

  printExtraWorksheet() {
    document.body.classList.add('printing-extra-sheet');
    const cleanup = () => {
      document.body.classList.remove('printing-extra-sheet');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    setTimeout(() => {
      window.print();
      setTimeout(cleanup, 1200);
    }, 80);
  },

  async assignExtraPaperWork(uid) {
    if (!state.isTeacher || !uid) return;
    const st = (state.extraStudyAllStudents || []).find((s) => s.uid === uid);
    if (!st) return;
    const mods = [...(state.extraWsModules || [])];
    if (!mods.length) return;
    const entry = {
      id: `pw_${Date.now()}`,
      title: mods.length === 1 ? mods[0].toUpperCase() + ' Worksheet' : `${mods.length}-Module Remediation Sheet`,
      moduleIds: mods,
      note: String(state.extraWsNote || '').slice(0, 160),
      status: 'assigned',
      assignedAt: new Date().toISOString(),
      assignedBy: state.user?.email || ''
    };
    const nextList = [entry, ...(Array.isArray(st.paperWork) ? st.paperWork : [])].slice(0, 60);
    try {
      await setDoc(doc(db, 'extraStudy', uid), { uid, paperWork: nextList, updatedAt: serverTimestamp() }, { merge: true });
      st.paperWork = nextList;
      state.extraStudyBanner = `Logged assigned paper work for ${st.displayName || 'student'}.`;
      state.extraStudyBannerErr = false;
      playTone('ok');
    } catch (err) {
      state.extraStudyBanner = err.message || 'Could not log paper work.';
      state.extraStudyBannerErr = true;
      playTone('err');
    }
    render();
  },

  async markExtraPaperWorkChecked(uid, workId) {
    if (!state.isTeacher || !uid || !workId) return;
    const st = (state.extraStudyAllStudents || []).find((s) => s.uid === uid);
    if (!st) return;
    const nextList = (Array.isArray(st.paperWork) ? st.paperWork : []).map((pw) =>
      pw.id === workId ? { ...pw, status: 'checked', checkedAt: new Date().toISOString() } : pw
    );
    try {
      await setDoc(doc(db, 'extraStudy', uid), { uid, paperWork: nextList, updatedAt: serverTimestamp() }, { merge: true });
      st.paperWork = nextList;
      state.extraStudyBanner = 'Marked paper work as checked.';
      state.extraStudyBannerErr = false;
      playTone('ok');
    } catch (err) {
      state.extraStudyBanner = err.message || 'Could not update status.';
      state.extraStudyBannerErr = true;
      playTone('err');
    }
    render();
  }
};

async function ensureExtraStudyLoaded() {
  if (getStepData() && getLogiData() && getIeltsData()) return;
  state.extraStudyLoading = true;
  render();
  try {
    await loadAllExtraStudyData();
  } catch (err) {
    state.extraStudyBanner = err.message || 'Could not load Extra Study modules.';
    state.extraStudyBannerErr = true;
  } finally {
    state.extraStudyLoading = false;
    render();
  }
}

async function loadMyExtraStudyProfileInternal() {
  if (!state.user) return;
  try {
    const snap = await getDoc(doc(db, 'extraStudy', state.user.uid));
    if (snap.exists()) state.extraStudyProfile = snap.data();
  } catch (_) {}
}

async function recordExtraStudyResultInternal({ track, moduleId, title, correct, total, missedItems = [] }) {
  if (!state.user) return;
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const prev = state.extraStudyProfile || { uid: state.user.uid, modules: {}, recentLogs: [], totalCompleted: 0, totalAttempts: 0 };
  const prevMod = prev.modules?.[moduleId] || {};
  const bestScore = Math.max(Number(prevMod.bestScore || 0), pct);
  const completed = !!(prevMod.completed || pct >= 60 || total >= 3);
  const nowIso = new Date().toISOString();
  const nextModules = {
    ...(prev.modules || {}),
    [moduleId]: {
      track,
      title,
      bestScore,
      lastScore: pct,
      attempts: Math.floor(Number(prevMod.attempts || 0) + 1),
      completed,
      missedItems: (missedItems || []).slice(0, 8),
      lastAt: nowIso
    }
  };
  const nextLogs = [{ moduleId, track, title, score: pct, at: nowIso }, ...(prev.recentLogs || [])].slice(0, 40);
  const totalCompleted = Math.floor(Object.values(nextModules).filter((m) => m?.completed).length);
  const totalAttempts = Math.floor(Number(prev.totalAttempts || 0) + 1);
  const cohortName = state.rosterEnrollment?.cohortName || state.studentEnrollments?.[0]?.cohortName || state.userProfile?.cohortName || '';
  const traineeId = state.rosterEnrollment?.studentNumber || state.userProfile?.traineeId || '';
  const displayName = (state.rosterEnrollment?.fullName || state.userProfile?.displayName || state.user?.displayName || 'Student').slice(0, 80);

  // NOTE: Never include paperWork on student writes (strictly teacher-only in firestore.rules!)
  // Only set createdAt when the doc does not exist yet so createdAtUnchanged() always passes.
  const payload = {
    uid: state.user.uid,
    displayName,
    traineeId: String(traineeId || '').slice(0, 40),
    email: String(state.user.email || '').slice(0, 120),
    cohortName: cohortName ? String(cohortName).slice(0, 40) : null,
    totalCompleted,
    totalAttempts,
    lastActiveAt: nowIso,
    modules: nextModules,
    recentLogs: nextLogs,
    updatedAt: serverTimestamp()
  };
  if (!state.extraStudyProfile?.createdAt) {
    payload.createdAt = nowIso;
  }

  try {
    await setDoc(doc(db, 'extraStudy', state.user.uid), payload, { merge: true });
    state.extraStudyProfile = { ...(prev || {}), ...payload, paperWork: prev.paperWork || [] };
    state.extraStudyBanner = `Saved "${title}" — Score: ${pct}% (Best: ${bestScore}%).`;
    state.extraStudyBannerErr = false;
    playTone('ok');
  } catch (err) {
    state.extraStudyBanner = `Could not save progress: ${err.message || 'Please try again.'}`;
    state.extraStudyBannerErr = true;
    playTone('err');
  }
  render();
}

async function refreshExtraStudyTrackerInternal() {
  if (!state.isTeacher) return;
  state.extraTrackerLoading = true;
  render();
  try {
    const snap = await getDocs(collection(db, 'extraStudy'));
    const rows = [];
    snap.forEach((d) => rows.push({ uid: d.id, ...d.data() }));
    rows.sort((a, b) => String(b.lastActiveAt || '').localeCompare(String(a.lastActiveAt || '')));
    state.extraStudyAllStudents = rows;
  } catch (err) {
    state.extraStudyBanner = `Could not load student records: ${err.message || ''}`;
    state.extraStudyBannerErr = true;
  } finally {
    state.extraTrackerLoading = false;
    render();
  }
}

window.addEventListener('popstate', () => {
  if (detectExtraStudyFromUrlPath()) {
    state.extraStudyOpen = true;
    state.activeCourse = null;
    ensureExtraStudyLoaded();
    return;
  }
  state.extraStudyOpen = false;
  const fromPath = detectCourseFromUrlPath();
  if (fromPath !== state.activeCourse) {
    clearRoomListeners();
    state.roomDoc = null;
    state.activeRoomCode = '';
    state.myPod = null;
    state.activeCourse = fromPath;
    if (fromPath && findCourseByCode(fromPath)?.active) {
      ensureCourseLoaded(fromPath);
    } else {
      render();
    }
  }
});

function renderGlossaryModalBody(highlightKey = '') {
  const cur = getCur();
  const entries = Object.values(cur.glossary || {});
  const titleEl = document.getElementById('glossaryModalTitle');
  if (titleEl) {
    titleEl.textContent = `🌐 ${cur.courseCode || 'SLA'} Key Words (${entries.length} Terms)`;
  }

  const sel = document.getElementById('glossLangSelect');
  if (sel && sel.dataset.course !== cur.courseCode) {
    const rawLangs = Array.isArray(cur.languages) && cur.languages.length ? cur.languages : [['ar', 'العربية (Arabic)']];
    const langs = rawLangs.map((it) => (Array.isArray(it) ? it : [it, it === 'ar' ? 'العربية (Arabic)' : String(it).toUpperCase()]));
    sel.innerHTML = langs
      .map(([code, lbl]) => `<option value="${esc(code)}">${esc(lbl)}</option>`)
      .join('');
    sel.dataset.course = cur.courseCode;
  }
  if (sel) sel.value = state.glossLang;

  const box = document.getElementById('glossBody');
  if (!box) return;
  const ordered = highlightKey
    ? [
        ...entries.filter((e) => e.term.toLowerCase() === highlightKey.toLowerCase()),
        ...entries.filter((e) => e.term.toLowerCase() !== highlightKey.toLowerCase())
      ]
    : entries;

  box.innerHTML = ordered
    .map((g) => {
      const tr = g.translations?.[state.glossLang] || g.translations?.ar || g.ar || '';
      const isHi = highlightKey && g.term.toLowerCase() === highlightKey.toLowerCase();
      return `
        <div class="mini-card" style="margin-bottom:8px;background:${isHi ? '#E0F2FE' : '#F8FAFC'};border-color:${isHi ? '#0284C7' : 'var(--bdr)'};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong style="color:var(--navy);font-size:1rem;">${esc(g.term)}</strong>
            <span class="badge badge-ok" style="font-size:0.84rem;">${esc(tr)}</span>
          </div>
          <div style="font-size:0.88rem;color:var(--muted);margin-top:4px;">${esc(g.def)}</div>
        </div>
      `;
    })
    .join('');
}

// ============================================================================
// MASTER RENDER & SLA MULTI-COURSE NAVIGATION
// ============================================================================
function renderTopbarBrandHtml(curCourseMeta) {
  if (!curCourseMeta) {
    return `
      <button type="button" class="brand-home-btn" onclick="window.AIS.goHome()">
        <span class="brand-pill">🏫 SLA</span>
        <span class="brand-title">Courses</span>
      </button>
    `;
  }

  return `
    <div class="course-nav-cluster">
      <button type="button" class="course-home-btn" onclick="window.AIS.goHome()" title="All Courses">
        ← Courses
      </button>
      <span class="badge badge-info" style="font-size:0.8rem;padding:4px 9px;background:rgba(56,189,248,0.18);color:#E0F2FE;border-color:rgba(56,189,248,0.35);">${curCourseMeta.icon} ${esc(curCourseMeta.code)}</span>
    </div>
  `;
}

function renderAuthGateHtml(courseMeta) {
  const t = state.authTab;
  const code = courseMeta?.code || 'AIS215';
  const title = courseMeta?.title || '';
  const titleAr = courseMeta?.titleAr || '';
  const icon = courseMeta?.icon || '📘';
  const isLocked = !!courseMeta?.rosterLocked;

  if (isLocked) {
    const mode = t === 'TEACHER' ? 'TEACHER' : 'STUDENT';
    const sub = state.studentAuthSubTab || 'SIGN_IN';
    return `
      <div class="auth-wrap-compact">
        <div class="card">
          <div class="auth-compact-head">
            <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.goHome()">← Courses</button>
            <span class="badge badge-info">${icon} ${esc(code)}</span>
          </div>

          <h1 style="margin:8px 0 2px;font-size:1.35rem;">${esc(title || code)}</h1>
          ${titleAr ? `<div dir="rtl" style="color:var(--cyan);font-size:0.88rem;font-weight:700;margin-bottom:12px;">${esc(titleAr)}</div>` : '<div style="margin-bottom:12px;"></div>'}

          <div class="auth-tabs-compact" style="grid-template-columns:1fr 1fr;">
            <button class="btn ${mode === 'STUDENT' ? 'cyan' : 'ghost'}" onclick="window.AIS.setAuthTab('STUDENT')">Student</button>
            <button class="btn ${mode === 'TEACHER' ? 'purple' : 'ghost'}" onclick="window.AIS.setAuthTab('TEACHER')">Teacher</button>
          </div>

          ${
            state.authError
              ? `<div style="margin-bottom:10px;padding:9px 11px;border-radius:9px;background:var(--err-soft);border:1px solid #FECACA;color:#991B1B;font-weight:700;font-size:0.86rem;">
                  ${esc(state.authError)}
                </div>`
              : ''
          }

          ${
            mode === 'TEACHER'
              ? `<div style="padding:6px 0;">
                  <p style="color:var(--muted);font-size:0.88rem;margin:0 0 12px;">
                    Google Sign-In (<strong>${esc(TEACHER_EMAIL)}</strong>)
                  </p>
                  <button class="btn purple lg" style="width:100%;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleTeacherGoogleAuth()">
                    Sign In with Google
                  </button>
                </div>`
              : `<div>
                  <div style="display:flex;gap:6px;margin-bottom:12px;">
                    <button type="button" class="track-pill ${sub === 'SIGN_IN' ? 'active' : ''}" style="flex:1;" onclick="window.AIS.setStudentAuthSubTab('SIGN_IN')">Sign In</button>
                    <button type="button" class="track-pill ${sub === 'ACTIVATE' ? 'active' : ''}" style="flex:1;" onclick="window.AIS.setStudentAuthSubTab('ACTIVATE')">First Time</button>
                  </div>

                  <label class="field-label">Student Number or Email</label>
                  <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;">
                    <input id="inpStudentNumber" class="input" type="text" placeholder="JD2616049 or name@email.com" style="flex:1;" autocomplete="username">
                  </div>
                  <div style="font-size:0.78rem;color:var(--muted);margin:-6px 0 10px;">
                    Enter your SLA ID (auto-adds <code>@student.sla.edu.sa</code>) or your full email
                  </div>

                  <label class="field-label">6-Character PIN (letters &amp; numbers)</label>
                  <input id="inpPin" class="input" type="password" maxlength="24" placeholder="e.g. A4B9K2" autocomplete="${sub === 'ACTIVATE' ? 'new-password' : 'current-password'}">

                  <button class="btn ${sub === 'ACTIVATE' ? 'ok' : 'cyan'} lg" style="width:100%;margin-top:14px;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleRosterStudentAuth(${sub === 'ACTIVATE'})">
                    ${state.authBusy ? 'Checking...' : sub === 'ACTIVATE' ? 'Activate & Send Email →' : 'Sign In →'}
                  </button>
                </div>`
          }
        </div>
      </div>
    `;
  }

  return `
    <div class="auth-wrap-compact">
      <div class="card">
        <div class="auth-compact-head">
          <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.goHome()">← Courses</button>
          <span class="badge badge-info">${icon} ${esc(code)}</span>
        </div>

        <h1 style="margin:8px 0 2px;font-size:1.35rem;">${esc(title || code)}</h1>
        ${titleAr ? `<div dir="rtl" style="color:var(--cyan);font-size:0.88rem;font-weight:700;margin-bottom:12px;">${esc(titleAr)}</div>` : '<div style="margin-bottom:12px;"></div>'}

        <div class="auth-tabs-compact">
          <button class="btn ${t === 'STUDENT' ? 'cyan' : 'ghost'}" onclick="window.AIS.setAuthTab('STUDENT')">Student</button>
          <button class="btn ${t === 'FIRST_TIME' ? 'ok' : 'ghost'}" onclick="window.AIS.setAuthTab('FIRST_TIME')">New Student</button>
          <button class="btn ${t === 'TEACHER' ? 'purple' : 'ghost'}" onclick="window.AIS.setAuthTab('TEACHER')">Teacher</button>
        </div>

        ${
          state.authError
            ? `<div style="margin-bottom:10px;padding:9px 11px;border-radius:9px;background:var(--err-soft);border:1px solid #FECACA;color:#991B1B;font-weight:700;font-size:0.86rem;">
                ${esc(state.authError)}
              </div>`
            : ''
        }

        ${
          t === 'TEACHER'
            ? `<div style="padding:6px 0;">
                <p style="color:var(--muted);font-size:0.88rem;margin:0 0 12px;">
                  Google Sign-In (<strong>${esc(TEACHER_EMAIL)}</strong>)
                </p>
                <button class="btn purple lg" style="width:100%;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleTeacherGoogleAuth()">
                  Sign In with Google
                </button>
              </div>`
            : `<div>
                ${
                  t === 'FIRST_TIME'
                    ? `<label class="field-label">Full Name</label>
                       <input id="inpFullName" class="input" type="text" placeholder="e.g., Faisal Al-Harbi" style="margin-bottom:10px;">`
                    : ''
                }

                <div class="grid-2" style="gap:10px;">
                  <div>
                    <label class="field-label">Trainee ID</label>
                    <input id="inpTraineeId" class="input" type="text" placeholder="445102">
                  </div>
                  <div>
                    <label class="field-label">4-Digit PIN</label>
                    <input id="inpPin" class="input" type="password" inputmode="numeric" maxlength="12" placeholder="••••">
                  </div>
                </div>

                <button class="btn ${t === 'FIRST_TIME' ? 'ok' : 'cyan'} lg" style="width:100%;margin-top:14px;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleStudentAuth(${t === 'FIRST_TIME'})">
                  ${state.authBusy ? 'Opening...' : t === 'FIRST_TIME' ? 'Create Account →' : 'Sign In →'}
                </button>

                <button class="btn ghost" style="width:100%;margin-top:8px;font-size:0.84rem;" onclick="window.AIS.handleQuickDemoMode()">
                  Guest Preview
                </button>
              </div>`
        }
      </div>
    </div>
  `;
}

function render() {
  if (typeof document !== 'undefined' && document.body?.classList) {
    document.body.classList.remove('smartboard-fullbleed');
  }
  const root = document.getElementById('appMount');
  const topNav = document.getElementById('topNavMount');
  const corridorMount = document.getElementById('corridorMount');
  const sessionStripMount = document.getElementById('sessionStripMount');
  const courseSwitcherMount = document.getElementById('courseSwitcherMount');
  if (!root) return;

  const curCourseMeta = state.activeCourse ? findCourseByCode(state.activeCourse) : null;
  document.title = curCourseMeta ? `${curCourseMeta.code} — ${curCourseMeta.title}` : 'SLA Courses — Saudi Logistics Academy';
  if (courseSwitcherMount) {
    courseSwitcherMount.innerHTML = renderTopbarBrandHtml(curCourseMeta);
    const topSel = courseSwitcherMount.querySelector('.course-select-topbar');
    if (topSel && curCourseMeta) topSel.value = curCourseMeta.code;
  }

  // 0. PLATFORM ADMIN PANEL (Admins only)
  if (state.adminViewOpen && state.isAdmin) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    if (topNav) {
      topNav.innerHTML = `<div class="top-actions">
        <span class="badge badge-purple">🛡️ Admin</span>
        <button class="icon-btn" onclick="window.AIS.closeAdminPanel()">← Back</button>
        <button class="icon-btn" onclick="window.AIS.handleSignOut()">Exit</button>
      </div>`;
    }
    root.innerHTML = renderAdminPanelHtml(state);
    return;
  }

  // 0B. EXTRA STUDY HUB (/extra-study) — Open to ALL signed-in students & teachers
  if (state.extraStudyOpen && state.user) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    if (topNav) {
      topNav.innerHTML = `<div class="top-actions">
        ${state.isAdmin ? `<button class="icon-btn" style="background:var(--purple);border-color:var(--purple);" onclick="window.AIS.openAdminPanel()">⚙️ Admin</button>` : ''}
        <button class="icon-btn" onclick="window.AIS.adjustScale(-0.07)">A-</button>
        <button class="icon-btn" onclick="window.AIS.adjustScale(0.07)">A+</button>
        <button class="icon-btn" onclick="window.AIS.closeExtraStudy()">← Home</button>
        <button class="icon-btn" onclick="window.AIS.handleSignOut()">Exit</button>
      </div>`;
    }
    root.innerHTML = renderExtraStudyHubHtml(state);
    return;
  }

  // 1. ROOT HOME (/) — Direct Login when signed out; Enrolled Courses (or all for Admin / assigned for Teacher) when signed in
  if (!curCourseMeta) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    if (!state.authReady) {
      if (topNav) topNav.innerHTML = '';
      root.innerHTML = `<div style="text-align:center;padding:60px;font-weight:800;color:var(--muted);">Loading...</div>`;
      return;
    }
    if (!state.user) {
      if (topNav) {
        topNav.innerHTML = `
          <div class="top-actions">
            <a href="/ilp" class="icon-btn" style="text-decoration:none;background:#2563EB;border-color:#2563EB;">📋 ILP</a>
            <button class="icon-btn" onclick="window.AIS.adjustScale(-0.07)">A-</button>
            <button class="icon-btn" onclick="window.AIS.adjustScale(0.07)">A+</button>
          </div>
        `;
      }
      root.innerHTML = renderRootLoginHtml(state);
      return;
    }
    const shortName = (state.rosterEnrollment?.fullName || state.userProfile?.displayName || state.user?.displayName || 'Trainee').split(' ')[0];
    if (topNav) {
      topNav.innerHTML = `
        <div class="top-actions">
          ${state.isAdmin ? `<button class="icon-btn" style="background:var(--purple);border-color:var(--purple);" onclick="window.AIS.openAdminPanel()">⚙️ Admin</button>` : ''}
          <button class="icon-btn" style="background:var(--cyan);border-color:var(--cyan);" onclick="window.AIS.openExtraStudy()">📚 Extra Study</button>
          <a href="/ilp" class="icon-btn" style="text-decoration:none;background:#2563EB;border-color:#2563EB;">📋 ILP</a>
          <span class="badge badge-info" style="background:rgba(56,189,248,0.18);color:#E0F2FE;border-color:rgba(56,189,248,0.35);">${state.isAdmin ? '🛡️ Admin' : state.isTeacher ? '👨‍🏫 Teacher' : `👤 ${esc(shortName)}`}</span>
          <button class="icon-btn" onclick="window.AIS.adjustScale(-0.07)">A-</button>
          <button class="icon-btn" onclick="window.AIS.adjustScale(0.07)">A+</button>
          <button class="icon-btn" onclick="window.AIS.handleSignOut()">Exit</button>
        </div>
      `;
    }
    if (!state.isTeacher && !state.user.emailVerified) {
      root.innerHTML = `
        <div class="auth-wrap-compact">
          <div class="card accent-warn" style="text-align:center;padding:24px 18px;">
            <h2 style="margin:0 0 8px;">Verify Your Email</h2>
            <p style="color:var(--muted);font-size:0.9rem;margin:0 0 12px;">
              Open the link sent to:<br><strong>${esc(state.user.email || '')}</strong>
            </p>
            ${state.authError ? `<div style="margin-bottom:10px;padding:8px 10px;border-radius:8px;background:#FFFBEB;border:1px solid #FDE68A;color:#92400E;font-size:0.84rem;font-weight:700;">${esc(state.authError)}</div>` : ''}
            <button class="btn ok lg" style="width:100%;margin-bottom:8px;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleRefreshVerification()">
              ${state.authBusy ? 'Checking...' : 'I Verified My Email →'}
            </button>
            <div style="display:flex;gap:8px;justify-content:center;">
              <button class="btn ghost" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleResendVerification()">Resend Email</button>
              <button class="btn ghost" onclick="window.AIS.handleSignOut()">Sign Out</button>
            </div>
          </div>
        </div>
      `;
      return;
    }
    if (!state.isTeacher && state.enrollmentsLoading) {
      root.innerHTML = `<div style="text-align:center;padding:60px;font-weight:800;color:var(--muted);">Loading your courses...</div>`;
      return;
    }
    if (!state.isTeacher && !(state.studentEnrollments || []).length) {
      root.innerHTML = `
        <div class="auth-wrap-compact">
          <div class="card accent-err" style="text-align:center;padding:24px 18px;">
            <h2 style="margin:0 0 8px;">Not on Any Class List</h2>
            <p style="color:var(--muted);font-size:0.9rem;margin:0 0 14px;">
              <strong>${esc(state.user.email || '')}</strong> is not preloaded yet. Ask your teacher.
            </p>
            <button class="btn ghost" onclick="window.AIS.handleSignOut()">Sign Out</button>
          </div>
        </div>
      `;
      return;
    }
    root.innerHTML = renderHomeLandingHtml(state);
    return;
  }

  // 2. UPCOMING / PLACEHOLDER COURSE PAGE (/eng101, /eng201, /ssk103, /ohs113, etc.)
  if (!curCourseMeta.active) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    if (topNav) {
      topNav.innerHTML = `
        <div class="top-actions">
          <button class="icon-btn" onclick="window.AIS.adjustScale(-0.07)">A-</button>
          <button class="icon-btn" onclick="window.AIS.adjustScale(0.07)">A+</button>
          <button class="icon-btn" style="background:var(--cyan);border-color:var(--cyan);" onclick="window.AIS.goHome()">← All Courses</button>
        </div>
      `;
    }
    root.innerHTML = renderCoursePlaceholderHtml(curCourseMeta);
    return;
  }

  if (!state.authReady || state.courseLoading || !isCourseLoaded(curCourseMeta.code)) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    if (state.courseLoadError) {
      root.innerHTML = `<div class="card accent-err" style="max-width:600px;margin:40px auto;text-align:center;">
        <h2>Could not load ${esc(curCourseMeta.code)}</h2>
        <p style="color:var(--muted);">${esc(state.courseLoadError)}</p>
        <button class="btn cyan" onclick="window.AIS.goHome()">← All SLA Courses</button>
      </div>`;
      return;
    }
    if (state.authReady && !state.courseLoading && !isCourseLoaded(curCourseMeta.code)) {
      ensureCourseLoaded(curCourseMeta.code);
    }
    root.innerHTML = `<div style="text-align:center;padding:60px;font-weight:800;color:var(--muted);">Loading ${esc(curCourseMeta.code)}...</div>`;
    return;
  }

  const cur = getCur();
  const ses = cur.sessions[state.sessionIdx] || cur.sessions[0];

  if (!state.user) {
    if (topNav) {
      topNav.innerHTML = `
        <div class="top-actions">
          <button class="icon-btn" onclick="window.AIS.adjustScale(-0.07)">A-</button>
          <button class="icon-btn" onclick="window.AIS.adjustScale(0.07)">A+</button>
        </div>
      `;
    }
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    root.innerHTML = renderAuthGateHtml(curCourseMeta);
    return;
  }

  // Guard course access for non-admin Teachers
  if (state.isTeacher && !state.isAdmin && !(state.teacherCourses || []).includes(curCourseMeta.code.toUpperCase())) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    root.innerHTML = `
      <div class="auth-wrap-compact">
        <div class="card accent-err" style="text-align:center;padding:24px 18px;">
          <h2 style="margin:0 0 8px;">Not Assigned to ${esc(curCourseMeta.code)}</h2>
          <p style="color:var(--muted);font-size:0.9rem;margin:0 0 14px;">Ask a platform Admin to assign this course to your teacher account.</p>
          <button class="btn cyan" onclick="window.AIS.goHome()">← My Courses</button>
        </div>
      </div>
    `;
    return;
  }

  // Enforce preloaded roster + @student.sla.edu.sa email verification on locked courses
  if (!state.isTeacher && curCourseMeta.rosterLocked) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    if (topNav) {
      topNav.innerHTML = `<div class="top-actions"><button class="icon-btn" onclick="window.AIS.handleSignOut()">Sign Out</button></div>`;
    }
    if (state.rosterChecking) {
      root.innerHTML = `<div style="text-align:center;padding:60px;font-weight:800;color:var(--muted);">Checking class list...</div>`;
      return;
    }
    if (!state.rosterEnrollment) {
      root.innerHTML = `
        <div class="auth-wrap-compact">
          <div class="card accent-err" style="text-align:center;padding:24px 18px;">
            <h2 style="margin:0 0 8px;">Not on ${esc(curCourseMeta.code)} Class List</h2>
            <p style="color:var(--muted);font-size:0.9rem;margin:0 0 14px;">
              <strong>${esc(state.user.email || 'This account')}</strong> is not preloaded for ${esc(curCourseMeta.code)}. Ask your teacher to add your student number.
            </p>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button class="btn cyan" onclick="window.AIS.goHome()">← All Courses</button>
              <button class="btn ghost" onclick="window.AIS.handleSignOut()">Sign Out</button>
            </div>
          </div>
        </div>
      `;
      return;
    }
    if (!state.user.emailVerified) {
      root.innerHTML = `
        <div class="auth-wrap-compact">
          <div class="card accent-warn" style="text-align:center;padding:24px 18px;">
            <h2 style="margin:0 0 8px;">Verify Your Email</h2>
            <p style="color:var(--muted);font-size:0.9rem;margin:0 0 12px;">
              Open the verification link sent to:<br><strong>${esc(state.user.email || '')}</strong>
            </p>
            ${state.authError ? `<div style="margin-bottom:10px;padding:8px 10px;border-radius:8px;background:#FFFBEB;border:1px solid #FDE68A;color:#92400E;font-size:0.84rem;font-weight:700;">${esc(state.authError)}</div>` : ''}
            <button class="btn ok lg" style="width:100%;margin-bottom:8px;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleRefreshVerification()">
              ${state.authBusy ? 'Checking...' : 'I Verified My Email →'}
            </button>
            <div style="display:flex;gap:8px;justify-content:center;">
              <button class="btn ghost" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleResendVerification()">Resend Email</button>
              <button class="btn ghost" onclick="window.AIS.handleSignOut()">Sign Out</button>
            </div>
          </div>
        </div>
      `;
      return;
    }
  }

  // Top bar tabs & user badge
  const shortName = (state.rosterEnrollment?.fullName || state.userProfile?.displayName || state.user.displayName || 'Trainee').split(' ')[0];
  const studentCohort = state.rosterEnrollment?.cohortName || state.userProfile?.cohortName || '';
  const myDisplay = state.isTeacher
    ? '👨‍🏫 Teacher'
    : `👤 ${shortName}${studentCohort ? ` • ${studentCohort}` : ''} (${state.userProfile?.xp || 0} XP)`;

  const cohortSwitchHtml =
    state.isTeacher && state.cohortsList.length
      ? `<select class="select" style="width:auto;padding:4px 8px;font-size:0.78rem;font-weight:800;background:#1E293B;color:#fff;border-color:#38BDF8;" aria-label="Active Cohort" onchange="window.AIS.selectTeacherCohort(this.value)">
          <option value="">All Cohorts</option>
          ${[...state.cohortsList]
            .sort((a, b) => String(a.cohortName || '').localeCompare(String(b.cohortName || '')))
            .map(
              (c) => `<option value="${esc(c.cohortId)}" ${state.activeCohortId === c.cohortId ? 'selected' : ''}>${esc(c.cohortName)}</option>`
            )
            .join('')}
        </select>`
      : '';

  const effectiveTeacher = state.isTeacher && !state.studentPreviewMode;
  const viewState = state.studentPreviewMode ? { ...state, isTeacher: false } : state;
  const isSmartboardActive =
    !state.adminViewOpen &&
    !state.extraStudyOpen &&
    !!state.activeCourse &&
    !!state.user &&
    state.mainTab === 'SHIFT' &&
    effectiveTeacher &&
    state.teacherViewMode === 'PROJECTOR';
  if (typeof document !== 'undefined' && document.body?.classList) {
    document.body.classList.toggle('smartboard-fullbleed', isSmartboardActive);
  }
  const studentStrictlyLocked = !effectiveTeacher && !!state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false;
  const hideTopNavTabs =
    studentStrictlyLocked ||
    (effectiveTeacher && state.mainTab === 'SHIFT' && (state.teacherViewMode === 'PROJECTOR' || state.teacherViewMode === 'MOBILE'));
  if (topNav) {
    topNav.innerHTML = `
      ${
        studentStrictlyLocked
          ? `<span class="badge badge-ok" style="padding:5px 10px;">● Live with Teacher${state.roomDoc.cohortName ? ` • ${esc(state.roomDoc.cohortName)}` : ''}</span>`
          : hideTopNavTabs
            ? ''
            : !effectiveTeacher
              ? `<div class="nav-tabs">
                  <button class="nav-tab ${state.mainTab === 'SHIFT' ? 'active' : ''}" onclick="window.AIS.switchMainTab('SHIFT')">🏫 In Class</button>
                  <button class="nav-tab ${state.mainTab === 'PROJECT' ? 'active' : ''}" onclick="window.AIS.switchMainTab('PROJECT')">📝 Homework &amp; Project</button>
                  <button class="nav-tab ${state.mainTab === 'STUDY' ? 'active' : ''}" onclick="window.AIS.switchMainTab('STUDY')">📚 Exam Practice</button>
                </div>`
              : `<div class="nav-tabs">
                  <button class="nav-tab ${state.mainTab === 'SHIFT' ? 'active' : ''}" onclick="window.AIS.switchMainTab('SHIFT')">🏫 In Class</button>
                  <button class="nav-tab ${state.mainTab === 'STUDY' ? 'active' : ''}" onclick="window.AIS.switchMainTab('STUDY')">📚 Exam Practice</button>
                  <button class="nav-tab ${state.mainTab === 'PROJECT' ? 'active' : ''}" onclick="window.AIS.switchMainTab('PROJECT')">📝 Homework &amp; Project</button>
                </div>`
      }
      <div class="top-actions">
        ${effectiveTeacher ? cohortSwitchHtml : ''}
        ${
          state.isTeacher
            ? `<div style="display:inline-flex;gap:3px;padding:2px;border-radius:8px;background:rgba(255,255,255,0.1);align-items:center;">
                 ${state.isAdmin ? `<button class="icon-btn" style="background:var(--purple);border-color:var(--purple);padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.openAdminPanel()">⚙️ Admin</button>` : ''}
                 <button class="icon-btn" style="${!state.studentPreviewMode ? 'background:var(--ok);border-color:var(--ok);' : ''}padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.openTeacherPortal()">👨‍🏫 Teacher</button>
                 <button class="icon-btn" style="${state.studentPreviewMode ? 'background:#0D9488;border-color:#0D9488;' : ''}padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.toggleStudentPreview()" title="Preview exact Student Portal">🎓 Student</button>
               </div>`
            : `<span class="badge badge-info" style="background:rgba(56,189,248,0.18);color:#E0F2FE;border-color:rgba(56,189,248,0.35);">${esc(myDisplay)}</span>`
        }
        <details class="tools-menu">
          <summary class="icon-btn" style="padding:5px 10px;font-size:0.78rem;">☰ Menu</summary>
          <div class="tools-menu-panel">
            ${state.isTeacher ? `<div style="padding:4px 10px;font-size:0.74rem;color:#94A3B8;font-weight:700;">${esc(myDisplay)}</div>` : ''}
            ${
              state.isTeacher
                ? `<button type="button" class="tools-menu-item" onclick="this.closest('details').open=false;window.AIS.setTeacherViewMode('${state.teacherViewMode === 'MOBILE' ? 'PROJECTOR' : 'MOBILE'}')"><span>${state.teacherViewMode === 'MOBILE' ? '🖥️ Smartboard' : '📱 Phone Control'}</span></button>
                   <button type="button" class="tools-menu-item" onclick="this.closest('details').open=false;window.AIS.switchMainTab('COHORTS')"><span>👥 Class List</span></button>
                   <button type="button" class="tools-menu-item" onclick="this.closest('details').open=false;window.AIS.switchMainTab('PAPER')"><span>📋 Printable Sheets</span></button>
                   <button type="button" class="tools-menu-item" onclick="this.closest('details').open=false;window.AIS.switchMainTab('EXTRA_TIME')"><span>☕ Bonus Activities</span></button>
                   <div style="border-top:1px solid #334155;margin:4px 0;"></div>`
                : ''
            }
            <button type="button" class="tools-menu-item" onclick="this.closest('details').open=false;window.AIS.openGlossaryModal()"><span>🌐 Key Words (عربي)</span></button>
            <button type="button" class="tools-menu-item" onclick="window.AIS.toggleSoundBtn()"><span>${isSoundEnabled() ? '🔊 Sound: ON' : '🔇 Sound: OFF'}</span></button>
            <div style="display:flex;gap:6px;padding:4px 8px;">
              <button type="button" class="icon-btn" style="flex:1;text-align:center;" onclick="window.AIS.adjustScale(-0.07)" title="Smaller text">A-</button>
              <button type="button" class="icon-btn" style="flex:1;text-align:center;" onclick="window.AIS.adjustScale(0.07)" title="Larger text">A+</button>
            </div>
            <button type="button" class="tools-menu-item" style="color:#FCA5A5;border-top:1px solid #334155;border-radius:0 0 8px 8px;margin-top:2px;padding-top:8px;" onclick="window.AIS.handleSignOut()"><span>Exit / Sign Out</span></button>
          </div>
        </details>
      </div>
    `;
  }

  if (corridorMount) {
    const corridorHtml = renderCorridorBannerHtml(state.corridorDoc, ses, viewState);
    corridorMount.style.display = corridorHtml ? 'block' : 'none';
    corridorMount.innerHTML = corridorHtml;
  }

  // Always keep the noisy horizontal 11/22-pill lesson strip hidden; use the clean Lesson dropdown instead.
  const studentInLiveRoom = !effectiveTeacher && !!state.roomDoc;
  if (sessionStripMount) {
    sessionStripMount.style.display = 'none';
  }

  if (state.mainTab === 'SHIFT' && effectiveTeacher && state.teacherViewMode === 'MOBILE') {
    state.activeGlossary = getCur()?.glossary || [];
    root.innerHTML = renderMobileRemoteHtml(state, ses);
    return;
  }

  if (state.mainTab === 'SHIFT' && effectiveTeacher && state.teacherViewMode === 'PROJECTOR') {
    const existingStage = root.querySelector('#smartboardStage');
    const slidesId = String(ses.googleSlidesId || '');
    if (existingStage && existingStage.getAttribute('data-slides-id') === slidesId) {
      const barMount = root.querySelector('#smartboardBarMount');
      const audioDock = root.querySelector('#smartboardAudioDock');
      const ovMount = root.querySelector('#smartboardOverlayMount');
      if (barMount) barMount.innerHTML = renderProjectorBarHtml(state, ses);
      if (audioDock) {
        const wantAudioKey = isBoardAudioOpen(state, ses) ? String(ses.audioFile || '') : '';
        if (audioDock.getAttribute('data-audio-key') !== wantAudioKey) {
          if (!wantAudioKey) {
            const oldEl = audioDock.querySelector('#smartboardAudioEl');
            if (oldEl?.pause) oldEl.pause();
          }
          state.smartboardAudioScriptOpen = false;
          audioDock.setAttribute('data-audio-key', wantAudioKey);
          audioDock.innerHTML = renderProjectorAudioDockHtml(state, ses);
          if (wantAudioKey) {
            const newEl = audioDock.querySelector('#smartboardAudioEl');
            if (newEl) newEl.playbackRate = Number(state.smartboardAudioSpeed || 1.0);
          }
        }
      }
      if (ovMount) ovMount.innerHTML = renderProjectorOverlayHtml(state, ses);
    } else {
      root.innerHTML = renderProjectorViewHtml(state, ses);
      const newEl = root.querySelector('#smartboardAudioEl');
      if (newEl) newEl.playbackRate = Number(state.smartboardAudioSpeed || 1.0);
    }
    return;
  }

  const previewBannerHtml = state.studentPreviewMode
    ? `<div class="card no-print" style="background:#0F172A;color:#fff;padding:10px 14px;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;border:2px solid #0D9488;">
         <span><strong>🎓 Student Portal Preview</strong> &mdash; Seeing the exact view your students see.</span>
         <button class="btn ok" style="padding:5px 12px;font-size:0.8rem;" onclick="window.AIS.toggleStudentPreview()">← Return to Teacher View</button>
       </div>`
    : '';

  if (state.mainTab === 'STUDY') {
    root.innerHTML = previewBannerHtml + renderStudyHubHtml(viewState);
    return;
  }

  if (state.mainTab === 'PROJECT') {
    root.innerHTML = previewBannerHtml + renderProjectStudioHtml(viewState);
    return;
  }

  if (state.mainTab === 'ARCADE') {
    root.innerHTML = previewBannerHtml + renderArcadeHtml(viewState);
    return;
  }

  const backToBoardBanner = `<div class="no-print" style="margin-bottom:10px;"><button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.openTeacherPortal()">← Back to Smartboard</button></div>`;

  if (state.mainTab === 'COHORTS' && effectiveTeacher) {
    root.innerHTML = backToBoardBanner + renderRosterManagerHtml(state);
    return;
  }

  if (state.mainTab === 'PAPER' && effectiveTeacher) {
    root.innerHTML = backToBoardBanner + renderTeacherPaperHubHtml(state, ses);
    return;
  }

  if (state.mainTab === 'EXTRA_TIME' && effectiveTeacher) {
    const localBoardOverlay =
      !state.roomDoc?.isOpen && state.localProjectedExtraTime?.active
        ? `<div class="et-local-overlay">${renderExtraTimeBoardCardHtml(state.localProjectedExtraTime, true)}</div>`
        : '';
    root.innerHTML = `${backToBoardBanner}${localBoardOverlay}${renderExtraTimePanelHtml(state, ses)}`;
    return;
  }

  // MAIN LESSON WORKSPACE VIEW
  const isRamadan = state.roomDoc ? !!state.roomDoc.ramadanMode : !!ses.isRamadanDefault;
  const maxPhaseAllowed = getMaxUnlockedPhaseNum();
  if (!effectiveTeacher && (PHASE_ORDER[state.activePhase] || 1) > maxPhaseAllowed) {
    state.activePhase = state.roomDoc?.phase || 'BRIEFING';
  }

  const phaseNavHtml = getShiftPhases().map((ph) => {
    let done = false;
    if (ph.id === 'SIMULATOR' && state.simResults[ses.code]?.slaPct >= 88) done = true;
    if (ph.id === 'JIGSAW' && state.myPod?.solved) done = true;
    if (ph.id === 'DELIVERABLE' && state.ticketSubmitted[ses.code]) done = true;
    const isLocked = studentStrictlyLocked
      ? ph.id !== state.roomDoc.phase
      : !effectiveTeacher && ph.num > maxPhaseAllowed;
    return `<button class="phase-step ${state.activePhase === ph.id ? 'active' : ''} ${done ? 'completed' : ''}" style="${isLocked ? 'opacity:0.45;cursor:not-allowed;' : ''}" ${isLocked ? 'disabled title="Follows your teacher during live class"' : ''} onclick="window.AIS.goPhase('${ph.id}')">${isLocked ? '🔒 ' : done ? '✓ ' : ''}${esc(ph.label)}</button>`;
  }).join('');

  let phaseContent = '';
  if (state.activePhase === 'BRIEFING') {
    const pillars = ses.stage1?.pillars || [];
    const rFocus =
      state.roomDoc &&
      state.roomDoc.phase === 'BRIEFING' &&
      typeof state.roomDoc.focusPointIdx === 'number' &&
      Number.isInteger(state.roomDoc.focusPointIdx) &&
      state.roomDoc.focusPointIdx >= 0 &&
      state.roomDoc.focusPointIdx < pillars.length
        ? state.roomDoc.focusPointIdx
        : null;
    const targetFocusIdx =
      !effectiveTeacher && rFocus !== null && state.roomDoc?.strictLock !== false
        ? rFocus
        : typeof state.focusPointIdx?.[ses.code] === 'number'
          ? state.focusPointIdx[ses.code]
          : rFocus;
    if (targetFocusIdx !== null && pillars[targetFocusIdx]) {
      const fKey = `${ses.code}_${targetFocusIdx}`;
      if (!state.focusDrill[fKey]?.items?.length) {
        state.focusDrill[fKey] = {
          round: 0,
          items: buildSinglePointDrill(ses, targetFocusIdx, getPractice150Q(), { round: 0, count: 4 }),
          picks: {}
        };
      }
    }
    phaseContent = renderPhase1BriefingHtml(viewState, ses);
  }
  else if (state.activePhase === 'SIMULATOR') phaseContent = renderPhase2SimulatorHtml(viewState, ses);
  else if (state.activePhase === 'JIGSAW') phaseContent = renderPhase3JigsawHtml(viewState, ses);
  else if (state.activePhase === 'DELIVERABLE') phaseContent = renderPhase4DeliverableHtml(viewState, ses);
  else phaseContent = renderPhase5ArenaHtml(viewState, ses);

  // Calm compact single-card header for students inside a Live Room so Task #1 starts right near the top of their phone!
  if (studentInLiveRoom) {
    const autoSynced = !!state.roomDoc.cohortId;
    root.innerHTML = `
      ${previewBannerHtml}
      <div class="student-live-header">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-ok">● Live &bull; ${esc(state.roomDoc.cohortName || state.activeCourse || 'Class')}</span>
            <span class="badge badge-info" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">📊 ${esc(getStageSlideRange(ses, state.activePhase))}</span>
            <span style="font-size:0.82rem;color:#BAE6FD;font-weight:700;">📍 ${esc(ses.corridorHub)}</span>
          </div>
          ${autoSynced ? '' : `<button class="icon-btn" style="padding:3px 8px;font-size:0.74rem;" onclick="window.AIS.leaveLiveRoom()">Leave Room</button>`}
        </div>
        <h1 style="margin:6px 0 2px;font-size:1.22rem;line-height:1.28;">${esc(ses.code)}: ${esc(ses.title)}</h1>
        <div class="phase-bar">${phaseNavHtml}</div>
      </div>
      ${renderLiveMixerOverlayHtml(viewState, ses)}
      ${renderStudentCollabOverlayHtml(viewState, ses)}
      ${state.roomDoc?.extraTimeBoard?.active ? renderExtraTimeBoardCardHtml(state.roomDoc.extraTimeBoard, false) : ''}
      ${phaseContent}
    `;
    return;
  }

  const teacherLiveDesktop = effectiveTeacher && !!state.roomDoc;
  const localEtOverlay =
    effectiveTeacher && !state.roomDoc?.isOpen && state.localProjectedExtraTime?.active
      ? `<div class="et-local-overlay">${renderExtraTimeBoardCardHtml(state.localProjectedExtraTime, true)}</div>`
      : '';
  root.innerHTML = `
    ${previewBannerHtml}
    ${effectiveTeacher ? renderTeacherCommandPanelHtml(state, ses) : ''}
    ${localEtOverlay}
    ${renderLiveMixerOverlayHtml(viewState, ses)}

    ${
      teacherLiveDesktop
        ? `<div class="card hero" style="padding:10px 16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <h1 style="margin:0;font-size:1.18rem;">${esc(ses.code)}: ${esc(ses.title)}</h1>
              <span class="badge badge-info" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.28);padding:4px 9px;">
                📍 ${esc(ses.corridorHub)}
              </span>
            </div>
          </div>`
        : `<div class="card hero" style="padding:14px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
              <h1 style="margin:0;font-size:1.3rem;">${esc(ses.code)}: ${esc(ses.title)}</h1>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                <span class="badge badge-info" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.28);padding:4px 9px;">
                  📍 ${esc(ses.corridorHub)}
                </span>
                <button type="button" class="icon-btn" style="padding:4px 9px;font-size:0.76rem;" title="Reset your Step 1–4 activities for this lesson" onclick="window.AIS.resetLessonActivities('${esc(ses.code)}')">↺ Reset Lesson</button>
              </div>
            </div>
            <div class="phase-bar">${phaseNavHtml}</div>
          </div>`
    }

    ${phaseContent}
  `;
}

document.documentElement.style.setProperty('--scale', state.scale);
if (state.extraStudyOpen) {
  ensureExtraStudyLoaded();
} else if (state.activeCourse && findCourseByCode(state.activeCourse)?.active) {
  ensureCourseLoaded(state.activeCourse);
} else {
  render();
}
