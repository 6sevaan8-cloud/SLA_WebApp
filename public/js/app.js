import { CURRICULUM } from '../data/curriculum.js';
import { PRACTICE_150Q } from '../data/study_hub.js';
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
  serverTimestamp,
  studentLoginOrRegister,
  teacherGoogleLogin,
  guestQuickDemoLogin,
  playTone,
  toggleSound,
  isSoundEnabled
} from './firebase-config.js?v=2';
import { buildDynamicJigsawPods, buildHealedPodPayload, mergeRolesForSeat } from './jigsaw-engine.js';
import { ARENA_MODES, buildArenaDeck, buildPublicQuestionPrompt, scoreArenaRound } from './arena-engine.js';
import {
  esc,
  SHIFT_PHASES,
  renderCorridorBannerHtml,
  renderTeacherCommandPanelHtml,
  renderPhase1BriefingHtml,
  renderPhase2SimulatorHtml,
  renderPhase3JigsawHtml,
  renderPhase4DeliverableHtml,
  renderPhase5ArenaHtml,
  renderArcadeHtml
} from './views-shift.js';
import { AIS215_TOOLS, renderStudyHubHtml, renderProjectStudioHtml } from './views-study-project.js';
import { renderMobileRemoteHtml, renderProjectorViewHtml } from './views-teacher-mobile.js';

const PHASE_ORDER = { BRIEFING: 1, SIMULATOR: 2, JIGSAW: 3, DELIVERABLE: 4, ARENA: 5 };

const SLA_COURSES = [
  {
    code: 'AIS215',
    active: true,
    icon: '🚛',
    title: 'AI & Automation in Supply Chains',
    desc: '22 live lessons, 100-truck tests, team clue cards, 10-round class games, 150Q study hub, and 20-mark team project.'
  },
  {
    code: 'ENG101',
    active: false,
    icon: '🗣️',
    title: 'English Communication I',
    desc: 'Everyday workplace English speaking, listening, and Saudi logistics vocabulary.'
  },
  {
    code: 'ENG201',
    active: false,
    icon: '📝',
    title: 'English Communication II',
    desc: 'Clear workplace emails, shift handover notes, and team problem-solving in English.'
  },
  {
    code: 'SSK103',
    active: false,
    icon: '🤝',
    title: 'Workplace & Soft Skills',
    desc: 'Teamwork, time planning, customer care, and clear communication on the job.'
  },
  {
    code: 'OHS113',
    active: false,
    icon: '🦺',
    title: 'Occupational Health & Safety',
    desc: 'Warehouse safety rules, PPE checks, hazard spotting, and safe emergency actions.'
  }
];

function getMaxUnlockedSessionIdx() {
  if (state.isTeacher) return CURRICULUM.sessions.length - 1;
  const fromCorridor = typeof state.corridorDoc?.maxUnlockedIdx === 'number' ? state.corridorDoc.maxUnlockedIdx : 0;
  let roomIdx = -1;
  if (state.roomDoc?.sessionCode) {
    roomIdx = CURRICULUM.sessions.findIndex((s) => s.code === state.roomDoc.sessionCode);
  }
  return Math.max(0, fromCorridor, roomIdx);
}

function getMaxUnlockedPhaseNum() {
  if (state.isTeacher) return 5;
  if (!state.roomDoc) {
    // Outside a live room: allow reviewing Phases 1-4 + solo Arena of already-taught lessons
    return 5;
  }
  if (state.roomDoc.strictLock === false) return 5;
  const curNum = PHASE_ORDER[state.roomDoc.phase] || 1;
  const maxNum = Number(state.roomDoc.maxUnlockedPhase || curNum);
  return Math.max(curNum, maxNum);
}

function isStudentLockedToLiveRoomSession() {
  return !state.isTeacher && !!state.roomDoc && state.roomDoc.strictLock !== false;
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
  const hit = SLA_COURSES.find((c) => c.code === seg);
  return hit ? hit.code : null;
}

const state = {
  authReady: false,
  user: null,
  isTeacher: false,
  localSandboxTeacher: false,
  userProfile: null,
  authTab: 'STUDENT', // 'STUDENT' | 'FIRST_TIME' | 'TEACHER'
  authError: '',
  authBusy: false,

  activeCourse: detectCourseFromUrlPath() || savedLocal.activeCourse || 'AIS215',
  mainTab: 'SHIFT', // 'SHIFT' | 'STUDY' | 'PROJECT' | 'ARCADE'
  sessionIdx: savedLocal.sessionIdx || 0,
  activePhase: 'BRIEFING',
  scale: savedLocal.scale || 1,
  glossLang: savedLocal.glossLang || 'ar',

  // Persistent 22-Session Corridor Digital Twin
  corridorDoc: null,

  // Live Classroom Room State
  activeRoomCode: savedLocal.activeRoomCode || new URLSearchParams(window.location.search).get('room')?.toUpperCase() || '',
  roomDoc: null,
  presenceList: [],
  onlineStudents: [],
  allPods: [],
  myPod: null,
  deliverablesList: [],
  showRosterDrawer: true,
  teacherViewMode: window.innerWidth <= 860 ? 'MOBILE' : 'FULL', // 'FULL' | 'MOBILE' | 'PROJECTOR'
  remoteTab: 'REMOTE', // 'REMOTE' | 'PROGRESS' | 'LESSON' | 'SOCRATIC'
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
  arcade: { active: null, pool: [], idx: 0, score: 0, streak: 0, lives: 3, time: 60, picked: null, over: false, msg: '' }
};

let unsubCorridor = null;
let unsubUser = null;
let unsubRoom = null;
let unsubTeacherPresence = null;
let unsubTeacherPods = null;
let unsubTeacherDeliverables = null;
let unsubTeacherArenaAnswers = null;
let unsubStudentPod = null;
let unsubProject = null;
let heartbeatTimer = null;
let arenaTickTimer = null;
let arcadeTickTimer = null;
let showcaseTimer = null;

function persistLocal() {
  try {
    localStorage.setItem(
      LOCAL_CACHE_KEY,
      JSON.stringify({
        activeCourse: state.activeCourse,
        sessionIdx: state.sessionIdx,
        scale: state.scale,
        glossLang: state.glossLang,
        activeRoomCode: state.activeRoomCode,
        labState: state.labState,
        simChoices: state.simChoices,
        simResults: state.simResults,
        ticketDrafts: state.ticketDrafts,
        ticketRulePick: state.ticketRulePick,
        ticketSubmitted: state.ticketSubmitted
      })
    );
  } catch (_) {}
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
    unsubStudentPod
  ].forEach((fn) => {
    if (typeof fn === 'function') fn();
  });
  unsubRoom = unsubTeacherPresence = unsubTeacherPods = unsubTeacherDeliverables = unsubTeacherArenaAnswers = unsubStudentPod = null;
  if (heartbeatTimer) {
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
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
  const code = String(rawCode || '')
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
  if (!code) return;
  clearRoomListeners();
  state.activeRoomCode = code;
  persistLocal();

  const roomRef = doc(db, 'rooms', code);
  let lastTwistId = null;
  let lastQKey = null;

  unsubRoom = onSnapshot(
    roomRef,
    (snap) => {
      if (!snap.exists()) {
        state.roomDoc = null;
        render();
        return;
      }
      const data = snap.data();
      state.roomDoc = data;

      // Sync active session & phase across BOTH students AND dual teacher devices (Smartphone <-> Smartboard!)
      const sesIdx = CURRICULUM.sessions.findIndex((s) => s.code === data.sessionCode);
      if (sesIdx >= 0) {
        state.sessionIdx = sesIdx;
      }
      if (data.phase && state.mainTab === 'SHIFT') {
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
onAuthStateChanged(auth, async (user) => {
  state.authReady = true;
  state.user = user;
  state.isTeacher = !!(user && user.email === TEACHER_EMAIL) || state.localSandboxTeacher;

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
    // Subscribe to Persistent 22-Session Saudi Corridor Digital Twin
    unsubCorridor = onSnapshot(
      doc(db, 'corridor', 'global'),
      (snap) => {
        if (snap.exists()) {
          state.corridorDoc = snap.data();
        } else if (state.isTeacher) {
          setDoc(doc(db, 'corridor', 'global'), {
            era: 1,
            activeSession: 'L01',
            throughputPerHr: 420,
            coldChainIntegrity: 91.5,
            zatcaClearancePct: 93.2,
            sarSaved: 185000,
            botsDeployed: 2,
            overridesCaught: 8,
            updatedAt: new Date().toISOString()
          }).catch(() => {});
        }
        if (!activeElementIsInput()) render();
      },
      () => {}
    );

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
    } else {
      window.AIS.refreshAllProjects();
      window.AIS.refreshOpenRooms();
    }

    if (state.activeRoomCode) {
      connectToRoom(state.activeRoomCode);
    }
  } else {
    state.userProfile = null;
    state.activeProject = null;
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
  const ses = CURRICULUM.sessions[state.sessionIdx];
  try {
    await setDoc(
      doc(db, 'corridor', 'global'),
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

  async handleTeacherGoogleAuth() {
    state.authBusy = true;
    state.authError = '';
    render();
    try {
      const u = await teacherGoogleLogin();
      if (u.email !== TEACHER_EMAIL) {
        state.authError = `Signed in as ${u.email}. Note: Instructor Smartboard write authority is configured for ${TEACHER_EMAIL}.`;
      }
      playTone('ok');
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
    clearRoomListeners();
    state.localSandboxTeacher = false;
    await signOut(auth);
    render();
  },

  joinLiveRoomByCode(codeOverride) {
    const val = codeOverride || document.getElementById('studentRoomCodeInput')?.value || '';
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
    persistLocal();
    render();
  },

  switchMainTab(tab) {
    state.mainTab = tab;
    if (tab !== 'ARCADE' && arcadeTickTimer) {
      clearInterval(arcadeTickTimer);
      arcadeTickTimer = null;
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
    persistLocal();
    const ses = CURRICULUM.sessions[idx];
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
          maxUnlockedPhase: 1,
          eyesUpLocked: false,
          activeTwist: null,
          updatedAt: new Date().toISOString()
        }).catch(() => {});
      }
      render();
    },

  goPhase(phaseId) {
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
  async createLiveRoom() {
    if (!state.isTeacher || !state.user) return;
    const custom = (document.getElementById('customRoomInput')?.value || '')
      .trim()
      .toUpperCase()
      .replace(/[^A-Z0-9]/g, '');
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const autoCode = Array.from({ length: 4 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
    const roomCode = custom.length >= 3 ? custom : autoCode;
    const ses = CURRICULUM.sessions[state.sessionIdx];

    await setDoc(doc(db, 'rooms', roomCode), {
      roomCode,
      teacherUid: state.user.uid,
      sessionCode: ses.code,
      isOpen: true,
      ramadanMode: !!ses.isRamadanDefault,
      phase: 'BRIEFING',
      maxUnlockedPhase: 1,
      strictLock: true,
      eyesUpLocked: false,
      activeTwist: null,
      arena: {
        mode: ses.recommendedArena || 'BLITZ',
        status: 'LOBBY',
        qIndex: 0,
        totalQ: ses.isRamadanDefault ? 5 : 8,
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
    await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
      ramadanMode: !state.roomDoc.ramadanMode,
      updatedAt: new Date().toISOString()
    });
  },

  toggleRosterDrawer() {
    state.showRosterDrawer = !state.showRosterDrawer;
    render();
  },

  setTeacherViewMode(mode) {
    state.teacherViewMode = mode;
    if (mode === 'MOBILE' || mode === 'PROJECTOR') {
      state.mainTab = 'SHIFT';
    }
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

  async refreshOpenRooms() {
    if (!state.isTeacher) return;
    try {
      const qRooms = query(collection(db, 'rooms'), where('isOpen', '==', true));
      const snap = await getDocs(qRooms);
      const list = [];
      snap.forEach((d) => list.push(d.data()));
      state.openTeacherRooms = list;
      if (!state.activeRoomCode && list.length === 1) {
        // Auto-connect Smartphone Remote or Projector to the single live open room!
        connectToRoom(list[0].roomCode);
        return;
      }
      render();
    } catch (_) {}
  },

  async setRoomPhase(phaseId) {
    state.activePhase = phaseId;
    if (state.isTeacher && state.roomDoc) {
      const targetNum = PHASE_ORDER[phaseId] || 1;
      const prevMax = Number(state.roomDoc.maxUnlockedPhase || 1);
      await updateDoc(doc(db, 'rooms', state.activeRoomCode), {
        phase: phaseId,
        maxUnlockedPhase: Math.max(prevMax, targetNum),
        eyesUpLocked: false,
        updatedAt: new Date().toISOString()
      });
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
    const ses = CURRICULUM.sessions[state.sessionIdx];
    const online = state.onlineStudents.length > 0 ? state.onlineStudents : state.presenceList;
    if (online.length === 0) {
      alert('No trainees are checked into Room ' + state.activeRoomCode + ' yet! Have students enter the Room Code first.');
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

    const ses = CURRICULUM.sessions[state.sessionIdx];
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

  async broadcastWorkplaceTwist() {
    if (!state.isTeacher || !state.roomDoc) return;
    const ses = CURRICULUM.sessions[state.sessionIdx];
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
    const ses = CURRICULUM.sessions[state.sessionIdx];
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
    delete state.labState['ord_' + sc];
    persistLocal();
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

  pickSimControl(sc, ctrlIdx, optIdx) {
    const cur = state.simChoices[sc] ? [...state.simChoices[sc]] : [0, 0, 0];
    cur[ctrlIdx] = optIdx;
    state.simChoices[sc] = cur;
    persistLocal();
    render();
  },

  async run100ShipmentSim(sc) {
    const ses = CURRICULUM.sessions.find((s) => s.code === sc);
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
    persistLocal();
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
    const ses = CURRICULUM.sessions.find((s) => s.code === sc);
    const rule = state.ticketRulePick[sc] || ses?.liveJigsaw?.decisions?.[0] || '';
    const finalNote = txt || `Checked all 3 A4 paper sketch boxes (${checkedCount}/3)`;
    state.ticketSubmitted[sc] = true;
    persistLocal();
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
    const ses = CURRICULUM.sessions[state.sessionIdx];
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
  },

  async revealArenaRound() {
    if (!state.isTeacher || !state.roomDoc?.arena) return;
    const ses = CURRICULUM.sessions[state.sessionIdx];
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
    const ses = CURRICULUM.sessions[state.sessionIdx];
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
    const ses = CURRICULUM.sessions.find((s) => s.code === sc);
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
    const q = PRACTICE_150Q.find((x) => x.id === qId);
    if (!q) return;
    const ok = choiceIdx === q.answer;
    playTone(ok ? 'ok' : 'err');
    const nextStats = { ...(state.userProfile?.practiceStats || {}), [qId]: { choice: choiceIdx, ok } };
    if (state.userProfile) state.userProfile.practiceStats = nextStats;
    render();

    if (state.user && !state.isTeacher) {
      updateDoc(doc(db, 'users', state.user.uid), {
        practiceStats: nextStats,
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    }
  },

  resetStudyItem(qId) {
    const nextStats = { ...(state.userProfile?.practiceStats || {}) };
    delete nextStats[qId];
    if (state.userProfile) state.userProfile.practiceStats = nextStats;
    render();
  },

  inputStudyWritten(qId, val) {
    state.writtenPracticeDrafts[qId] = val;
    render();
  },

  async saveStudyWritten(qId) {
    const q = PRACTICE_150Q.find((x) => x.id === qId);
    if (!q) return;
    const text = (state.writtenPracticeDrafts[qId] || '').trim();
    const wc = text ? text.split(/\s+/).length : 0;
    const kws = q.keywords || [];
    const hits = kws.filter((k) => text.toLowerCase().includes(k.toLowerCase()));
    const ok = wc >= (q.minWords || 15) && hits.length >= Math.min(2, kws.length);
    playTone(ok ? 'ok' : 'warn');

    const nextStats = {
      ...(state.userProfile?.practiceStats || {}),
      [qId]: { ok, text: text.slice(0, 400) }
    };
    if (state.userProfile) state.userProfile.practiceStats = nextStats;
    state.studyReveal[qId] = true;
    render();

    if (state.user && !state.isTeacher) {
      updateDoc(doc(db, 'users', state.user.uid), {
        practiceStats: nextStats,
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
    const scenarioId = document.getElementById('newSquadScenario')?.value || CURRICULUM.projectScenarios[0].id;
    const scen = CURRICULUM.projectScenarios.find((s) => s.id === scenarioId) || CURRICULUM.projectScenarios[0];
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
        steps: [
          { tool: AIS215_TOOLS[0], action: '' },
          { tool: AIS215_TOOLS[6], action: '' },
          { tool: AIS215_TOOLS[11], action: '' },
          { tool: AIS215_TOOLS[14], action: '' }
        ]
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
    const scen = CURRICULUM.projectScenarios.find((s) => s.id === scenId);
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
    const p1 = Math.max(0, Math.min(5, Number(document.getElementById('gr_p1')?.value || 0)));
    const p2 = Math.max(0, Math.min(6, Number(document.getElementById('gr_p2')?.value || 0)));
    const p3 = Math.max(0, Math.min(5, Number(document.getElementById('gr_p3')?.value || 0)));
    const p4 = Math.max(0, Math.min(4, Number(document.getElementById('gr_p4')?.value || 0)));
    const feedback = (document.getElementById('gr_fb')?.value || '').slice(0, 600);
    await updateDoc(doc(db, 'projects', state.activeProject.squadId), {
      rubricGrade: { p1, p2, p3, p4, total: p1 + p2 + p3 + p4, feedback },
      updatedAt: new Date().toISOString()
    });
    playTone('fanfare');
    window.AIS.refreshAllProjects();
  },

  // Unwind Arcade Mini-Games
  startArcade(kind) {
    if (arcadeTickTimer) clearInterval(arcadeTickTimer);
    if (kind === 'belt') {
      state.arcade = {
        active: 'belt',
        pool: [...CURRICULUM.arcade.beltRush].sort(() => Math.random() - 0.5),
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
        pool: [...CURRICULUM.arcade.mythBlitz].sort(() => Math.random() - 0.5),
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
        pool: [...CURRICULUM.arcade.hubRescue],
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

  selectCourse(courseCode) {
    const found = SLA_COURSES.find((c) => c.code === courseCode) || SLA_COURSES[0];
    state.activeCourse = found.code;
    document.title = found.code;
    try {
      const targetPath = '/' + found.code.toLowerCase() + (window.location.search || '');
      if (window.location.pathname.toLowerCase() !== '/' + found.code.toLowerCase()) {
        window.history.pushState({ course: found.code }, '', targetPath);
      }
    } catch (_) {}
    persistLocal();
    render();
  }
};

window.addEventListener('popstate', () => {
  const fromPath = detectCourseFromUrlPath();
  if (fromPath && fromPath !== state.activeCourse) {
    state.activeCourse = fromPath;
    document.title = fromPath;
    persistLocal();
    render();
  }
});

function renderGlossaryModalBody(highlightKey = '') {
  const sel = document.getElementById('glossLangSelect');
  if (sel && !sel.options.length) {
    sel.innerHTML = CURRICULUM.languages
      .map(([code, lbl]) => `<option value="${esc(code)}">${esc(lbl)}</option>`)
      .join('');
  }
  if (sel) sel.value = state.glossLang;

  const box = document.getElementById('glossBody');
  if (!box) return;
  const entries = Object.values(CURRICULUM.glossary);
  const ordered = highlightKey
    ? [
        ...entries.filter((e) => e.term.toLowerCase() === highlightKey.toLowerCase()),
        ...entries.filter((e) => e.term.toLowerCase() !== highlightKey.toLowerCase())
      ]
    : entries;

  box.innerHTML = ordered
    .map((g) => {
      const tr = g.translations?.[state.glossLang] || g.translations?.ar || '';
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
// MASTER RENDER & SLA MULTI-COURSE PLACEHOLDERS (AIS215 + ENG101, ENG201, SSK103, OHS113)
// ============================================================================
function renderCourseSwitcherChipsHtml() {
  const chips = SLA_COURSES.map((c) => {
    const isSel = state.activeCourse === c.code;
    return `<button class="course-chip desktop-only-chips ${isSel ? 'active' : ''} ${c.active ? '' : 'soon'}" onclick="window.AIS.selectCourse('${c.code}')">${c.icon} ${esc(c.code)}${c.active ? '' : ' • Soon'}</button>`;
  }).join('');

  const mobileSelect = `
    <select class="course-select-mobile" aria-label="Select SLA Course" onchange="window.AIS.selectCourse(this.value)">
      ${SLA_COURSES.map(
        (c) =>
          `<option value="${esc(c.code)}" ${state.activeCourse === c.code ? 'selected' : ''}>${c.icon} ${esc(c.code)}${c.active ? '' : ' (Soon)'}</option>`
      ).join('')}
    </select>
  `;
  return chips + mobileSelect;
}

function renderCoursePlaceholderHtml(courseMeta) {
  return `
    <div class="auth-wrap" style="max-width:760px;">
      <div class="card hero" style="text-align:center;padding:30px 22px;">
        <div class="kicker">SAUDI LOGISTICS ACADEMY (SLA) &bull; COURSE WORKSPACE</div>
        <div style="font-size:3rem;margin:8px 0 2px;">${courseMeta.icon}</div>
        <h1 style="margin:4px 0;font-size:2rem;">${esc(courseMeta.code)}</h1>
        <div style="font-size:1.1rem;font-weight:700;color:#E0F2FE;margin-bottom:8px;">${esc(courseMeta.title)}</div>
        <span class="badge badge-warn" style="font-size:0.88rem;padding:6px 14px;">⏳ Placeholder — Coming Soon</span>
      </div>

      <div class="card accent-cyan">
        <h2 style="margin:0 0 8px;font-size:1.2rem;">What Will Open Here for ${esc(courseMeta.code)}</h2>
        <p style="margin:0 0 12px;color:var(--muted);">${esc(courseMeta.desc)}</p>
        <ul style="margin:0 0 16px;padding-left:20px;line-height:1.65;font-size:0.94rem;">
          <li><strong>📱 Calm Smartphone Lessons:</strong> Synced step-by-step with your teacher's Smartboard slides.</li>
          <li><strong>🤝 Live Team Clue Cards:</strong> Dealt automatically to students in class that day.</li>
          <li><strong>🎮 10-Round Live Class Game:</strong> Whole-class speed &amp; team games every lesson.</li>
          <li><strong>📚 Day-1 Exam Study Hub:</strong> Bilingual vocabulary and practice questions with your same SLA login.</li>
        </ul>
        <button class="btn cyan lg" onclick="window.AIS.selectCourse('AIS215')">
          ← Back to AIS215 (Live Now)
        </button>
      </div>
    </div>
  `;
}

function renderAuthGateHtml() {
  const t = state.authTab;
  return `
    <div class="auth-wrap">
      <div class="card hero" style="text-align:center;padding:24px 20px;">
        <div class="kicker">SAUDI LOGISTICS ACADEMY (SLA)</div>
        <h1 style="margin:6px 0;font-size:2rem;">AIS215</h1>
        <p style="margin:0 auto;max-width:600px;color:#E0F2FE;font-size:0.96rem;">
          AI &amp; Automation in Supply Chains &bull; Live Class App &amp; Study Hub
        </p>
      </div>

      <div class="card" style="padding:13px 16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span class="kicker">SLA COURSES</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${SLA_COURSES.map(
              (c) =>
                `<button class="btn ${state.activeCourse === c.code ? 'cyan' : 'ghost'}" style="padding:6px 11px;font-size:0.8rem;" onclick="window.AIS.selectCourse('${c.code}')">${c.icon} ${esc(c.code)}${c.active ? ' (Live)' : ' (Soon)'}</button>`
            ).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;border-bottom:1px solid var(--bdr);padding-bottom:12px;">
          <button class="btn ${t === 'STUDENT' ? 'cyan' : 'ghost'}" onclick="window.AIS.setAuthTab('STUDENT')">🎓 Student Sign-In</button>
          <button class="btn ${t === 'FIRST_TIME' ? 'ok' : 'ghost'}" onclick="window.AIS.setAuthTab('FIRST_TIME')">✨ New Student (10s)</button>
          <button class="btn ${t === 'TEACHER' ? 'purple' : 'ghost'}" onclick="window.AIS.setAuthTab('TEACHER')">👨‍🏫 Teacher</button>
        </div>

        ${
          state.authError
            ? `<div style="margin-bottom:12px;padding:10px 12px;border-radius:9px;background:var(--err-soft);border:1px solid #FECACA;color:#991B1B;font-weight:700;font-size:0.88rem;">
                ⚠️ ${esc(state.authError)}
              </div>`
            : ''
        }

        ${
          t === 'TEACHER'
            ? `<div style="padding:8px 0;">
                <h2 style="margin:0 0 6px;">👨‍🏫 Teacher Sign-In (Phone Remote &amp; Smartboard)</h2>
                <p style="color:var(--muted);font-size:0.92rem;margin-top:0;">
                  Sign in with Google (<strong>${esc(TEACHER_EMAIL)}</strong>) to open a live room, control student steps from your smartphone, deal team cards, and run the 10-round class game.
                </p>
                <button class="btn purple lg" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleTeacherGoogleAuth()">
                  🔐 Sign In with Google (Teacher)
                </button>
              </div>`
            : `<div class="grid-2">
                <div>
                  <h2 style="margin:0 0 6px;">${t === 'FIRST_TIME' ? '✨ Create Your AIS215 Account' : '🎓 Sign In to AIS215'}</h2>
                  <p style="color:var(--muted);font-size:0.88rem;margin-top:0;">
                    ${
                      t === 'FIRST_TIME'
                        ? 'Choose a personal 4-digit PIN once. Use it every class to save your points and study progress.'
                        : 'Enter your Trainee ID and 4-digit PIN (first time today? Add your Full Name too).'
                    }
                  </p>

                  <label class="field-label">Full Name ${t === 'STUDENT' ? '(First day only)' : ''}</label>
                  <input id="inpFullName" class="input" type="text" placeholder="e.g., Faisal Al-Harbi" style="margin-bottom:10px;">

                  <div class="grid-2" style="gap:10px;">
                    <div>
                      <label class="field-label">SLA Trainee ID</label>
                      <input id="inpTraineeId" class="input" type="text" placeholder="e.g., 445102">
                    </div>
                    <div>
                      <label class="field-label">4-Digit PIN</label>
                      <input id="inpPin" class="input" type="password" inputmode="numeric" maxlength="12" placeholder="••••">
                    </div>
                  </div>

                  <label class="field-label" style="margin-top:10px;">4-Letter Room Code (From Smartboard — optional for self-study)</label>
                  <input id="inpJoinRoom" class="input" type="text" maxlength="8" value="${esc(state.activeRoomCode)}" placeholder="e.g., JED7" style="text-transform:uppercase;font-weight:800;letter-spacing:0.1em;">

                  <button class="btn ${t === 'FIRST_TIME' ? 'ok' : 'cyan'} lg" style="width:100%;margin-top:14px;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleStudentAuth(${t === 'FIRST_TIME'})">
                    ${state.authBusy ? 'Opening AIS215...' : t === 'FIRST_TIME' ? '🚀 Create Account & Start →' : '🚀 Open AIS215 →'}
                  </button>
                </div>

                <div class="mini-card" style="display:flex;flex-direction:column;justify-content:space-between;">
                  <div>
                    <div class="kicker">INSIDE AIS215</div>
                    <ul style="padding-left:18px;font-size:0.9rem;line-height:1.65;margin-top:8px;">
                      <li><strong>📱 Simple 5-Step Phone Lessons:</strong> Warm-Up, 100-Truck Test, Team Card, Paper Exit Check, and 10-Round Game.</li>
                      <li><strong>🌐 Instant Arabic Support:</strong> Tap any underlined word or Arabic summary button anytime.</li>
                      <li><strong>📚 Day-1 Exam Study Hub:</strong> Study Guide PDF + 150 practice questions open from Day 1.</li>
                      <li><strong>🏗️ 20-Mark Team Project:</strong> Build your 4-step smart workflow together with zero coding.</li>
                    </ul>
                  </div>
                  <button class="btn ghost" style="width:100%;margin-top:10px;" onclick="window.AIS.handleQuickDemoMode()">
                    🧪 Quick 1-Tap Guest Preview
                  </button>
                </div>
              </div>`
        }
      </div>
    </div>
  `;
}

function render() {
  const root = document.getElementById('appMount');
  const topNav = document.getElementById('topNavMount');
  const corridorMount = document.getElementById('corridorMount');
  const sessionStripMount = document.getElementById('sessionStripMount');
  const activeCoursePill = document.getElementById('activeCoursePill');
  const courseSwitcherMount = document.getElementById('courseSwitcherMount');
  if (!root) return;

  const curCourseMeta = SLA_COURSES.find((c) => c.code === state.activeCourse) || SLA_COURSES[0];
  document.title = curCourseMeta.code;
  if (activeCoursePill) activeCoursePill.textContent = curCourseMeta.code;
  if (courseSwitcherMount) courseSwitcherMount.innerHTML = renderCourseSwitcherChipsHtml();

  // If user tapped one of the 4 placeholder courses (ENG101, ENG201, SSK103, OHS113)
  if (!curCourseMeta.active) {
    if (corridorMount) corridorMount.style.display = 'none';
    if (sessionStripMount) sessionStripMount.style.display = 'none';
    if (topNav) {
      topNav.innerHTML = `
        <div class="top-actions">
          <button class="icon-btn" onclick="window.AIS.adjustScale(-0.07)">A-</button>
          <button class="icon-btn" onclick="window.AIS.adjustScale(0.07)">A+</button>
          <button class="icon-btn" style="background:var(--cyan);border-color:var(--cyan);" onclick="window.AIS.selectCourse('AIS215')">← Back to AIS215</button>
        </div>
      `;
    }
    root.innerHTML = renderCoursePlaceholderHtml(curCourseMeta);
    return;
  }

  if (!state.authReady) {
    root.innerHTML = '<div style="text-align:center;padding:60px;font-weight:800;color:var(--muted);">Loading AIS215...</div>';
    return;
  }

  const ses = CURRICULUM.sessions[state.sessionIdx] || CURRICULUM.sessions[0];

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
    root.innerHTML = renderAuthGateHtml();
    return;
  }

  // Top bar tabs & user badge
  const shortName = (state.userProfile?.displayName || state.user.displayName || 'Trainee').split(' ')[0];
  const myDisplay = state.isTeacher
    ? '👨‍🏫 Teacher'
    : `👤 ${shortName} (${state.userProfile?.xp || 0} XP)`;

  if (topNav) {
    topNav.innerHTML = `
      <div class="nav-tabs">
        <button class="nav-tab ${state.mainTab === 'SHIFT' ? 'active' : ''}" onclick="window.AIS.switchMainTab('SHIFT')">🏫 Lessons</button>
        <button class="nav-tab ${state.mainTab === 'STUDY' ? 'active' : ''}" onclick="window.AIS.switchMainTab('STUDY')">📚 Study</button>
        <button class="nav-tab ${state.mainTab === 'PROJECT' ? 'active' : ''}" onclick="window.AIS.switchMainTab('PROJECT')">🏗️ Project</button>
        <button class="nav-tab ${state.mainTab === 'ARCADE' ? 'active' : ''}" onclick="window.AIS.switchMainTab('ARCADE')">🎮 Games</button>
      </div>
      <div class="top-actions">
        ${
          state.isTeacher
            ? `<button class="icon-btn" style="${state.teacherViewMode === 'MOBILE' ? 'background:var(--cyan);border-color:var(--cyan);' : ''}" onclick="window.AIS.setTeacherViewMode('MOBILE')">📱 Remote</button>
               <button class="icon-btn" style="${state.teacherViewMode === 'PROJECTOR' ? 'background:var(--ok);border-color:var(--ok);' : ''}" onclick="window.AIS.setTeacherViewMode('PROJECTOR')">🖥️ Board</button>
               <button class="icon-btn" style="${state.teacherViewMode === 'FULL' ? 'background:rgba(255,255,255,0.28);' : ''}" onclick="window.AIS.setTeacherViewMode('FULL')">💻 Full</button>`
            : ''
        }
        <span class="badge badge-info" style="background:rgba(56,189,248,0.18);color:#E0F2FE;border-color:rgba(56,189,248,0.35);">${esc(myDisplay)}</span>
        <button class="icon-btn" onclick="window.AIS.openGlossaryModal()" title="55 Key Words & Arabic">🌐 عربي</button>
        <button class="icon-btn" onclick="window.AIS.toggleSoundBtn()" title="Sound">${isSoundEnabled() ? '🔊' : '🔇'}</button>
        <button class="icon-btn" onclick="window.AIS.adjustScale(-0.07)" title="Smaller text">A-</button>
        <button class="icon-btn" onclick="window.AIS.adjustScale(0.07)" title="Larger text">A+</button>
        <button class="icon-btn" onclick="window.AIS.handleSignOut()">Exit</button>
      </div>
    `;
  }

  if (corridorMount) {
    corridorMount.style.display = 'block';
    corridorMount.innerHTML = renderCorridorBannerHtml(state.corridorDoc, ses, state);
  }

  // Hide the 22-pill horizontal lesson strip for students inside a Live Room so their phone screen stays calm & uncluttered!
  const studentInLiveRoom = !state.isTeacher && !!state.roomDoc;
  if (sessionStripMount) {
    if (
      state.mainTab === 'SHIFT' &&
      !studentInLiveRoom &&
      !(state.isTeacher && (state.teacherViewMode === 'MOBILE' || state.teacherViewMode === 'PROJECTOR'))
    ) {
      sessionStripMount.style.display = 'flex';
      const doneArr = state.userProfile?.completedSessions || [];
      const maxSesIdx = getMaxUnlockedSessionIdx();
      const lockedToRoom = isStudentLockedToLiveRoomSession();
      sessionStripMount.innerHTML = CURRICULUM.sessions
        .map((s, idx) => {
          const isDone = Array.isArray(doneArr) && doneArr.includes(s.code);
          const isLocked = !state.isTeacher && (idx > maxSesIdx || (lockedToRoom && idx !== state.sessionIdx));
          const prefix = isLocked ? '🔒 ' : isDone ? '✓ ' : '';
          return `<button class="ses-pill ${idx === state.sessionIdx ? 'active' : ''} ${isDone ? 'done' : ''}" style="${isLocked ? 'opacity:0.48;cursor:not-allowed;' : ''}" ${isLocked ? 'disabled title="Opens when your teacher reaches this lesson"' : ''} onclick="window.AIS.selectSession(${idx})">${prefix}${esc(s.code)} &bull; ${esc(s.weekShort)}</button>`;
        })
        .join('');
    } else {
      sessionStripMount.style.display = 'none';
    }
  }

  if (state.mainTab === 'SHIFT' && state.isTeacher && state.teacherViewMode === 'MOBILE') {
    root.innerHTML = renderMobileRemoteHtml(state, ses);
    return;
  }

  if (state.mainTab === 'SHIFT' && state.isTeacher && state.teacherViewMode === 'PROJECTOR') {
    root.innerHTML = renderProjectorViewHtml(state, ses);
    return;
  }

  if (state.mainTab === 'STUDY') {
    root.innerHTML = renderStudyHubHtml(state);
    return;
  }

  if (state.mainTab === 'PROJECT') {
    root.innerHTML = renderProjectStudioHtml(state);
    return;
  }

  if (state.mainTab === 'ARCADE') {
    root.innerHTML = renderArcadeHtml(state);
    return;
  }

  // MAIN LESSON WORKSPACE VIEW
  const isRamadan = state.roomDoc ? !!state.roomDoc.ramadanMode : !!ses.isRamadanDefault;
  const maxPhaseAllowed = getMaxUnlockedPhaseNum();
  if (!state.isTeacher && (PHASE_ORDER[state.activePhase] || 1) > maxPhaseAllowed) {
    state.activePhase = state.roomDoc?.phase || 'BRIEFING';
  }

  const phaseNavHtml = SHIFT_PHASES.map((ph) => {
    let done = false;
    if (ph.id === 'SIMULATOR' && state.simResults[ses.code]?.slaPct >= 88) done = true;
    if (ph.id === 'JIGSAW' && state.myPod?.solved) done = true;
    if (ph.id === 'DELIVERABLE' && state.ticketSubmitted[ses.code]) done = true;
    const isLocked = !state.isTeacher && ph.num > maxPhaseAllowed;
    return `<button class="phase-step ${state.activePhase === ph.id ? 'active' : ''} ${done ? 'completed' : ''}" style="${isLocked ? 'opacity:0.45;cursor:not-allowed;' : ''}" ${isLocked ? 'disabled title="Opens when your teacher unlocks this step"' : ''} onclick="window.AIS.goPhase('${ph.id}')">${isLocked ? '🔒 ' : done ? '✓ ' : ''}${esc(ph.label)}</button>`;
  }).join('');

  let phaseContent = '';
  if (state.activePhase === 'BRIEFING') phaseContent = renderPhase1BriefingHtml(state, ses);
  else if (state.activePhase === 'SIMULATOR') phaseContent = renderPhase2SimulatorHtml(state, ses);
  else if (state.activePhase === 'JIGSAW') phaseContent = renderPhase3JigsawHtml(state, ses);
  else if (state.activePhase === 'DELIVERABLE') phaseContent = renderPhase4DeliverableHtml(state, ses);
  else phaseContent = renderPhase5ArenaHtml(state, ses);

  // Calm compact single-card header for students inside a Live Room so Task #1 starts right near the top of their phone!
  if (studentInLiveRoom) {
    root.innerHTML = `
      <div class="student-live-header">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-ok">● Room ${esc(state.roomDoc.roomCode)}</span>
            <span style="font-size:0.82rem;color:#BAE6FD;font-weight:700;">📍 ${esc(ses.corridorHub)}</span>
          </div>
          <button class="icon-btn" style="padding:3px 8px;font-size:0.74rem;" onclick="window.AIS.leaveLiveRoom()">Leave Room</button>
        </div>
        <h1 style="margin:6px 0 2px;font-size:1.22rem;line-height:1.28;">${esc(ses.code)}: ${esc(ses.title)}</h1>
        <div class="phase-bar">${phaseNavHtml}</div>
      </div>
      ${phaseContent}
    `;
    return;
  }

  const studentRoomJoinBar = !state.isTeacher
    ? `
      <div class="card" style="padding:11px 14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div style="font-size:0.9rem;">
          <strong>📡 In Class Right Now?</strong> Enter your teacher's 4-letter Room Code:
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          <input id="studentRoomCodeInput" class="input" style="width:110px;padding:7px 10px;text-transform:uppercase;font-weight:800;text-align:center;" maxlength="6" placeholder="CODE" value="${esc(state.activeRoomCode)}">
          <button class="btn cyan" onclick="window.AIS.joinLiveRoomByCode()">Join →</button>
        </div>
      </div>
    `
    : '';

  root.innerHTML = `
    ${renderTeacherCommandPanelHtml(state, ses)}
    ${studentRoomJoinBar}

    <div class="card hero" style="padding:16px 18px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
        <div>
          <div class="kicker">${esc(ses.weekLabel)} &bull; ${esc(ses.unitRef)} &bull; ${isRamadan ? '🌙 60m Ramadan' : '⏱️ 90m Lesson'}</div>
          <h1 style="margin:5px 0;font-size:1.38rem;">${esc(ses.code)}: ${esc(ses.title)}</h1>
        </div>
        <span class="badge badge-info" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.28);padding:5px 10px;">
          📍 ${esc(ses.corridorHub)}
        </span>
      </div>
      <div class="phase-bar">${phaseNavHtml}</div>
    </div>

    ${phaseContent}
  `;
}

document.documentElement.style.setProperty('--scale', state.scale);
render();
