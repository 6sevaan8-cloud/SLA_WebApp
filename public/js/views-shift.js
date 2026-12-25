import { getCurriculum } from './course-loader.js?v=45';
import { splitPillarRuleAndExample } from './mixer-engine.js?v=45';

export function getStageSlideRange(ses, phaseId) {
  if (ses?.slideRanges && ses.slideRanges[phaseId]) {
    return ses.slideRanges[phaseId];
  }
  const total = Math.max(15, Number(ses?.slideCount || 24));
  const v1 = Number(ses?.videos?.[0]?.slide || 7);
  const v2 = Number(ses?.videos?.[1]?.slide || Math.max(v1 + 3, 10));
  const p1End = Math.max(v1 + 1, v2 - 1);
  const p2End = Math.min(total - 8, p1End + 3);
  const p3End = Math.min(total - 5, p2End + 5);
  const p4End = Math.min(total - 2, p3End + 4);
  if (phaseId === 'BRIEFING') return `Slides 1–${p1End}`;
  if (phaseId === 'SIMULATOR') return `Slides ${p1End + 1}–${Math.max(p1End + 1, p2End)}`;
  if (phaseId === 'JIGSAW') return `Slides ${Math.max(p1End + 2, p2End + 1)}–${Math.max(p2End + 1, p3End)}`;
  if (phaseId === 'DELIVERABLE') return `Slides ${Math.max(p2End + 2, p3End + 1)}–${Math.max(p3End + 1, p4End)}`;
  return `Slides ${Math.max(p3End + 2, p4End + 1)}–${total}`;
}
import { ARENA_MODES, TILE_SHAPES } from './arena-engine.js';

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Single-pass text glossary highlighter (rebuilt dynamically when active course changes)
let cachedGlossCode = null;
let cachedGlossRegex = null;
let cachedGlossLowerMap = {};

function ensureGlossMatcher() {
  const cur = getCurriculum();
  const code = cur?.courseCode || '';
  if (code === cachedGlossCode && cachedGlossRegex !== null) return;
  cachedGlossCode = code;
  const rawGloss = cur?.glossary;
  const keys = (Array.isArray(rawGloss) ? rawGloss.map((g) => g?.term) : Object.keys(rawGloss || {}))
    .filter((k) => k && String(k).trim().length >= 2)
    .sort((a, b) => b.length - a.length);
  if (!keys.length) {
    cachedGlossRegex = null;
    cachedGlossLowerMap = {};
    return;
  }
  cachedGlossRegex = new RegExp(
    '\\b(' + keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b',
    'gi'
  );
  cachedGlossLowerMap = Object.fromEntries(keys.map((k) => [k.toLowerCase(), k]));
}

export function decorateVocab(text) {
  const safe = esc(text);
  ensureGlossMatcher();
  if (!cachedGlossRegex) return safe;
  return safe.replace(cachedGlossRegex, (match) => {
    const canonical = cachedGlossLowerMap[match.toLowerCase()] || match;
    return `<span class="vocab-term" onclick="window.AIS.openTerm('${esc(canonical)}')">${match}</span>`;
  });
}

export const SHIFT_PHASES = [
  { id: 'BRIEFING', num: 1, label: '1. Warm-Up' },
  { id: 'SIMULATOR', num: 2, label: '2. 100-Truck Test' },
  { id: 'JIGSAW', num: 3, label: '3. Team Card' },
  { id: 'DELIVERABLE', num: 4, label: '4. Exit Check' },
  { id: 'ARENA', num: 5, label: '5. 10-Round Game' }
];

export function getShiftPhases() {
  const cur = getCurriculum();
  const simLabel = cur?.simTabLabel || ((cur?.courseCode || 'AIS215') === 'AIS215' ? '2. 100-Truck Test' : '2. Quick Check');
  return [
    { id: 'BRIEFING', num: 1, label: '1. Warm-Up' },
    { id: 'SIMULATOR', num: 2, label: simLabel },
    { id: 'JIGSAW', num: 3, label: '3. Team Card' },
    { id: 'DELIVERABLE', num: 4, label: '4. Exit Check' },
    { id: 'ARENA', num: 5, label: '5. 10-Round Game' }
  ];
}

/**
 * Render Persistent 22-Session Saudi Route Progress Banner
 * Collapses automatically to a calm 1-line bar for students on smartphones!
 */
export function renderCorridorBannerHtml(corridor, activeSession, state = null) {
  const courseCode = String(getCurriculum()?.courseCode || state?.activeCourse || 'AIS215').toUpperCase();
  if (courseCode !== 'AIS215') return '';
  const c = corridor || {
    era: activeSession?.era || 1,
    throughputPerHr: 420,
    coldChainIntegrity: 91.4,
    zatcaClearancePct: 93.0,
    sarSaved: 185000,
    botsDeployed: 4,
    overridesCaught: 12
  };
  const eraNames = {
    1: 'Part 1: Smart Tracking',
    2: 'Part 2: AI & Prompts',
    3: 'Part 3: Bots & Live Screens'
  };
  const eraNum = activeSession?.era || c.era || 1;
  const isStudentCompact = state && !state.isTeacher;
  const expanded = state?.localUi?.showRouteDetails;

  if (isStudentCompact && !expanded) {
    return `
      <div class="corridor-inner" style="justify-content:space-between;gap:8px;">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <span class="badge badge-info" style="background:#0284C7;color:#fff;border:none;">${esc(eraNames[eraNum] || eraNames[1])}</span>
          <span>🚛 <strong>Saudi Route:</strong> ${c.zatcaClearancePct || 93}% On-Time &bull; <strong>${Number(c.sarSaved || 0).toLocaleString()} SAR</strong> Saved</span>
        </div>
        <button class="icon-btn" style="padding:3px 8px;font-size:0.74rem;" onclick="window.AIS.toggleUiFlag('showRouteDetails')">Map ▾</button>
      </div>
    `;
  }

  return `
    <div class="corridor-inner">
      <div class="corridor-nodes">
        <span class="badge badge-info" style="background:#0284C7;color:#fff;border:none;">${esc(eraNames[eraNum] || eraNames[1])}</span>
        <span class="hub-node"><span class="hub-dot"></span>Jeddah Port</span>
        <span style="color:#64748B;">→</span>
        <span class="hub-node"><span class="hub-dot"></span>Riyadh Dry Port</span>
        <span style="color:#64748B;">→</span>
        <span class="hub-node"><span class="hub-dot"></span>Dammam</span>
        <span style="color:#64748B;">→</span>
        <span class="hub-node"><span class="hub-dot"></span>Yanbu &amp; NEOM</span>
      </div>
      <div class="corridor-kpis">
        <span class="kpi-chip">Speed: <strong>${c.throughputPerHr || 420}/hr</strong></span>
        <span class="kpi-chip">Cold Safe: <strong>${c.coldChainIntegrity || 91.4}%</strong></span>
        <span class="kpi-chip">ZATCA On-Time: <strong>${c.zatcaClearancePct || 93}%</strong></span>
        <span class="kpi-chip">AI Mistakes Stopped: <strong>${c.overridesCaught || 0}</strong></span>
        <span class="kpi-chip">Class Saved: <strong>${Number(c.sarSaved || 0).toLocaleString()} SAR</strong></span>
        ${
          isStudentCompact
            ? `<button class="icon-btn" style="padding:3px 8px;font-size:0.74rem;" onclick="window.AIS.toggleUiFlag('showRouteDetails')">Hide ▴</button>`
            : ''
        }
      </div>
    </div>
  `;
}

/**
 * Render Teacher Smartboard Live Operations Command Bar & Live Progress Table
 */
export function renderTeacherCommandPanelHtml(state, ses) {
  if (!state.isTeacher) return '';
  const room = state.roomDoc;
  const onlineList = state.onlineStudents || [];
  const allPresence = state.presenceList || [];
  const delivs = state.deliverablesList || [];

  const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://slaksa.web.app';
  const host = typeof window !== 'undefined' && window.location?.host ? window.location.host : 'slaksa.web.app';
  const isTempRoom = !!(room && (room.isTempRoom || !room.cohortId));
  const qrTargetUrl = isTempRoom ? `${origin}/?room=${encodeURIComponent(room.roomCode)}` : `${origin}/`;
  const showLoginQr = !!state.localUi?.showLoginQr;
  const unlockClock = room?.autoUnlockAt
    ? (() => {
        const ms = Date.parse(room.autoUnlockAt);
        if (!Number.isFinite(ms)) return '';
        const d = new Date(ms + 3 * 3600 * 1000);
        return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
      })()
    : '';
  const loginQrStripHtml = showLoginQr
    ? `<div style="margin-top:10px;padding:12px 14px;border-radius:10px;background:#FFFFFF;border:1.5px solid #BAE6FD;display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(qrTargetUrl)}" alt="QR code for ${esc(qrTargetUrl)}" width="112" height="112" style="border-radius:8px;border:1.5px solid var(--bdr);padding:3px;background:#fff;">
        <div style="flex:1;min-width:180px;">
          <div class="kicker" style="color:#0369A1;">${isTempRoom ? `TEMP CLASSROOM QR • CODE ${esc(room.roomCode)}` : 'DIRECT LOGIN QR'}</div>
          <div style="font-weight:900;font-size:1.08rem;color:#0F172A;margin-top:2px;">${isTempRoom ? `Scan to join Temp Room ${esc(room.roomCode)}` : `Scan to open ${esc(host)} and sign in`}</div>
          <div style="font-size:0.84rem;color:var(--muted);margin-top:3px;">${isTempRoom ? 'Works for any student without touching other cohorts.' : 'No room code needed — students sign straight in and sync automatically.'}</div>
        </div>
        <button class="btn ghost" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.toggleUiFlag('showLoginQr')">Hide</button>
      </div>`
    : '';

  if (!room) {
    const activeCohort = (state.cohortsList || []).find((c) => c.cohortId === state.activeCohortId) || null;
    return `
      <div class="card accent-cyan" style="padding:12px 16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="kicker">${activeCohort ? `COHORT: ${esc(activeCohort.cohortName)}` : 'LIVE PACING'} &bull; ${esc(ses.code)}</div>
            <strong style="font-size:1.02rem;">${activeCohort ? 'Students are in Free Study Mode' : 'Pick a cohort or open a Temp Classroom (auto-unlocks on timetable)'}</strong>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button class="btn ghost" style="padding:7px 11px;font-size:0.82rem;" onclick="window.AIS.resetLessonActivities('${esc(ses.code)}')" title="Reset your Step 1–4 practice for this lesson">↺ Reset Lesson</button>
            <button class="btn ghost" style="padding:7px 11px;font-size:0.82rem;" onclick="window.AIS.switchMainTab('EXTRA_TIME')">☕ Extra Time</button>
            <button class="btn ${showLoginQr ? 'cyan' : 'ghost'}" style="padding:7px 11px;font-size:0.82rem;" onclick="window.AIS.toggleUiFlag('showLoginQr')">📱 Login QR</button>
            ${activeCohort ? `<button class="btn ok" onclick="window.AIS.createLiveRoom(false)">▶ Lock ${esc(activeCohort.cohortName)}</button>` : ''}
            <button class="btn cyan" onclick="window.AIS.createLiveRoom(true)">🌐 Temp Class</button>
          </div>
        </div>
        ${loginQrStripHtml}
      </div>
    `;
  }

  const phases = getShiftPhases();
  const step2Short = (phases[1]?.label || '2. Quick Check').replace(/^\d+\.\s*/, '');
  const simDoneCnt = onlineList.filter((p) => p.stage1Done).length;
  const jigDoneCnt = onlineList.filter((p) => p.stage2Done).length;
  const delivDoneCnt = onlineList.filter((p) => p.stage3Done).length;
  const liveLabel = room.cohortName || state.activeCourse || 'Class';

  return `
    <div class="card accent-cyan" style="padding:12px 16px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-ok">● LIVE &bull; ${isTempRoom ? `TEMP: ${esc(room.roomCode)}` : esc(liveLabel)}</span>
            <span class="badge badge-info">${onlineList.length} Online</span>
            ${unlockClock ? `<span class="badge badge-warn">🔓 ${esc(unlockClock)}</span>` : ''}
            <span style="font-size:0.82rem;color:var(--muted);font-weight:700;">
              ${esc(ses.code)} &bull; ${esc(step2Short)}: ${simDoneCnt}/${onlineList.length} &bull; Team: ${jigDoneCnt}/${onlineList.length} &bull; Exit: ${delivDoneCnt}/${onlineList.length}
            </span>
          </div>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <button class="btn ${room.strictLock !== false ? 'ok' : 'ghost'}" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.toggleRoomStrictLock()">
            ${room.strictLock !== false ? '🔒 Lock' : '🔓 Free'}
          </button>
          <button class="btn warn" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.resetLiveClassActivities()" title="Fresh live slate without clearing private Study records">
            ↺ Reset
          </button>
          <button class="btn ghost" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.switchMainTab('PAPER')">
            📝 Paper
          </button>
          <button class="btn ghost" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.switchMainTab('EXTRA_TIME')">
            ☕ Extra Time
          </button>
          <button class="btn ${room.ramadanMode ? 'warn' : 'ghost'}" style="padding:6px 10px;font-size:0.8rem;" title="Toggle 60 min (pairs + 8 rounds) vs 90 min (teams + 10 rounds)" onclick="window.AIS.toggleRoomRamadan()">
            ${room.ramadanMode ? '⏱️ 60 min' : '⏱️ 90 min'}
          </button>
          <button class="btn ghost" style="padding:6px 10px;font-size:0.8rem;" title="Extend auto-unlock by 15 minutes" onclick="window.AIS.extendLiveRoomAutoUnlock(15)">
            +15m
          </button>
          <button class="btn ${showLoginQr ? 'cyan' : 'ghost'}" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.toggleUiFlag('showLoginQr')">
            📱 Login QR
          </button>
          <button class="btn ghost" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.toggleRosterDrawer()">
            📋 Progress (${onlineList.length})
          </button>
          <button class="btn err" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.closeLiveRoom()">⏹ End Class</button>
        </div>
      </div>
      ${loginQrStripHtml}

      <div style="margin-top:10px;padding-top:9px;border-top:1px dashed var(--bdr);display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <strong style="font-size:0.8rem;color:var(--muted);margin-right:2px;">STEP:</strong>
        ${phases
          .map(
            (ph) => `
          <button class="btn ${room.phase === ph.id ? 'cyan' : 'ghost'}" style="padding:5px 10px;font-size:0.79rem;" onclick="window.AIS.setRoomPhase('${ph.id}')">
            ${esc(ph.label)} <span style="opacity:0.78;font-weight:600;">(${esc(getStageSlideRange(ses, ph.id))})</span>
          </button>
        `
          )
          .join('')}
        <span class="badge badge-info" style="margin-left:auto;">📊 ${esc(getStageSlideRange(ses, room.phase || 'BRIEFING'))}</span>
      </div>

      <div style="margin-top:7px;padding-top:7px;border-top:1px dashed var(--bdr);display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <strong style="font-size:0.8rem;color:var(--muted);margin-right:2px;">🎲 MIX:</strong>
        <button class="btn ok" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveMixer('SPEED_PAIRS')">🔀 Random Pairs</button>
        <button class="btn cyan" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveMixer('HALF_MATCH')">🧩 Half-Match</button>
        <button class="btn purple" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveMixer('BINGO')">🕵️ Find Someone Who</button>
        <button class="btn warn" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveMixer('WORD_BOMB')">🔥 Word Bomb</button>
        ${room.liveMixer?.active ? `<button class="btn err" style="padding:5px 10px;font-size:0.78rem;margin-left:auto;" onclick="window.AIS.stopLiveMixer()">⏹ Stop</button>` : ''}
      </div>

      <div style="margin-top:7px;padding-top:7px;border-top:1px dashed var(--bdr);display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <strong style="font-size:0.8rem;color:var(--muted);margin-right:2px;">🗣️ COLLAB:</strong>
        <button class="btn cyan" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveCollabPreset('CLOUD_MAIN')">☁️ Word Cloud</button>
        <button class="btn ok" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveCollabPreset('BOARD_1COL')">📌 Idea Wall</button>
        <button class="btn purple" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveCollabPreset('BOARD_2COL')">🗂️ 2-Col Board</button>
        <button class="btn warn" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveCollabPreset('MATRIX_2X2')">📍 2×2 Matrix</button>
        <button class="btn ghost" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.startLiveCollabPreset('VOTE_ABCD')">📊 Quick Vote</button>
        ${room.liveCollab?.active ? `<button class="btn err" style="padding:5px 10px;font-size:0.78rem;margin-left:auto;" onclick="window.AIS.stopLiveCollab()">⏹ Stop Collab</button>` : ''}
      </div>

      ${
        state.showRosterDrawer
          ? `<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--bdr);">
              <div class="kicker" style="margin-bottom:4px;">LIVE PROGRESS (${onlineList.length} ONLINE)</div>
              ${
                allPresence.length === 0
                  ? '<p style="margin:0;color:var(--muted);font-size:0.86rem;">Waiting for students to sign in at <strong>slaksa.web.app</strong>...</p>'
                  : `<table class="ops-table">
                      <thead><tr><th>Student</th><th>Status</th><th>Team</th><th>${esc(step2Short)}</th><th>Team Card</th><th>Exit Check</th></tr></thead>
                      <tbody>
                        ${allPresence
                          .map((p) => {
                            const isOn = onlineList.some((o) => o.uid === p.uid);
                            return `<tr>
                              <td><strong>${esc(p.displayName)}</strong> <span style="color:var(--muted);font-size:0.78rem;">(${esc(p.traineeId || '')})</span></td>
                              <td><span class="badge ${isOn ? 'badge-ok' : 'badge-warn'}">${isOn ? '● Live' : '○ Idle'}</span></td>
                              <td>${esc(p.podId || '—')}</td>
                              <td>${p.stage1Done ? `<span class="badge badge-ok">✓ ${p.stage1Score || 98}%</span>` : '<span class="badge badge-info">Working</span>'}</td>
                              <td>${p.stage2Done ? '<span class="badge badge-ok">✓ Done</span>' : '<span class="badge badge-info">Waiting</span>'}</td>
                              <td>${p.stage3Done ? '<span class="badge badge-ok">✓ Done</span>' : '<span class="badge badge-info">Waiting</span>'}</td>
                            </tr>`;
                          })
                          .join('')}
                      </tbody>
                    </table>`
              }
              ${
                delivs.length > 0
                  ? `<div style="margin-top:12px;">
                      <div class="kicker" style="margin-bottom:6px;">SUBMITTED EXIT CHECKS (${delivs.length})</div>
                      <div class="grid-2">
                        ${delivs
                          .slice(0, 8)
                          .map(
                            (d) => `
                          <div class="mini-card" style="background:#fff;">
                            <div style="display:flex;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                              <strong>👤 ${esc(d.displayName)}</strong>
                              <span class="badge badge-ok">✓ 3 Paper Checks</span>
                            </div>
                            <div style="font-size:0.82rem;color:var(--cyan);font-weight:700;margin-top:4px;">${esc(d.selectedOption || '')}</div>
                            ${d.ticketText ? `<p style="margin:4px 0 0;font-size:0.86rem;">"${esc(d.ticketText)}"</p>` : ''}
                          </div>
                        `
                          )
                          .join('')}
                      </div>
                    </div>`
                  : ''
              }
            </div>`
          : ''
      }
    </div>
  `;
}

function renderGlobalEyesUpCardHtml(ses, stepLabel) {
  return `
    <div class="card" style="background:linear-gradient(135deg,#0F172A,#0C4A6E);color:#fff;text-align:center;padding:34px 20px;border:3px solid #38BDF8;">
      <div style="font-size:2.4rem;margin-bottom:6px;">👀</div>
      <div class="kicker" style="color:#7DD3FC;">${esc(ses.code)} &bull; ${esc(stepLabel)}</div>
      <h2 style="margin:6px 0 8px;font-size:1.55rem;color:#fff;">Eyes Up on the Smartboard</h2>
      <p style="margin:0 auto 14px;max-width:460px;font-size:0.96rem;color:#E0F2FE;line-height:1.5;">
        <strong>${esc(ses.title)}</strong><br>
        Listen and watch the big screen. Your phone will unlock automatically for the next activity!
      </p>
      <button type="button" class="btn ghost" style="color:#fff;border-color:rgba(255,255,255,0.4);" onclick="window.AIS.openGlossaryModal()">🌐 Key Words (عربي)</button>
    </div>
  `;
}

function isRoomAutoUnlockedLocal(roomDoc) {
  if (!roomDoc?.autoUnlockAt) return false;
  const t = Date.parse(roomDoc.autoUnlockAt);
  return Number.isFinite(t) && Date.now() >= t;
}

/**
 * STEP 1: Calm Smartphone Warm-Up First + Collapsible Extra Study Notes/Audio/Video
 * (Since the teacher's Smartboard PowerPoint / Google Slides already displays Audio, Videos & Slides!)
 */
export function renderPhase1BriefingHtml(state, ses) {
  const sc = ses.code;
  const ar = ses.arabicGuide;
  const showAr = !!state.localUi['ar_' + sc];
  const showNotes = state.isTeacher || !!state.localUi['notes_' + sc];
  const lab = ses.stage1.lab;

  if (!state.isTeacher && state.roomDoc?.eyesUpLocked && !state.roomDoc?.liveMixer?.active && !state.roomDoc?.liveCollab?.active) {
    return renderGlobalEyesUpCardHtml(ses, 'STEP 1 • SMARTBOARD TEACHING');
  }

  const canSeeSlidesOnPhone =
    !!ses.googleSlidesId &&
    (state.isTeacher || !!state.roomDoc?.showSlidesOnStudentPhones || !state.roomDoc || isRoomAutoUnlockedLocal(state.roomDoc));
  const studentSlidesDrawerHtml = canSeeSlidesOnPhone
    ? `<details class="card" style="padding:12px 14px;border-left:4px solid #0D9488;">
         <summary style="cursor:pointer;font-weight:800;color:#0F172A;display:flex;justify-content:space-between;align-items:center;">
           <span>📽️ Review Lesson Slides (${esc(ses.code)} &mdash; Google Slides)</span>
           <a href="https://docs.google.com/presentation/d/${esc(ses.googleSlidesId)}/preview" target="_blank" rel="noopener" style="font-size:0.78rem;color:#0369A1;text-decoration:none;" onclick="event.stopPropagation()">Full Screen ↗</a>
         </summary>
         <div style="margin-top:10px;">
           <iframe src="https://docs.google.com/presentation/d/${esc(ses.googleSlidesId)}/embed?start=false&amp;loop=false&amp;delayms=3000" title="${esc(ses.code)} Lesson Slides" style="width:100%;aspect-ratio:16/9;min-height:240px;border:0;border-radius:10px;background:#0F172A;" allowfullscreen="true" mozallowfullscreen="true" webkitallowfullscreen="true" loading="lazy"></iframe>
         </div>
       </details>`
    : '';

  const videosHtml =
    ses.videos && ses.videos.length
      ? `
      <div class="card">
        <div class="kicker">🎬 LESSON VIDEOS (&le; 3:00 EACH)</div>
        <div class="grid-2" style="margin-top:8px;">
          ${ses.videos
            .map((v, vi) => {
              const openVid = !!state.localUi[`vid_${sc}_${vi}`];
              return `
              <div class="mini-card" style="background:#fff;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="badge badge-info">Video #${vi + 1} &bull; Slide ${v.slide} (${esc(v.duration)})</span>
                  <div style="display:flex;gap:6px;">
                    ${
                      v.youtubeId
                        ? `<button class="btn cyan" style="padding:4px 10px;font-size:0.78rem;" onclick="window.AIS.toggleUiFlag('vid_${sc}_${vi}')">${openVid ? 'Hide' : '▶ Watch'}</button>
                           <a class="btn ghost" style="padding:4px 10px;font-size:0.78rem;text-decoration:none;" href="https://www.youtube.com/watch?v=${esc(v.youtubeId)}" target="_blank" rel="noopener">↗ YouTube</a>`
                        : ''
                    }
                  </div>
                </div>
                <div style="font-weight:800;margin-top:6px;">${esc(v.title)}</div>
                ${
                  openVid && v.youtubeId
                    ? `<div style="margin-top:8px;position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:10px;background:#000;">
                        <iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtubeId)}?rel=0" title="${esc(v.title)}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                      </div>`
                    : ''
                }
              </div>
            `;
            })
            .join('')}
        </div>
      </div>
    `
      : '';

  // Render Step 1 Quick Warm-Up Lab (mobile-first cards for every type!)
  let labHtml = '';
  if (lab?.type === 'tone') {
    const items = lab.items || [];
    let right = 0;
    const cardsHtml = items
      .map((it, ii) => {
        const k = `tone_${sc}_${ii}`;
        const ch = state.labState[k];
        if (ch === it.best) right += 1;
        return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:0.95rem;margin-bottom:8px;">${ii + 1}. ${esc(it.situation)}</div>
          ${(it.options || [])
            .map((opt, oi) => {
              let cls = 'opt-btn';
              if (ch !== undefined) {
                if (oi === it.best) cls += ' correct';
                else if (oi === ch) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" ${ch !== undefined ? 'disabled' : ''} onclick="window.AIS.tapLabChoice('${k}', ${oi})"><strong>${String.fromCharCode(65 + oi)})</strong> ${esc(opt)}</button>`;
            })
            .join('')}
          ${
            ch !== undefined
              ? `<div style="margin-top:6px;font-size:0.84rem;color:${ch === it.best ? '#065F46' : '#991B1B'};font-weight:700;">
                  ${ch === it.best ? '✅ Nice!' : '💡 Better move:'} ${esc(it.reaction || '')}
                </div>`
              : ''
          }
        </div>`;
      })
      .join('');
    labHtml = `
      <div class="card accent-purple">
        <div class="kicker" style="color:var(--purple);">STEP 1 &bull; PEOPLE CHOICE (${right}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🎭 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.92rem;">${esc(lab.prompt || 'Pick the calm, smart reply:')}</p>
        ${cardsHtml}
      </div>
    `;
  } else if (lab?.type === 'builder') {
    const items = lab.items || [];
    let solved = 0;
    const rowsHtml = items.map((it, ii) => {
      const k = `${sc}_${ii}`;
      const words = it.words || [];
      // Deterministic scramble
      const scrambledIdx = words.map((_, wi) => wi).sort((a, b) => ((a * 7 + ii * 3 + 5) % 13) - ((b * 7 + ii * 3 + 5) % 13));
      const pickedIdx = state.builderState?.[k] || [];
      const built = pickedIdx.map((wi) => words[wi]).join(' ');
      const complete = pickedIdx.length === words.length;
      const isRight = complete && built.trim().toLowerCase() === String(it.answer || words.join(' ')).trim().toLowerCase();
      if (isRight) solved += 1;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:${isRight ? '#ECFDF5' : complete ? '#FEF2F2' : '#fff'};border-color:${isRight ? '#6EE7B7' : complete ? '#FCA5A5' : 'var(--bdr)'};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
            <span class="badge ${isRight ? 'badge-ok' : 'badge-info'}">#${ii + 1} ${isRight ? '✓ Correct!' : complete ? 'Try again' : esc(it.prompt || 'Tap in order')}</span>
            <button type="button" class="btn ghost" style="padding:3px 9px;font-size:0.76rem;" onclick="window.AIS.resetBuilderItem('${sc}', ${ii})">↺</button>
          </div>
          <div style="min-height:34px;padding:6px 10px;border:1.5px dashed var(--bdr);border-radius:8px;background:#F8FAFC;font-weight:700;font-size:0.94rem;margin-bottom:8px;">
            ${built || '<span style="color:var(--muted);font-weight:500;">Tap the word tiles below...</span>'}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${scrambledIdx.map((wi) => {
              const used = pickedIdx.includes(wi);
              return `<button type="button" class="btn ${used ? 'ghost' : 'cyan'}" style="padding:5px 10px;font-size:0.86rem;${used ? 'opacity:0.35;' : ''}" ${used ? 'disabled' : ''} onclick="window.AIS.tapBuilderWord('${sc}', ${ii}, ${wi})">${esc(words[wi])}</button>`;
            }).join('')}
          </div>
          ${complete && !isRight ? `<div style="margin-top:6px;font-size:0.82rem;color:#991B1B;font-weight:700;">Hint: Starts with "${esc(words[0])}"</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 ACTIVE LAB &bull; BUILD THE SENTENCE (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🧱 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.92rem;">${esc(lab.prompt || 'Tap the words in order:')}</p>
        ${rowsHtml}
      </div>
    `;
  } else if (lab?.type === 'order' || lab?.type === 'cause_chain') {
    const n = lab.steps.length;
    const perm = Array.from({ length: n }, (_, i) => (i * 2 + 1) % n);
    if (new Set(perm).size !== n) {
      perm.length = 0;
      for (let i = n - 1; i >= 0; i--) perm.push(i);
    }
    const picked = state.labState['ord_' + sc] || [];
    const done = picked.length === n;
    const perfect = done && picked.every((v, idx) => v === idx);
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 QUICK WARM-UP &bull; PUT IN ORDER</div>
        <h3 style="margin:4px 0 6px;">🧩 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.92rem;">Tap the steps in the right order (1 to ${n}):</p>
        ${perm
          .map((origIdx) => {
            const pos = picked.indexOf(origIdx);
            const clean = lab.steps[origIdx].replace(/^\d+\.\s*/, '');
            let cls = 'opt-btn';
            let tag = '<span class="badge badge-info">Tap</span>';
            if (pos >= 0) {
              if (done) {
                cls += pos === origIdx ? ' correct' : ' wrong';
                tag =
                  pos === origIdx
                    ? `<span class="badge badge-ok">✓ #${pos + 1}</span>`
                    : `<span class="badge badge-err">#${pos + 1} (Right: #${origIdx + 1})</span>`;
              } else {
                cls += ' selected';
                tag = `<span class="badge badge-info">#${pos + 1}</span>`;
              }
            }
            return `<button class="${cls}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;" onclick="window.AIS.tapLabOrder('${sc}', ${origIdx})"><span>${decorateVocab(clean)}</span>${tag}</button>`;
          })
          .join('')}
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px;">
          <span class="badge ${perfect ? 'badge-ok' : 'badge-info'}">${done ? (perfect ? '🎉 All Steps in Order!' : 'Check red steps & try again') : `${picked.length} of ${n} tapped`}</span>
          <button class="btn ghost" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.resetLab('${sc}')">↺ Start Over</button>
        </div>
      </div>
    `;
  } else if (lab?.type === 'sorter') {
    let right = 0;
    const rows = (lab.items || [])
      .map((it, idx) => {
        const k = `sort_${sc}_${idx}`;
        const ch = state.labState[k];
        if (ch === it.bin) right++;
        return `
        <div class="mini-card" style="margin-bottom:8px;background:#fff;">
          <div style="font-weight:700;margin-bottom:8px;">${idx + 1}. ${decorateVocab(it.text)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${lab.bins
              .map((b, bi) => {
                let bCls = 'btn ghost';
                if (ch === bi) bCls = bi === it.bin ? 'btn ok' : 'btn err';
                else if (ch !== undefined && bi === it.bin) bCls = 'btn ok';
                return `<button class="${bCls}" style="padding:8px 12px;font-size:0.84rem;flex:1;min-width:120px;" onclick="window.AIS.tapLabChoice('${k}', ${bi})">${esc(b)}</button>`;
              })
              .join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.86rem;color:${ch === it.bin ? 'var(--ok)' : 'var(--err)'};font-weight:600;">${esc(it.why)}</div>` : ''}
        </div>
      `;
      })
      .join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 QUICK WARM-UP &bull; SORT EACH ITEM (${right}/${(lab.items || []).length})</div>
        <h3 style="margin:4px 0 6px;">🗂️ ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.92rem;">Tap the right group for each item:</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'mode_matrix') {
    const items = lab.items || [];
    const modes = lab.modes || ['Road', 'Rail', 'Sea', 'Air', 'Intermodal'];
    const tags = lab.tags || ['Reefer', 'Hazmat', 'Container', 'Express', 'Bulk'];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const mk = `mm_m_${sc}_${idx}`;
      const tk = `mm_t_${sc}_${idx}`;
      const pm = state.labState[mk];
      const pt = state.labState[tk];
      const ok = pm === it.modeIdx && pt === it.tagIdx;
      if (ok) solved++;
      const bothPicked = pm !== undefined && pt !== undefined;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:${bothPicked ? (ok ? '#ECFDF5' : '#FEF2F2') : '#fff'};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
            <strong>${idx + 1}. ${esc(it.cargo)}</strong>
            <span class="badge badge-info">${esc(it.route)}</span>
          </div>
          <div style="font-size:0.84rem;color:var(--muted);margin-bottom:8px;">Constraint: <strong>${esc(it.constraint)}</strong></div>
          <div style="font-size:0.76rem;font-weight:800;color:var(--cyan);margin-bottom:4px;">1) PICK TRANSPORT MODE:</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
            ${modes.map((m, mi) => {
              let cls = 'btn ghost';
              if (pm === mi) cls = mi === it.modeIdx ? 'btn ok' : 'btn err';
              else if (bothPicked && mi === it.modeIdx) cls = 'btn ok';
              return `<button type="button" class="${cls}" style="padding:5px 10px;font-size:0.79rem;" onclick="window.AIS.tapLabChoice('${mk}', ${mi})">${esc(m)}</button>`;
            }).join('')}
          </div>
          <div style="font-size:0.76rem;font-weight:800;color:var(--purple);margin-bottom:4px;">2) PICK HANDLING / SPEC TAG:</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${tags.map((tg, ti) => {
              let cls = 'btn ghost';
              if (pt === ti) cls = ti === it.tagIdx ? 'btn ok' : 'btn err';
              else if (bothPicked && ti === it.tagIdx) cls = 'btn ok';
              return `<button type="button" class="${cls}" style="padding:5px 10px;font-size:0.79rem;" onclick="window.AIS.tapLabChoice('${tk}', ${ti})">${esc(tg)}</button>`;
            }).join('')}
          </div>
          ${bothPicked ? `<div style="margin-top:7px;font-size:0.83rem;font-weight:700;color:${ok ? '#065F46' : '#991B1B'};">${ok ? '✅ Perfect Match!' : '💡 Check:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 &bull; CARGO &amp; MODE MATCHER (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🚢 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Tap the right transport mode AND handling tag for each shipment:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'incoterm_split') {
    const items = lab.items || [];
    const nodes = lab.nodes || ['Factory', 'Origin Port', 'Main Transit', 'Dest Port', 'Buyer Gate'];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `inco_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.nodeIdx) solved++;
      const rowNodes = Array.isArray(it.nodes) && it.nodes.length ? it.nodes : nodes;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
            <strong>${idx + 1}. ${esc(it.code)}</strong>
            <span class="badge badge-info">${esc(it.payerLabel || 'Tap handoff point')}</span>
          </div>
          <div style="font-size:0.88rem;color:var(--ink);margin-bottom:6px;">${esc(it.prompt)}</div>
          <div class="fto-chain">
            ${rowNodes.map((nd, ni) => {
              let cls = 'fto-node';
              if (ch !== undefined) {
                if (ni === it.nodeIdx) cls += ' correct';
                else if (ni === ch) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" onclick="window.AIS.tapLabChoice('${k}', ${ni})">${ni + 1}. ${esc(nd)}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="font-size:0.83rem;font-weight:700;color:${ch === it.nodeIdx ? '#065F46' : '#991B1B'};">${ch === it.nodeIdx ? '✅ Exact Handoff!' : '💡 Rule:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 &bull; BUYER VS. SELLER HANDOFF CHAIN (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">⚖️ ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Tap the exact point on the freight chain where risk or cost transfers:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'freight_calc') {
    const items = lab.items || [];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `fcalc_${sc}_${idx}`;
      const hk = `fcalc_h_${sc}_${idx}`;
      const ch = state.labState[k];
      const showH = !!state.localUi[hk];
      if (ch === it.best) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
            <strong>${idx + 1}. ${esc(it.label)}</strong>
            ${it.formula ? `<button type="button" class="btn ghost" style="padding:3px 9px;font-size:0.75rem;" onclick="window.AIS.toggleUiFlag('${hk}')">${showH ? 'Hide Formula' : '💡 Formula Hint'}</button>` : ''}
          </div>
          <div style="font-size:0.89rem;color:var(--ink);margin-bottom:6px;">${esc(it.scenario)}</div>
          ${showH && it.formula ? `<div style="padding:6px 10px;margin-bottom:8px;border-radius:7px;background:#FFFBEB;border-left:3px solid #D97706;font-size:0.82rem;color:#78350F;font-weight:700;">Formula: ${esc(it.formula)}</div>` : ''}
          <div class="grid-3" style="gap:6px;">
            ${(it.options || []).map((opt, oi) => {
              let cls = 'btn ghost';
              if (ch !== undefined) {
                if (oi === it.best) cls = 'btn ok';
                else if (oi === ch) cls = 'btn err';
              }
              return `<button type="button" class="${cls}" style="padding:9px 8px;font-size:0.84rem;" onclick="window.AIS.tapLabChoice('${k}', ${oi})">${esc(opt)}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.best ? '#065F46' : '#991B1B'};">${ch === it.best ? '✅ Spot-On Math!' : '💡 Working:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 &bull; FREIGHT MATH &amp; QUOTE LAB (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🧮 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Use the numbers to pick the correct freight quote or metric:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'doc_stamp') {
    const items = lab.items || [];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `dst_${sc}_${idx}`;
      const ch = state.labState[k];
      const target = it.errorIdx;
      if (ch === target) solved++;
      const fields = it.fields || [];
      return `
        <div class="doc-stamp-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
            <strong style="color:#78350F;">📄 ${idx + 1}. ${esc(it.docType || 'Shipping Document')}</strong>
            <span class="badge badge-warn">${esc(it.ref || 'ZATCA Check')}</span>
          </div>
          <div style="font-size:0.82rem;color:var(--muted);margin-bottom:4px;">Tap the 1 defective field — OR stamp All Valid:</div>
          ${fields.map((fTxt, fi) => {
            let cls = 'doc-field-btn';
            if (ch !== undefined) {
              if (fi === target) cls += ' correct';
              else if (fi === ch) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" onclick="window.AIS.tapLabChoice('${k}', ${fi})"><span>${esc(fTxt)}</span><span>${ch !== undefined && fi === target ? '🚩 Issue' : ''}</span></button>`;
          }).join('')}
          <button type="button" class="btn ${ch === -1 ? (target === -1 ? 'ok' : 'err') : ch !== undefined && target === -1 ? 'ok' : 'ghost'}" style="width:100%;margin-top:8px;padding:7px 10px;font-size:0.82rem;" onclick="window.AIS.tapLabChoice('${k}', -1)">
            ✅ All Valid — Clear at ZATCA
          </button>
          ${ch !== undefined ? `<div style="margin-top:7px;font-size:0.83rem;font-weight:700;color:${ch === target ? '#065F46' : '#991B1B'};">${ch === target ? '✅ Sharp Inspection!' : '💡 Customs Check:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-warn">
        <div class="kicker" style="color:var(--warn);">STEP 1 &bull; PORT CUSTOMS DOCUMENT INSPECTOR (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">Stamp 📋 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Inspect each document field before approving release:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'bot_blueprint') {
    const items = lab.items || [];
    const options = lab.equipOptions || ['AGV', 'AMR', 'AS/RS', 'G2P', 'Drone', 'Reach Truck', 'Counterbalance', 'STS Crane', 'RTG Crane', 'Wrapper Bot'];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `bot_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.best) solved++;
      const rowOpts = Array.isArray(it.options) && it.options.length ? it.options : options;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;border-left:4px solid var(--purple);">
          <div style="font-weight:800;font-size:0.93rem;margin-bottom:6px;">${idx + 1}. ${esc(it.task)}</div>
          <div class="rlo-telemetry-bar" style="margin-top:0;">
            ${it.aisle ? `<div class="rlo-readout"><strong>Aisle:</strong> ${esc(it.aisle)}</div>` : ''}
            ${it.load ? `<div class="rlo-readout"><strong>Load:</strong> ${esc(it.load)}</div>` : ''}
            ${it.speed ? `<div class="rlo-readout"><strong>Speed/Zone:</strong> ${esc(it.speed)}</div>` : ''}
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${rowOpts.map((op, oi) => {
              let cls = 'btn ghost';
              if (ch !== undefined) {
                if (oi === it.best) cls = 'btn ok';
                else if (oi === ch) cls = 'btn err';
              }
              return `<button type="button" class="${cls}" style="padding:6px 10px;font-size:0.8rem;" onclick="window.AIS.tapLabChoice('${k}', ${oi})">${esc(op)}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.best ? '#065F46' : '#991B1B'};">${ch === it.best ? '✅ Right Machine!' : '💡 Spec Rule:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-purple">
        <div class="kicker" style="color:var(--purple);">STEP 1 &bull; ROBOT &amp; EQUIPMENT SPEC MATCHER (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🦾 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Match each warehouse spec card to the right robot or equipment:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'sensor_diagnose') {
    const items = lab.items || [];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `sens_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.best) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:0.93rem;margin-bottom:6px;">${idx + 1}. ${esc(it.unit)}</div>
          <div class="rlo-telemetry-bar">
            ${(it.readouts || []).map((r) => `<div class="rlo-readout ${r.alert ? 'alert' : ''}">${esc(r.label || r)}: <strong>${esc(r.val || '')}</strong></div>`).join('')}
          </div>
          ${(it.options || []).map((op, oi) => {
            let cls = 'opt-btn';
            if (ch !== undefined) {
              if (oi === it.best) cls += ' correct';
              else if (oi === ch) cls += ' wrong';
            }
            return `<button type="button" class="${cls}" onclick="window.AIS.tapLabChoice('${k}', ${oi})">${esc(op)}</button>`;
          }).join('')}
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.best ? '#065F46' : '#991B1B'};">${ch === it.best ? '✅ Safe Recovery!' : '💡 Interlock Rule:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-purple">
        <div class="kicker" style="color:var(--purple);">STEP 1 &bull; TELEMETRY &amp; INTERLOCK DIAGNOSTICS (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">📡 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Read the 3 live sensor values and pick the safest action:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'grid_route') {
    const scenarios = lab.scenarios || [lab];
    let solved = 0;
    const rows = scenarios.map((scn, sIdx) => {
      const cells = scn.cells || [];
      const targets = Array.isArray(scn.targetCells) ? scn.targetCells : [];
      const pk = `gr_pick_${sc}_${sIdx}`;
      const ck = `gr_chk_${sc}_${sIdx}`;
      const picked = Array.isArray(state.labState[pk]) ? state.labState[pk] : [];
      const checked = !!state.labState[ck];
      const allHit = checked && targets.length > 0 && targets.every((t) => picked.includes(t)) && picked.length === targets.length;
      if (allHit) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
            <strong>${sIdx + 1}. ${esc(scn.goal || scn.title || 'Map Target Zones')}</strong>
            <span class="badge badge-purple">Select ${targets.length} tile(s)</span>
          </div>
          <div class="rlo-grid-4x4">
            ${cells.map((cell, ci) => {
              const isPicked = picked.includes(ci);
              const isTarget = targets.includes(ci);
              let cls = 'rlo-cell';
              if (cell.hazard) cls += ' hazard';
              if (checked) {
                if (isPicked && isTarget) cls += ' target-hit';
                else if (isTarget && !isPicked) cls += ' target-miss';
                else if (isPicked && !isTarget) cls += ' hazard';
              } else if (isPicked) cls += ' picked';
              return `<button type="button" class="${cls}" onclick="window.AIS.toggleGridCell('${sc}', ${sIdx}, ${ci}, ${targets.length})">
                <span style="font-size:1.1rem;">${esc(cell.icon || '⬜')}</span>
                <span>${esc(cell.label || '')}</span>
              </button>`;
            }).join('')}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn purple" style="padding:6px 12px;font-size:0.8rem;" onclick="window.AIS.checkGridScenario('${sc}', ${sIdx})">Check Floor Map</button>
            <button type="button" class="btn ghost" style="padding:6px 10px;font-size:0.78rem;" onclick="window.AIS.resetGridScenario('${sc}', ${sIdx})">↺ Reset</button>
            ${checked ? `<span style="font-size:0.82rem;font-weight:800;color:${allHit ? '#065F46' : '#991B1B'};">${allHit ? '✅ Exact Floor Map!' : 'Check amber tiles & adjust.'}</span>` : ''}
          </div>
          ${checked ? `<div style="margin-top:6px;font-size:0.82rem;color:var(--muted);">${esc(scn.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-purple">
        <div class="kicker" style="color:var(--purple);">STEP 1 &bull; 4×4 WAREHOUSE FLOOR MAPPER (${solved}/${scenarios.length})</div>
        <h3 style="margin:4px 0 6px;">🗺️ ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Tap the exact warehouse bay tiles to complete each robotics layout:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'roi_weigh') {
    const items = lab.items || [];
    const verdicts = ['✅ Deploy Full Fleet', '🧪 Run 1-Zone Pilot', '✋ Keep Manual + Fix Layout'];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `roi_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.best) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:0.93rem;margin-bottom:6px;">${idx + 1}. ${esc(it.caseTitle)}</div>
          <div class="rlo-telemetry-bar" style="margin-top:0;">
            <div class="rlo-readout"><strong>CapEx:</strong> ${esc(it.capex)}</div>
            <div class="rlo-readout"><strong>Savings/Yr:</strong> ${esc(it.savings)}</div>
            <div class="rlo-readout"><strong>Error Drop:</strong> ${esc(it.errorDrop)}</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${verdicts.map((v, vi) => {
              let cls = 'btn ghost';
              if (ch !== undefined) {
                if (vi === it.best) cls = 'btn ok';
                else if (vi === ch) cls = 'btn err';
              }
              return `<button type="button" class="${cls}" style="padding:7px 10px;font-size:0.8rem;flex:1;min-width:140px;" onclick="window.AIS.tapLabChoice('${k}', ${vi})">${esc(v)}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.best ? '#065F46' : '#991B1B'};">${ch === it.best ? '✅ Smart ROI Call!' : '💡 Payback Check:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-purple">
        <div class="kicker" style="color:var(--purple);">STEP 1 &bull; AUTOMATION ROI &amp; PAYBACK SCALE (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">⚖️ ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Compare investment cost vs. annual savings and pick the smartest rollout:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'scor_pipeline') {
    const items = lab.items || [];
    const stages = ['Plan', 'Source', 'Make', 'Deliver', 'Return'];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `scor_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.stageIdx) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:0.92rem;">${idx + 1}. ${esc(it.action)}</div>
          <div class="scor-bar">
            ${stages.map((st, si) => {
              let cls = 'scor-pill';
              if (ch !== undefined) {
                if (si === it.stageIdx) cls += ' correct';
                else if (si === ch) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" onclick="window.AIS.tapLabChoice('${k}', ${si})">${si + 1}. ${st}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.stageIdx ? '#065F46' : '#991B1B'};">${ch === it.stageIdx ? '✅ Right SCOR Stage!' : '💡 SCOR Rule:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-teal">
        <div class="kicker" style="color:var(--teal);">STEP 1 &bull; SCOR 5-STAGE PIPELINE SORTER (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🔄 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Place each Saudi supply chain action in the right SCOR stage:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'tradeoff_slider') {
    const dials = lab.dials || [];
    const dk = `dial_chk_${sc}`;
    const checked = !!state.labState[dk];
    let right = 0;
    dials.forEach((d, di) => {
      const val = state.labState[`dial_${sc}_${di}`] ?? 1;
      if (val === d.best) right++;
    });
    labHtml = `
      <div class="card accent-teal">
        <div class="kicker" style="color:var(--teal);">STEP 1 &bull; EXECUTIVE TRADE-OFF DIAL (${checked ? `${right}/${dials.length}` : 'Set 3 Dials'})</div>
        <h3 style="margin:4px 0 6px;">🎛️ ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.brief || lab.prompt || 'Balance cost vs. service on each dial, then test your trade-off:')}</p>
        ${dials.map((d, di) => {
          const curVal = state.labState[`dial_${sc}_${di}`] ?? 1;
          return `
            <div class="dial-row">
              <strong style="font-size:0.88rem;min-width:140px;">${di + 1}. ${esc(d.label)}</strong>
              <div class="dial-btns">
                ${(d.options || []).map((op, oi) => {
                  let cls = 'btn ghost';
                  if (checked) {
                    if (oi === d.best) cls = 'btn ok';
                    else if (oi === curVal) cls = 'btn err';
                  } else if (curVal === oi) {
                    cls = 'btn cyan';
                  }
                  return `<button type="button" class="${cls}" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.tapLabChoice('dial_${sc}_${di}', ${oi})">${esc(op)}</button>`;
                }).join('')}
              </div>
              ${checked ? `<div style="width:100%;font-size:0.8rem;font-weight:700;color:${curVal === d.best ? '#065F46' : '#991B1B'};">${esc(d.why || '')}</div>` : ''}
            </div>
          `;
        }).join('')}
        <button type="button" class="btn ok" style="margin-top:6px;" onclick="window.AIS.tapLabToggle('${dk}')">${checked ? '↺ Unlock / Edit Dials' : '📊 Test Trade-Off'}</button>
        ${checked ? `<div style="margin-top:8px;font-size:0.86rem;font-weight:700;color:${right === dials.length ? '#065F46' : '#92400E'};">${right === dials.length ? '✅ Executive Balance Achieved!' : `⚠️ ${right}/${dials.length} balanced — review the green dials above.`} ${esc(lab.summary || '')}</div>` : ''}
      </div>
    `;
  } else if (lab?.type === 'waste_hunt') {
    const items = lab.items || [];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `wh_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.best) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:0.92rem;margin-bottom:7px;">${idx + 1}. ${esc(it.scene)}</div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${(it.tools || lab.tools || []).map((tl, ti) => {
              let cls = 'btn ghost';
              if (ch !== undefined) {
                if (ti === it.best) cls = 'btn ok';
                else if (ti === ch) cls = 'btn err';
              }
              return `<button type="button" class="${cls}" style="padding:6px 10px;font-size:0.79rem;" onclick="window.AIS.tapLabChoice('${k}', ${ti})">${esc(tl)}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.best ? '#065F46' : '#991B1B'};">${ch === it.best ? '✅ Bottleneck Caught!' : '💡 Lean/Six Sigma Fix:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-teal">
        <div class="kicker" style="color:var(--teal);">STEP 1 &bull; LEAN WASTE &amp; SIX SIGMA TOOL SPOTTER (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🧹 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Tap the exact Lean waste or Quality tool for each Saudi depot issue:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'esg_scorecard') {
    const items = lab.items || [];
    const ratings = ['+ Gain', '= Balanced', '− Risk'];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const p0 = state.labState[`esg_${sc}_${idx}_0`];
      const p1 = state.labState[`esg_${sc}_${idx}_1`];
      const p2 = state.labState[`esg_${sc}_${idx}_2`];
      const allSet = p0 !== undefined && p1 !== undefined && p2 !== undefined;
      const ans = it.ratings || [0, 0, 0];
      const ok = allSet && p0 === ans[0] && p1 === ans[1] && p2 === ans[2];
      if (ok) solved++;
      const pillars = [
        { title: '💰 Profit (Econ)', idx: 0, val: p0 },
        { title: '🌱 Planet (Env)', idx: 1, val: p1 },
        { title: '🤝 People (Soc)', idx: 2, val: p2 }
      ];
      return `
        <div class="mini-card" style="margin-bottom:10px;background:${allSet ? (ok ? '#ECFDF5' : '#FFFBEB') : '#fff'};">
          <div style="font-weight:800;font-size:0.92rem;">${idx + 1}. ${esc(it.initiative)}</div>
          <div class="esg-matrix">
            ${pillars.map((pl) => `
              <div class="esg-col">
                <div style="font-size:0.77rem;font-weight:800;margin-bottom:5px;">${pl.title}</div>
                <div style="display:flex;flex-direction:column;gap:4px;">
                  ${ratings.map((rt, ri) => {
                    let cls = 'btn ghost';
                    if (allSet) {
                      if (ri === ans[pl.idx]) cls = 'btn ok';
                      else if (ri === pl.val) cls = 'btn err';
                    } else if (pl.val === ri) cls = 'btn cyan';
                    return `<button type="button" class="${cls}" style="padding:4px 7px;font-size:0.76rem;" onclick="window.AIS.tapLabChoice('esg_${sc}_${idx}_${pl.idx}', ${ri})">${rt}</button>`;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          ${allSet ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ok ? '#065F46' : '#92400E'};">${ok ? '✅ Vision 2030 Balanced Audit!' : '💡 Check ESG Ratings:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-teal">
        <div class="kicker" style="color:var(--teal);">STEP 1 &bull; VISION 2030 TRIPLE BOTTOM LINE SCORECARD (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🌍 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Rate Profit, Planet, and People impact for each initiative:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'hazard_matrix') {
    const items = lab.items || [];
    const bands = ['🟢 Low (1–4)', '🟡 Medium (5–11)', '🔴 High (12–25)'];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `hmx_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.bandIdx) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
            <strong style="font-size:0.92rem;">${idx + 1}. ${esc(it.hazard)}</strong>
            <span class="badge badge-warn">${esc(it.ls || '')}</span>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
            ${bands.map((b, bi) => {
              let cls = 'btn ghost';
              if (ch !== undefined) {
                if (bi === it.bandIdx) cls = 'btn ok';
                else if (bi === ch) cls = 'btn err';
              }
              return `<button type="button" class="${cls}" style="flex:1;min-width:110px;padding:7px 9px;font-size:0.8rem;" onclick="window.AIS.tapLabChoice('${k}', ${bi})">${b}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.bandIdx ? '#065F46' : '#991B1B'};">${ch === it.bandIdx ? '✅ Right Risk Band!' : '💡 Risk Rule:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-warn">
        <div class="kicker" style="color:var(--warn);">STEP 1 &bull; 5×5 RISK PRIORITY TRIAGE (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🛡️ ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Score each warehouse hazard into the right Risk Band:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'ptw_stamp') {
    const items = lab.items || [];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `ptws_${sc}_${idx}`;
      const ch = state.labState[k];
      const target = it.ok ? 1 : 0;
      if (ch === target) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:0.92rem;margin-bottom:7px;">${idx + 1}. ${esc(it.doc)}</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn ${ch === 1 ? (target === 1 ? 'ok' : 'err') : ch !== undefined && target === 1 ? 'ok' : 'ghost'}" style="flex:1;min-width:120px;padding:7px 10px;font-size:0.82rem;" onclick="window.AIS.tapLabChoice('${k}', 1)">✅ Approve Work</button>
            <button type="button" class="btn ${ch === 0 ? (target === 0 ? 'ok' : 'err') : ch !== undefined && target === 0 ? 'ok' : 'ghost'}" style="flex:1;min-width:120px;padding:7px 10px;font-size:0.82rem;" onclick="window.AIS.tapLabChoice('${k}', 0)">🛑 Hold — Fix First</button>
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === target ? '#065F46' : '#991B1B'};">${ch === target ? '✅ Safe Gate Decision!' : '💡 Permit Rule:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-warn">
        <div class="kicker" style="color:var(--warn);">STEP 1 &bull; PERMIT &amp; COMPLIANCE GATE (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">📋 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Stamp APPROVE or HOLD on each high-risk request:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'eco_audit') {
    const items = lab.items || [];
    let solved = 0;
    const rows = items.map((it, idx) => {
      const k = `ecoa_${sc}_${idx}`;
      const ch = state.labState[k];
      if (ch === it.best) solved++;
      return `
        <div class="mini-card" style="margin-bottom:10px;background:#fff;">
          <div style="font-weight:800;font-size:0.92rem;margin-bottom:7px;">${idx + 1}. ${esc(it.scene)}</div>
          <div style="display:flex;flex-direction:column;gap:5px;">
            ${(it.options || []).map((op, oi) => {
              let cls = 'opt-btn';
              if (ch !== undefined) {
                if (oi === it.best) cls += ' correct';
                else if (oi === ch) cls += ' wrong';
              }
              return `<button type="button" class="${cls}" style="padding:7px 10px;font-size:0.84rem;" onclick="window.AIS.tapLabChoice('${k}', ${oi})"><strong>${String.fromCharCode(65 + oi)})</strong> ${esc(op)}</button>`;
            }).join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.83rem;font-weight:700;color:${ch === it.best ? '#065F46' : '#991B1B'};">${ch === it.best ? '✅ Solid Audit Call!' : '💡 ISO / HSE Rule:'} ${esc(it.why || '')}</div>` : ''}
        </div>
      `;
    }).join('');
    labHtml = `
      <div class="card accent-teal">
        <div class="kicker" style="color:var(--teal);">STEP 1 &bull; HSE AUDIT &amp; SYSTEM CHECK (${solved}/${items.length})</div>
        <h3 style="margin:4px 0 6px;">🌿 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt || 'Pick the strongest HSE / ISO 14001 decision for each check:')}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'clinic') {
    const cardsHtml = (lab.rows || [])
      .map((r, idx) => {
        const k = `clin_${sc}_${idx}`;
        const tapped = !!state.labState[k];
        return `
        <div class="mini-card" style="margin-bottom:8px;background:${tapped ? (r.isError ? '#ECFDF5' : '#F8FAFC') : '#fff'};border-color:${tapped ? (r.isError ? '#6EE7B7' : '#BAE6FD') : 'var(--bdr)'};">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
            <span class="badge badge-info">${esc(r.label)}</span>
            <button class="btn ${tapped ? (r.isError ? 'ok' : 'cyan') : 'ghost'}" style="padding:5px 11px;font-size:0.8rem;" onclick="window.AIS.tapLabToggle('${k}')">
              ${tapped ? (r.isError ? '🚩 Mistake Found' : '✓ Safe Choice') : 'Tap to Check →'}
            </button>
          </div>
          <div style="font-weight:700;font-size:0.93rem;">${decorateVocab(r.text)}</div>
          ${
            tapped
              ? `<div style="margin-top:6px;padding-top:6px;border-top:1px dashed var(--bdr);font-size:0.86rem;color:${r.isError ? '#065F46' : '#0369A1'};font-weight:600;">
                  ${r.isError ? '🚩 Fix: ' : '✓ Why safe: '}${esc(r.fix)}
                </div>`
              : ''
          }
        </div>
      `;
      })
      .join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 QUICK WARM-UP &bull; CHECK EACH WORKPLACE IDEA</div>
        <h3 style="margin:4px 0 6px;">🔍 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.92rem;">Talk with a classmate, then tap each card to check:</p>
        ${cardsHtml}
      </div>
    `;
  } else if (lab) {
    const cards = lab.cards || [];
    let right = 0;
    const htmlCards = cards
      .map((c, idx) => {
        const k = `myth_${sc}_${idx}`;
        const ch = state.labState[k];
        const target = c.isFact ? 1 : 0;
        if (ch === target) right++;
        return `
        <div class="mini-card" style="margin-bottom:8px;background:#fff;">
          <div style="font-weight:700;margin-bottom:8px;">${idx + 1}. "${decorateVocab(c.claim)}"</div>
          <div style="display:flex;gap:8px;">
            <button class="btn ${ch === 0 ? (target === 0 ? 'ok' : 'err') : 'ghost'}" style="padding:8px 12px;font-size:0.84rem;flex:1;" onclick="window.AIS.tapLabChoice('${k}', 0)">❌ False</button>
            <button class="btn ${ch === 1 ? (target === 1 ? 'ok' : 'err') : 'ghost'}" style="padding:8px 12px;font-size:0.84rem;flex:1;" onclick="window.AIS.tapLabChoice('${k}', 1)">✅ True</button>
          </div>
          ${ch !== undefined ? `<div style="margin-top:6px;font-size:0.86rem;font-weight:600;color:${ch === target ? 'var(--ok)' : 'var(--err)'};">${esc(c.why)}</div>` : ''}
        </div>
      `;
      })
      .join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STEP 1 QUICK WARM-UP &bull; TRUE OR FALSE (${right}/${cards.length})</div>
        <h3 style="margin:4px 0 6px;">⚡ ${esc(lab.title)}</h3>
        ${htmlCards}
      </div>
    `;
  }

  const showDlg = !!state.localUi['dlg_' + sc];
  const dlgTurns = Array.isArray(ses.audioMeta?.turns) ? ses.audioMeta.turns : [];
  const dlgHunt = Array.isArray(ses.audioMeta?.hunt) ? ses.audioMeta.hunt : [];
  const dlgClues = Array.isArray(ses.audioMeta?.clues) ? ses.audioMeta.clues : [];
  const dialogueCardHtml = dlgTurns.length
    ? `<div class="card" style="background:#0F172A;color:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <div class="kicker" style="color:#38BDF8;">💬 2-SPEAKER WORKPLACE BRIEFING &bull; ${esc(ses.corridorHub)}</div>
            <div style="font-weight:800;font-size:1rem;margin-top:2px;">${esc(ses.audioMeta.title || ses.title)}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            ${
              ses.audioFile && String(ses.audioFile).trim()
                ? `<button type="button" class="btn ${(state.audioSpeed || 1) < 1 ? 'ok' : 'ghost'}" style="padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.setAudioSpeed(0.85)">🐢 0.85x</button>
                   <button type="button" class="btn ${(state.audioSpeed || 1) >= 1 ? 'cyan' : 'ghost'}" style="padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.setAudioSpeed(1.0)">▶ 1.0x</button>`
                : '<span class="badge badge-info" style="font-size:0.74rem;">Listen First • Read Aloud</span>'
            }
            <button type="button" class="btn ${showDlg ? 'warn' : 'cyan'}" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.toggleUiFlag('dlg_${sc}')">${showDlg ? 'Hide Script ▲' : '💬 Read Dialogue ▼'}</button>
          </div>
        </div>
        ${
          ses.audioFile && String(ses.audioFile).trim()
            ? `<audio id="lessonAudioPlayer" controls preload="metadata" style="width:100%;margin-top:10px;" src="${esc(ses.audioFile)}" onplay="this.playbackRate=${state.audioSpeed || 1}"></audio>`
            : ''
        }
        ${
          dlgHunt.length
            ? `<div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(56,189,248,0.13);border:1px solid rgba(56,189,248,0.35);font-size:0.84rem;color:#E0F2FE;">
                <strong>🎯 Spot 2 Clues:</strong> 1) ${esc(dlgHunt[0])} &nbsp; 2) ${esc(dlgHunt[1] || '')}
              </div>`
            : ''
        }
        ${
          showDlg
            ? `<div style="margin-top:10px;padding-top:10px;border-top:1px solid #334155;font-size:0.9rem;line-height:1.55;">
                ${dlgTurns.map((t) => `<div style="margin-bottom:5px;"><strong style="color:#38BDF8;">${esc(t.s)}:</strong> ${esc(t.t)}</div>`).join('')}
                ${
                  dlgClues.length
                    ? `<div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:rgba(16,185,129,0.2);border:1px solid #34D399;font-size:0.84rem;color:#ECFDF5;">
                        <strong>✓ Clue 1:</strong> ${esc(dlgClues[0])}<br>
                        ${dlgClues[1] ? `<strong>✓ Clue 2:</strong> ${esc(dlgClues[1])}` : ''}
                      </div>`
                    : ''
                }
              </div>`
            : ''
        }
      </div>`
    : ses.audioFile && String(ses.audioFile).trim()
      ? `<div class="card" style="background:#0F172A;color:#fff;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <div>
              <div class="kicker" style="color:#38BDF8;">🔊 LESSON AUDIO &bull; ${esc(ses.corridorHub)}</div>
              <div style="font-weight:800;font-size:1rem;margin-top:2px;">Listen: ${esc(ses.title)}</div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" class="btn ${(state.audioSpeed || 1) < 1 ? 'ok' : 'ghost'}" style="padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.setAudioSpeed(0.85)">🐢 0.85x</button>
              <button type="button" class="btn ${(state.audioSpeed || 1) >= 1 ? 'cyan' : 'ghost'}" style="padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.setAudioSpeed(1.0)">▶ 1.0x</button>
            </div>
          </div>
          <audio id="lessonAudioPlayer" controls preload="metadata" style="width:100%;margin-top:10px;" src="${esc(ses.audioFile)}" onplay="this.playbackRate=${state.audioSpeed || 1}"></audio>
        </div>`
      : '';

  const extraStudyHtml = `
    ${dialogueCardHtml}

    ${videosHtml}
  `;

  // --- 🎯 SINGLE-POINT LEARNING & PRACTICE STUDIO ---
  const pillars = Array.isArray(ses.stage1?.pillars) ? ses.stage1.pillars : [];
  const roomFocusRaw =
    state.roomDoc &&
    state.roomDoc.phase === 'BRIEFING' &&
    typeof state.roomDoc.focusPointIdx === 'number' &&
    Number.isInteger(state.roomDoc.focusPointIdx) &&
    state.roomDoc.focusPointIdx >= 0 &&
    state.roomDoc.focusPointIdx < pillars.length
      ? state.roomDoc.focusPointIdx
      : null;
  const isTeacherPushedFocus =
    !state.isTeacher && roomFocusRaw !== null && state.roomDoc?.strictLock !== false;
  const localFocusRaw = state.focusPointIdx?.[sc];
  const activeFocusIdx = isTeacherPushedFocus
    ? roomFocusRaw
    : typeof localFocusRaw === 'number' && localFocusRaw >= 0 && localFocusRaw < pillars.length
      ? localFocusRaw
      : roomFocusRaw;

  let focusSectionHtml = '';
  if (pillars.length) {
    if (activeFocusIdx === null) {
      focusSectionHtml = `
        <div class="card accent-cyan">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
            <div>
              <div class="kicker">🎯 FOCUS ON 1 POINT &bull; ${esc(ses.unitRef)}</div>
              <h2 style="margin:3px 0 0;font-size:1.12rem;">${esc(ses.stage1.blueprintTitle || `${sc} Key Lesson Points`)}</h2>
            </div>
            <span class="badge badge-info" style="font-size:0.78rem;">Tap 1 point to learn &amp; practice it alone</span>
          </div>
          <div class="grid-4">
            ${pillars
              .map((p, idx) => {
                const mastered = !!state.pointMastery?.[`${sc}_${idx}`];
                return `
                  <div class="mini-card" style="background:#fff;border-top:3px solid ${mastered ? 'var(--ok)' : 'var(--cyan)'};display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                        <span class="kicker">POINT ${idx + 1}</span>
                        ${mastered ? '<span class="badge badge-ok" style="font-size:0.72rem;">✓ Got It</span>' : ''}
                      </div>
                      <div style="font-weight:800;margin:3px 0 5px;font-size:0.94rem;">${esc(p.title)}</div>
                      <p style="margin:0;font-size:0.84rem;color:var(--muted);">${decorateVocab(p.body)}</p>
                    </div>
                    <div style="display:flex;gap:5px;flex-wrap:wrap;">
                      <button type="button" class="btn cyan" style="flex:1;padding:6px 9px;font-size:0.78rem;white-space:nowrap;" onclick="window.AIS.openFocusPoint(${idx})">🎯 Focus &amp; Practice</button>
                      ${
                        state.isTeacher && state.roomDoc
                          ? `<button type="button" class="btn ghost" style="padding:6px 8px;font-size:0.76rem;white-space:nowrap;" title="Push Point ${idx + 1} to all student phones" onclick="window.AIS.setRoomFocusPoint(${idx})">📌 Push</button>`
                          : ''
                      }
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      `;
    } else {
      const p = pillars[activeFocusIdx];
      const { rule, example } = splitPillarRuleAndExample(p.body);
      const otherTitles = pillars.filter((_, i) => i !== activeFocusIdx).map((o) => o.title);
      const fKey = `${sc}_${activeFocusIdx}`;
      const drill = state.focusDrill?.[fKey] || { round: 0, items: [], picks: {} };
      const items = Array.isArray(drill.items) ? drill.items : [];
      const picks = drill.picks || {};
      let answered = 0;
      let right = 0;
      items.forEach((q, qi) => {
        if (picks[qi] !== undefined) {
          answered += 1;
          if (picks[qi] === q.answer) right += 1;
        }
      });
      const mastered = !!state.pointMastery?.[fKey];
      const isLivePushedByTeacher = roomFocusRaw === activeFocusIdx;

      focusSectionHtml = `
        <div class="card accent-cyan" style="border:2px solid #0284C7;background:#FFFFFF;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <div>
              <div class="kicker" style="color:#0369A1;">🎯 FOCUS POINT ${activeFocusIdx + 1} OF ${pillars.length} &bull; ${esc(sc)}</div>
              <h2 style="margin:3px 0 0;font-size:1.22rem;">${esc(p.title)}</h2>
            </div>
            <div style="display:flex;gap:5px;flex-wrap:wrap;align-items:center;">
              ${
                isTeacherPushedFocus
                  ? '<span class="badge badge-info" style="background:#0284C7;color:#fff;border:none;">👨‍🏫 Teacher Focus Now</span>'
                  : `
                    ${pillars
                      .map(
                        (_, i) =>
                          `<button type="button" class="btn ${i === activeFocusIdx ? 'cyan' : 'ghost'}" style="padding:4px 9px;font-size:0.78rem;" onclick="window.AIS.openFocusPoint(${i})">${i + 1}</button>`
                      )
                      .join('')}
                    ${
                      state.isTeacher && state.roomDoc
                        ? isLivePushedByTeacher
                          ? `<button type="button" class="btn warn" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.setRoomFocusPoint(null)">✕ Clear Class Focus</button>`
                          : `<button type="button" class="btn ok" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.setRoomFocusPoint(${activeFocusIdx})">📌 Push to Class</button>`
                        : ''
                    }
                    <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.closeFocusPoint()">← All ${pillars.length} Points</button>
                  `
              }
            </div>
          </div>

          <div style="padding:12px 14px;border-radius:10px;background:#F0F9FF;border-left:4px solid #0284C7;margin-bottom:12px;">
            <div class="kicker" style="color:#0369A1;margin-bottom:3px;">1. 💡 UNDERSTAND THIS POINT</div>
            <div style="font-size:0.96rem;font-weight:700;color:#0F172A;">${decorateVocab(rule)}</div>
            ${
              example
                ? `<div style="margin-top:6px;padding:6px 10px;border-radius:6px;background:#FFFFFF;border:1px solid #BAE6FD;font-size:0.88rem;color:#0C4A6E;"><strong>Example:</strong> ${esc(example)}</div>`
                : ''
            }
            ${
              otherTitles.length
                ? `<div style="margin-top:8px;font-size:0.8rem;color:#475569;"><strong>Don't mix up with:</strong> ${otherTitles.map((t) => esc(t)).join(' &bull; ')}</div>`
                : ''
            }
          </div>

          <div style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <div>
                <div class="kicker" style="color:var(--ok);">2. 🧠 PRACTICE ONLY THIS POINT (${right}/${answered} right)</div>
              </div>
              <button type="button" class="btn ok" style="padding:6px 11px;font-size:0.8rem;" onclick="window.AIS.refreshFocusDrill()">🔄 Fresh Drill on This Point</button>
            </div>
            ${items
              .map((q, qi) => {
                const picked = picks[qi];
                return `
                  <div class="mini-card" style="background:#FFFFFF;margin-bottom:8px;border:1px solid #CBD5E1;">
                    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:5px;">
                      <span class="badge badge-info" style="font-size:0.75rem;">${esc(q.kindLabel || 'Check')} &bull; Q${qi + 1}/${items.length}</span>
                    </div>
                    <div style="font-weight:800;font-size:0.93rem;margin-bottom:8px;">${esc(q.stem)}</div>
                    <div style="display:flex;flex-direction:column;gap:5px;">
                      ${(q.options || [])
                        .map((opt, oi) => {
                          let cls = 'opt-btn';
                          if (picked !== undefined) {
                            if (oi === q.answer) cls += ' correct';
                            else if (oi === picked) cls += ' wrong';
                          }
                          return `<button type="button" class="${cls}" style="padding:8px 10px;font-size:0.87rem;" ${picked !== undefined ? 'disabled' : ''} onclick="window.AIS.pickFocusAnswer(${qi}, ${oi})">${q.options.length > 2 ? `<strong>${String.fromCharCode(65 + oi)})</strong> ` : ''}${esc(opt)}</button>`;
                        })
                        .join('')}
                    </div>
                    ${
                      picked !== undefined
                        ? `<div style="margin-top:6px;padding:7px 9px;border-radius:7px;background:${picked === q.answer ? '#ECFDF5' : '#FEF2F2'};color:${picked === q.answer ? '#065F46' : '#991B1B'};font-size:0.83rem;font-weight:700;">
                            ${picked === q.answer ? '✅ Right!' : `❌ Answer: ${q.options.length > 2 ? String.fromCharCode(65 + q.answer) : q.options[q.answer]}`} ${q.coaching ? `— ${esc(q.coaching)}` : ''}
                          </div>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}
          </div>

          <div style="padding:10px 12px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div style="font-size:0.86rem;color:#0F172A;">
              <strong>3. 💬 Check Yourself:</strong> Say or write 1 real workplace example of <em>"${esc(p.title)}"</em>.
            </div>
            <button type="button" class="btn ${mastered ? 'ok' : 'cyan'}" style="padding:7px 12px;font-size:0.82rem;" onclick="window.AIS.togglePointMastery('${esc(sc)}', ${activeFocusIdx})">
              ${mastered ? '✓ Point Mastered!' : '✅ I Understand This Point'}
            </button>
          </div>
        </div>
      `;
    }
  }

  return `
    ${
      ar
        ? `<div class="card arabic-box" style="padding:12px 14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div>
                <span class="badge badge-ok">🌐 عربي</span>
                <strong style="margin-left:6px;">ملخص الدرس بالعربية (${esc(sc)})</strong>
              </div>
              <button class="btn ok" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.toggleUiFlag('ar_${sc}')">
                ${showAr ? 'إخفاء ▲' : 'عرض الملخص ▼'}
              </button>
            </div>
            ${
              showAr
                ? `<div class="ar-rtl" style="margin-top:10px;padding-top:10px;border-top:1px solid #A7F3D0;">
                    <p style="margin:0 0 6px;font-weight:700;color:#064E3B;">💡 الفكرة الرئيسية: ${esc(ar.bigIdea)}</p>
                    <ul style="margin:0;padding-right:20px;">
                      ${(ar.points || []).map((pt) => `<li>${typeof pt === 'string' ? esc(pt) : `${esc(pt?.ar || '')}${pt?.en ? ` (${esc(pt.en)})` : ''}`}</li>`).join('')}
                    </ul>
                  </div>`
                : ''
            }
          </div>`
        : ''
    }

    ${studentSlidesDrawerHtml}

    ${focusSectionHtml}

    ${isTeacherPushedFocus ? '' : `${labHtml}\n\n    ${extraStudyHtml}`}

    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="btn ghost" onclick="window.AIS.resetLab('${esc(sc)}')">↺ Reset Lab</button>
        <button type="button" class="btn ghost" onclick="window.AIS.openUnlimitedPractice()">🎲 +5 Extra Random Practice</button>
      </div>
      ${
        !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 2
          ? '<div class="badge badge-warn" style="padding:10px 14px;font-size:0.86rem;">👀 Step 2 opens when your teacher unlocks it</div>'
          : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'SIMULATOR\')">Next: Step 2 →</button>'
      }
    </div>
  `;
}

/**
 * STEP 2: 100-Truck AI Test (Clean A2-B1 Controls & Clear Visual Feedback)
 */
export function renderPhase2SimulatorHtml(state, ses) {
  if (!state.isTeacher && state.roomDoc?.eyesUpLocked && !state.roomDoc?.liveMixer?.active && !state.roomDoc?.liveCollab?.active) {
    return renderGlobalEyesUpCardHtml(ses, 'STEP 2 • SMARTBOARD FOCUS');
  }
  const sc = ses.code;
  const sim = ses.aiSim;
  const picks = state.simChoices[sc] || [0, 0, 0];
  const res = state.simResults[sc] || null;
  const isAis = (getCurriculum()?.courseCode || 'AIS215') === 'AIS215';
  const simType = sim.simType || '';
  const cleanBase = String(sim.baselineLabel || '').replace(/^(Old Way:\s*)+/i, '').trim();

  if (simType === 'dispatch_planner' || simType === 'robot_cell' || simType === 'boardroom_sim' || simType === 'hse_control_room') {
    const cfg =
      simType === 'hse_control_room'
        ? {
            kicker: 'STEP 2 • HSE CONTROL ROOM',
            icon: '🛡️',
            accent: 'accent-warn',
            border: 'var(--warn)',
            headerBg: 'linear-gradient(135deg,#0F172A,#B45309)',
            btnText: '🛡️ Test Control Room Decisions',
            btnCls: 'btn warn lg',
            metaLabel: 'SAUDI HSE CONTROL ROOM',
            gauges: [
              { label: 'Worker Protection', val: res ? Math.min(100, res.slaPct + (res.rightSwitches === 3 ? 2 : -4)) : 0, color: '#10B981' },
              { label: 'Legal & ISO Compliance', val: res ? res.slaPct : 0, color: '#0284C7' },
              { label: 'Safety ROI & Hub Uptime', val: res ? Math.max(44, res.slaPct - 2) : 0, color: '#D97706' }
            ]
          }
        : simType === 'dispatch_planner'
        ? {
            kicker: 'STEP 2 • DISPATCH DESK',
            icon: '🚢',
            accent: 'accent-cyan',
            border: 'var(--cyan)',
            headerBg: 'linear-gradient(135deg,#0C4A6E,#0284C7)',
            btnText: '🚢 Dispatch Shipment',
            btnCls: 'btn cyan lg',
            metaLabel: 'FREIGHT ORDER MANIFEST',
            gauges: [
              { label: 'Budget Fit', val: res ? Math.max(42, res.slaPct - 2) : 0, color: '#0284C7' },
              { label: 'On-Time ETA', val: res ? res.slaPct : 0, color: '#10B981' },
              { label: 'Compliance & Cargo Safety', val: res ? Math.min(100, res.slaPct + (res.rightSwitches === 3 ? 2 : -4)) : 0, color: '#7C3AED' }
            ]
          }
        : simType === 'robot_cell'
        ? {
            kicker: 'STEP 2 • ROBOT FLOOR LAB',
            icon: '🦾',
            accent: 'accent-purple',
            border: 'var(--purple)',
            headerBg: 'linear-gradient(135deg,#1E1B4B,#6D28D9)',
            btnText: '🦾 Run Floor Cycle',
            btnCls: 'btn purple lg',
            metaLabel: 'AUTOMATION CELL BLUEPRINT',
            gauges: [
              { label: 'Picks/Hr Efficiency', val: res ? res.slaPct : 0, color: '#7C3AED' },
              { label: 'Inventory Accuracy', val: res ? Math.min(100, res.slaPct + (res.rightSwitches === 3 ? 1 : -3)) : 0, color: '#0284C7' },
              { label: 'Floor Safety Score', val: res ? Math.max(40, res.slaPct - (res.rightSwitches < 3 ? 6 : 0)) : 0, color: '#10B981' }
            ]
          }
        : {
            kicker: 'STEP 2 • BOARDROOM TRADE-OFF',
            icon: '📊',
            accent: 'accent-teal',
            border: 'var(--teal)',
            headerBg: 'linear-gradient(135deg,#042F2E,#0F766E)',
            btnText: '📊 Run Executive Review',
            btnCls: 'btn ok lg',
            metaLabel: 'SAUDI EXECUTIVE BRIEF',
            gauges: [
              { label: 'Cost-to-Serve Score', val: res ? Math.max(45, res.slaPct - 3) : 0, color: '#0D9488' },
              { label: 'Customer Fill Rate', val: res ? res.slaPct : 0, color: '#0284C7' },
              { label: 'Resilience & Vision 2030 ESG', val: res ? Math.min(100, res.slaPct + (res.rightSwitches === 3 ? 2 : -5)) : 0, color: '#10B981' }
            ]
          };

    const meta = sim.briefMeta || {};
    return `
      <div class="card ${cfg.accent}">
        <div style="border-radius:12px;padding:13px 15px;color:#fff;background:${cfg.headerBg};margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
            <span style="font-size:0.72rem;font-weight:800;letter-spacing:0.06em;opacity:0.9;">${cfg.metaLabel} &bull; ${esc(getStageSlideRange(ses, 'SIMULATOR'))}</span>
            ${ses.corridorHub ? `<span class="badge" style="background:rgba(255,255,255,0.2);color:#fff;border:none;">${esc(ses.corridorHub)}</span>` : ''}
          </div>
          <h2 style="margin:4px 0 4px;font-size:1.2rem;color:#fff;">${cfg.icon} ${esc(sim.title)}</h2>
          <p style="margin:0;font-size:0.88rem;color:#E0F2FE;">${esc(sim.brief)}</p>
          ${
            Object.keys(meta).length
              ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
                  ${Object.entries(meta).map(([mk, mv]) => `<span style="background:rgba(0,0,0,0.25);padding:3px 9px;border-radius:999px;font-size:0.78rem;font-weight:700;">${esc(mk)}: ${esc(mv)}</span>`).join('')}
                </div>`
              : ''
          }
        </div>

        <div style="margin-bottom:10px;padding:8px 12px;border-radius:10px;background:#F0F9FF;border-left:4px solid #0284C7;font-size:0.86rem;color:#0C4A6E;">
          <strong>🎯 Your Goal:</strong> Pick the best decision in all ${sim.controls.length} boxes and score ${sim.controls.length}/${sim.controls.length}.
        </div>

        <div class="grid-3" style="margin-top:8px;">
          ${sim.controls
            .map(
              (ctrl, ci) => {
                const isRight = res ? picks[ci] === ctrl.best : null;
                const bdr = res ? (isRight ? '#10B981' : '#EF4444') : cfg.border;
                const bg = res ? (isRight ? '#ECFDF5' : '#FEF2F2') : '#fff';
                return `
            <div class="mini-card" style="background:${bg};border-top:4px solid ${bdr};">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;margin-bottom:8px;">
                <div style="font-weight:800;font-size:0.92rem;">${esc(ctrl.label)}</div>
                ${res ? `<span class="badge ${isRight ? 'badge-ok' : 'badge-err'}" style="white-space:nowrap;">${isRight ? '✅ Right' : '❌ Check'}</span>` : ''}
              </div>
              ${ctrl.opts
                .map(
                  (opt, oi) => `
                <button type="button" class="opt-btn ${picks[ci] === oi ? 'selected' : ''}" onclick="window.AIS.pickSimControl('${sc}', ${ci}, ${oi})">
                  ${picks[ci] === oi ? '🔘' : '⚪'} ${esc(opt)}
                </button>
              `
                )
                .join('')}
            </div>
          `;
              }
            )
            .join('')}
        </div>

        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="${cfg.btnCls}" onclick="window.AIS.run100ShipmentSim('${sc}')">${cfg.btnText}</button>
          <button type="button" class="btn ghost" onclick="window.AIS.resetSim('${esc(sc)}')">↺ Reset</button>
        </div>

        ${
          res
            ? `<div style="margin-top:12px;padding:12px 14px;border-radius:12px;border:2px solid ${res.rightSwitches === 3 ? '#10B981' : '#F59E0B'};background:${res.rightSwitches === 3 ? '#ECFDF5' : '#FFFBEB'};">
                <div style="font-weight:900;font-size:1.02rem;color:${res.rightSwitches === 3 ? '#065F46' : '#92400E'};">
                  ${res.rightSwitches === 3 ? `✅ Optimal Plan! 3/3 Smart Decisions` : `⚠️ ${res.rightSwitches ?? 0}/3 Optimal — tune the levers and re-run!`}
                </div>
                <div class="kpi-gauge-row">
                  ${cfg.gauges
                    .map(
                      (g) => `
                    <div class="kpi-gauge-card">
                      <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:800;">
                        <span>${esc(g.label)}</span><span>${g.val}%</span>
                      </div>
                      <div class="kpi-gauge-track">
                        <div class="kpi-gauge-fill" style="width:${g.val}%;background:${g.color};"></div>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>
                <div style="font-size:0.89rem;color:#0F172A;margin-top:4px;">
                  ${res.rightSwitches === 3 ? esc(sim.goodOutcome) : esc(sim.trapNote)}
                </div>
              </div>`
            : ''
        }
      </div>

      <div style="text-align:right;margin-bottom:16px;">
        ${
          !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 3
            ? '<div class="badge badge-warn" style="padding:10px 14px;font-size:0.86rem;width:100%;justify-content:center;">👀 Waiting for your teacher to deal Step 3 Team Cards</div>'
            : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'JIGSAW\')">Next: Step 3 (Team Card) →</button>'
        }
      </div>
    `;
  }

  return `
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
        <div>
          <div class="kicker">STEP 2 &bull; 📊 Smartboard: ${esc(getStageSlideRange(ses, 'SIMULATOR'))}</div>
          <h2 style="margin:4px 0 4px;font-size:1.22rem;">${isAis ? '🚛' : '💬'} ${esc(sim.title)}</h2>
          <p style="margin:0;color:var(--muted);font-size:0.9rem;">${decorateVocab(sim.brief)}</p>
        </div>
        ${isAis && cleanBase ? `<span class="badge badge-warn">Old Way: ${esc(cleanBase)}</span>` : ''}
      </div>

      <div style="margin-top:10px;padding:8px 12px;border-radius:10px;background:#F0F9FF;border-left:4px solid #0284C7;font-size:0.86rem;color:#0C4A6E;">
        <strong>🎯 Your Goal:</strong> ${isAis ? 'Pick the 3 right switches and run the 100-Truck Test to save time and cost.' : `Pick the best answer in each of the ${sim.controls.length} boxes and score ${sim.controls.length}/${sim.controls.length}.`}
      </div>

      <div class="grid-3" style="margin-top:12px;">
        ${sim.controls
          .map(
            (ctrl, ci) => {
              const isRight = res ? picks[ci] === ctrl.best : null;
              const borderColor = res ? (isRight ? '#10B981' : '#EF4444') : 'var(--cyan)';
              const bg = res ? (isRight ? '#ECFDF5' : '#FEF2F2') : '#fff';
              return `
          <div class="mini-card" style="background:${bg};border-top:4px solid ${borderColor};">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;margin-bottom:8px;">
              <div style="font-weight:800;font-size:0.94rem;">${esc(ctrl.label)}</div>
              ${res ? `<span class="badge ${isRight ? 'badge-ok' : 'badge-err'}" style="white-space:nowrap;">${isRight ? '✅ Right' : '❌ Check'}</span>` : ''}
            </div>
            ${ctrl.opts
              .map(
                (opt, oi) => `
              <button class="opt-btn ${picks[ci] === oi ? 'selected' : ''}" onclick="window.AIS.pickSimControl('${sc}', ${ci}, ${oi})">
                ${picks[ci] === oi ? '🔘' : '⚪'} ${esc(opt)}
              </button>
            `
              )
              .join('')}
          </div>
        `;
            }
          )
          .join('')}
      </div>

      <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <button class="btn ok lg" onclick="window.AIS.run100ShipmentSim('${sc}')">
          ${isAis ? '▶ Test 100 Trucks Now' : '▶ Check My 3 Answers'}
        </button>
        <button type="button" class="btn ghost" onclick="window.AIS.resetSim('${esc(sc)}')">↺ Reset</button>
      </div>

      ${
        res
          ? `<div style="margin-top:12px;padding:12px 14px;border-radius:12px;border:2px solid ${res.slaPct >= 88 ? '#10B981' : '#F59E0B'};background:${res.slaPct >= 88 ? '#ECFDF5' : '#FFFBEB'};">
              <div style="font-weight:900;font-size:1.05rem;color:${res.slaPct >= 88 ? '#065F46' : '#92400E'};">
                ${
                  isAis
                    ? res.slaPct >= 88
                      ? `✅ Great Job! ${res.slaPct} of 100 Trucks On Time (+${res.sarSaved.toLocaleString()} SAR Saved)`
                      : `⚠️ Almost! ${res.rightSwitches ?? 1} of 3 Choices Right (${res.slaPct} of 100 On Time)`
                    : res.slaPct >= 88
                      ? `✅ 3/3 Right! Great work.`
                      : `⚠️ ${res.rightSwitches ?? 1}/3 Right — fix and check again!`
                }
              </div>

              ${
                isAis
                  ? `<div class="sim-track" style="margin:10px 0;">
                      <div class="sim-fill" style="width:${res.slaPct}%;background:${res.slaPct >= 88 ? 'linear-gradient(90deg,#0284C7,#10B981)' : 'linear-gradient(90deg,#D97706,#DC2626)'};">
                        ${res.slaPct}% On Time
                      </div>
                    </div>`
                  : ''
              }

              <div style="font-size:0.9rem;color:#0F172A;margin-top:4px;">
                ${res.slaPct >= 88 ? esc(sim.goodOutcome) : esc(sim.trapNote)}
              </div>
            </div>`
          : ''
      }
    </div>

    <div style="text-align:right;margin-bottom:16px;">
      ${
        !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 3
          ? '<div class="badge badge-warn" style="padding:10px 14px;font-size:0.86rem;width:100%;justify-content:center;">👀 Waiting for your teacher to deal Step 3 Team Cards</div>'
          : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'JIGSAW\')">Next: Step 3 (Team Card) →</button>'
      }
    </div>
  `;
}

/**
 * STEP 3: Calm Single-Column Smartphone Team Card (Dynamic Online-Only Jigsaw)
 */
export function renderPhase3JigsawHtml(state, ses) {
  const sc = ses.code;
  const jg = ses.liveJigsaw;
  const room = state.roomDoc;
  const isTeacher = state.isTeacher;
  const onlineCount = (state.onlineStudents || []).length;

  // Teacher Jigsaw Orchestration Deck
  const teacherJigsawHtml = isTeacher && room
    ? `
      <div class="card accent-purple" style="padding:12px 16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong style="font-size:1rem;color:var(--navy);">🤝 Team Cards (${onlineCount} Online)</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button class="btn purple" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.generateLiveJigsawPods()">⚡ Deal Teams</button>
            <button class="btn cyan" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.slotUnassignedStudents()">+ Late</button>
            <button class="btn ${room.eyesUpLocked ? 'ok' : 'ghost'}" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.toggleEyesUpLock()">
              ${room.eyesUpLocked ? '🔓 Unlock' : '👀 Eyes-Up'}
            </button>
            <button class="btn warn" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.broadcastWorkplaceTwist()">
              ${room.activeTwist ? '🔕 Clear' : '⚡ Twist'}
            </button>
          </div>
        </div>

        ${
          (state.allPods || []).length > 0
            ? `<div class="grid-3" style="margin-top:14px;">
                ${state.allPods
                  .map((pod) => {
                    const totalM = (pod.memberUids || []).length;
                    const loggedM = (pod.loggedUids || []).length;
                    const ready = pod.unlockOverride || loggedM >= totalM;
                    return `
                    <div class="mini-card" style="background:#fff;border-top:4px solid ${pod.solved ? 'var(--ok)' : 'var(--cyan)'};">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <strong>${esc(pod.hubBadge)} ${esc(pod.podName)}</strong>
                        <span class="badge ${pod.solved ? 'badge-ok' : ready ? 'badge-info' : 'badge-warn'}">
                          ${pod.solved ? '✓ Solved' : `${loggedM}/${totalM} Checked`}
                        </span>
                      </div>
                      <ul style="margin:6px 0;padding-left:18px;font-size:0.83rem;">
                        ${(pod.members || [])
                          .map((m) => {
                            const hasLogged = (pod.loggedUids || []).includes(m.uid);
                            return `<li>${hasLogged ? '✅' : '⏳'} <strong>${esc(m.displayName)}</strong> — <em>${esc(m.roleTitle)}</em></li>`;
                          })
                          .join('')}
                      </ul>
                      ${
                        pod.solved && pod.podDecision
                          ? `<div style="font-size:0.82rem;background:#ECFDF5;padding:6px 8px;border-radius:6px;color:#065F46;">
                              <strong>Team Plan:</strong> ${esc(jg.decisions[pod.podDecision.choiceIdx] || '')}
                            </div>`
                          : ''
                      }
                      ${
                        !ready
                          ? `<button class="btn ghost" style="margin-top:6px;padding:4px 9px;font-size:0.76rem;width:100%;" onclick="window.AIS.healPod('${esc(pod.podId)}')">
                              🩹 1-Click Unstick Team
                            </button>`
                          : ''
                      }
                    </div>
                  `;
                  })
                  .join('')}
              </div>`
            : ''
        }
      </div>
    `
    : '';

  const twistBannerHtml = room?.activeTwist
    ? `<div class="twist-alert">
        <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;">⚡ LIVE NEWS FROM YOUR TEACHER</div>
        <div style="font-size:0.98rem;margin-top:2px;">${esc(room.activeTwist.text)}</div>
      </div>`
    : '';

  // Student Assigned Live Team Card (Calm, step-by-step single smartphone card!)
  const myPod = state.myPod;
  if (myPod && state.user) {
    const uid = state.user.uid;
    const myPacket = (myPod.assignments || {})[uid] || jg.roles[0];
    const loggedUids = myPod.loggedUids || [];
    const iLogged = loggedUids.includes(uid);
    const allLogged = myPod.unlockOverride || (myPod.memberUids || []).every((id) => loggedUids.includes(id));
    const showArHint = !!state.localUi['jgar_' + ses.code];
    const showStretch = !!state.localUi['jgst_' + ses.code];

    if (room?.eyesUpLocked && !isTeacher) {
      return `
        ${twistBannerHtml}
        <div class="eyes-up-banner">
          <div class="kicker" style="color:#FDE68A;">👀 EYES UP &bull; SPEAK WITH YOUR TEAM</div>
          <h2 style="margin:8px 0;">Talk Face-to-Face With ${esc(myPod.podName)}</h2>
          <div style="text-align:left;max-width:540px;margin:12px auto;background:rgba(255,255,255,0.12);padding:14px;border-radius:12px;">
            <div style="font-weight:800;color:#FDE68A;margin-bottom:6px;">${esc(myPacket.badge)} — ${esc(myPacket.title)}</div>
            <ul style="margin:0 0 10px;padding-left:18px;font-size:0.95rem;">
              ${(myPacket.facts || []).map((f) => `<li style="margin-bottom:4px;">${esc(f)}</li>`).join('')}
            </ul>
            <div style="background:rgba(16,185,129,0.22);border:1px solid #6EE7B7;padding:10px 12px;border-radius:10px;font-size:0.95rem;">
              <strong>💬 Say to your team:</strong><br>"${esc(myPacket.spokenStarter)}"
            </div>
          </div>
          <div style="font-size:0.9rem;color:#BAE6FD;"><strong>📝 Together on A4 Paper:</strong> ${esc(jg.paperGoal)}</div>
        </div>
      `;
    }

    return `
      ${teacherJigsawHtml}
      ${twistBannerHtml}

      <div class="card" style="border-top:5px solid ${esc(myPacket.color || '#0284C7')};">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker">${esc(myPod.hubBadge)} &bull; ${esc(myPod.podName)}</div>
            <h2 style="margin:2px 0;font-size:1.2rem;">${myPod.isSoloMode ? '🎯' : '🤝'} ${esc(jg.title)}</h2>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            ${myPod.isSoloMode ? '<span class="badge badge-purple">1-on-1 Coaching Mode</span>' : ''}
            ${
              myPacket.arHint
                ? `<button class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleUiFlag('jgar_${ses.code}')">🌐 عربي</button>`
                : ''
            }
          </div>
        </div>

        <!-- Teammate Status Chips -->
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
          ${(myPod.members || [])
            .map((m) => {
              const ok = loggedUids.includes(m.uid);
              return `<span class="badge ${ok ? 'badge-ok' : 'badge-warn'}">${ok ? '✓' : '⏳'} ${esc(m.displayName)}</span>`;
            })
            .join('')}
        </div>

        <!-- Your Private Clue Card -->
        <div class="mini-card" style="background:#fff;margin-bottom:12px;">
          <span class="badge badge-info">${esc(myPacket.badge)}</span>
          <h3 style="margin:6px 0 6px;font-size:1.05rem;">👤 Your Clue: ${esc(myPacket.title)}</h3>
          <ul style="margin:0;padding-left:18px;line-height:1.55;">
            ${(myPacket.facts || []).map((f) => `<li style="margin-bottom:6px;">${decorateVocab(f)}</li>`).join('')}
            ${(myPod.mergedFacts || []).map((mf) => `<li style="margin-bottom:6px;color:var(--warn);font-weight:700;">${esc(mf)}</li>`).join('')}
          </ul>
          ${
            showArHint && myPacket.arHint
              ? `<div class="ar-rtl" style="background:#ECFDF5;padding:8px 10px;border-radius:8px;border:1px solid #A7F3D0;font-size:0.88rem;margin-top:8px;">${esc(myPacket.arHint)}</div>`
              : ''
          }
        </div>

        <!-- Big Easy Speech Box -->
        <div class="speech-box" style="margin-bottom:14px;">
          <strong>💬 ${myPod.isSoloMode ? 'Discuss Aloud With Your Instructor:' : 'Say Aloud to Your Team:'}</strong><br>
          "${esc(myPacket.spokenStarter)}"
        </div>

        <!-- Progressive Step A -> Step B (Zero Screen Clutter!) -->
        ${
          !iLogged
            ? `<div style="padding-top:10px;border-top:1px solid var(--bdr);">
                <div style="font-weight:800;font-size:0.94rem;margin-bottom:8px;color:var(--navy);">
                  👆 Step A: ${esc(myPacket.verifyPrompt)}
                </div>
                ${(myPacket.verifyOptions || [])
                  .map(
                    (vo, vi) => `
                  <button class="opt-btn" onclick="window.AIS.verifyMyJigsawStation(${vi})">
                    ${esc(vo)}
                  </button>
                `
                  )
                  .join('')}
              </div>`
            : !allLogged
              ? `<div style="padding:14px;background:#FFFBEB;border:1.5px dashed #F59E0B;border-radius:11px;text-align:center;font-size:0.92rem;color:#92400E;">
                  <strong>✅ Your Clue Is Checked! (${loggedUids.length} of ${(myPod.memberUids || []).length} teammates ready)</strong><br>
                  Listen to your teammates read their cards! When everyone taps Step A, your Team Plan unlocks here.
                </div>`
              : `<div style="padding-top:10px;border-top:1px solid var(--bdr);">
                  <div style="font-weight:800;font-size:0.96rem;margin-bottom:4px;color:var(--ok);">
                    🔓 Step B (Together): Tap Your Team's Best Plan
                  </div>
                  <div style="font-size:0.86rem;color:var(--muted);margin-bottom:10px;">
                    📝 Also draw 4 simple boxes on A4 paper: ${esc(jg.paperGoal)}
                  </div>
                  ${jg.decisions
                    .map((d, di) => {
                      const chosenIdx = myPod.podDecision?.choiceIdx;
                      let cls = 'opt-btn';
                      if (chosenIdx !== undefined) {
                        if (di === jg.bestDecision) cls += ' correct';
                        else if (di === chosenIdx) cls += ' wrong';
                      }
                      return `<button class="${cls}" onclick="window.AIS.submitPodConsensus(${di})"><strong>Plan ${di + 1}:</strong> ${esc(d)}</button>`;
                    })
                    .join('')}
                  ${
                    myPod.podDecision
                      ? `<div style="margin-top:10px;padding:11px 13px;border-radius:10px;background:#ECFDF5;border:1.5px solid #6EE7B7;font-size:0.9rem;color:#065F46;">
                          <strong>${myPod.podDecision.choiceIdx === jg.bestDecision ? '🎉 Great Team Choice!' : '💡 Check the Green Best Plan Above!'}</strong>
                          (Tapped by ${esc(myPod.decisionByName || 'Teammate')})
                        </div>`
                      : ''
                  }
                </div>`
        }

        ${
          myPacket.stretchTrap
            ? `<div style="margin-top:12px;">
                <button class="btn ghost" style="width:100%;font-size:0.82rem;padding:8px;" onclick="window.AIS.toggleUiFlag('jgst_${ses.code}')">
                  🌟 Finished Early? Open Bonus Question ${showStretch ? '▲' : '▼'}
                </button>
                ${
                  showStretch
                    ? `<div style="margin-top:6px;padding:10px 12px;background:#FFFBEB;border:1px solid #FDE68A;border-radius:9px;font-size:0.88rem;">
                        <strong>${esc(myPacket.stretchTrap)}</strong><br>
                        <button class="btn warn" style="margin-top:6px;padding:5px 10px;font-size:0.78rem;" onclick="window.AIS.toggleUiFlag('jgst_ans_${ses.code}')">Show Answer</button>
                        ${state.localUi['jgst_ans_' + ses.code] ? `<div style="margin-top:6px;color:#065F46;font-weight:700;">✓ ${esc(myPacket.stretchAns)}</div>` : ''}
                      </div>`
                    : ''
                }
              </div>`
            : ''
        }
      </div>

      <div style="text-align:right;margin-bottom:16px;">
        ${
          !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 4
            ? '<div class="badge badge-warn" style="padding:10px 14px;font-size:0.86rem;width:100%;justify-content:center;">👀 Finish your paper sketch — Step 4 opens when your teacher unlocks it</div>'
            : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'DELIVERABLE\')">Next: Step 4 (Exit Check) →</button>'
        }
      </div>
    `;
  }

  // Waiting for Teacher to Deal Cards OR Self-Study Open View
  if (room && !isTeacher) {
    return `
      ${twistBannerHtml}
      <div class="card accent-purple" style="text-align:center;padding:24px 16px;">
        <div class="kicker" style="color:var(--purple);">STEP 3 &bull; TEAM CARD</div>
        <h2 style="margin:6px 0;">🤝 Waiting for Your Team Card</h2>
        <p style="color:var(--muted);max-width:420px;margin:0 auto;">
          Your card appears here when your teacher taps <strong>Deal Teams</strong>.
        </p>
      </div>
    `;
  }

  const showOpenKey = !!state.localUi['jg_rev_' + sc];
  const showOpenTwist = !!state.localUi['jg_tw_' + sc];
  const soloDecPick = state.labState['jg_sdec_' + sc];

  return `
    ${teacherJigsawHtml}
    ${twistBannerHtml}
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <div>
          <div class="kicker">OPEN SIDE-BY-SIDE PAIR &amp; SOLO MISSION &bull; ${esc(getStageSlideRange(ses, 'JIGSAW'))}</div>
          <h2 style="margin:2px 0;font-size:1.18rem;">🤝 ${esc(jg.title)}</h2>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${jg.twist ? `<button type="button" class="btn warn" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleUiFlag('jg_tw_${esc(sc)}')">${showOpenTwist ? 'Hide Live Twist' : '⚡ Live Twist'}</button>` : ''}
          <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.resetJigsawLocal('${esc(sc)}')">↺ Reset</button>
          <button class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleUiFlag('jg_rev_${esc(sc)}')">
            ${showOpenKey ? 'Hide Key' : 'Show Key'}
          </button>
        </div>
      </div>
      <div style="padding:8px 12px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:8px;margin-bottom:10px;font-size:0.88rem;">
        <strong>🎯 Your Goal:</strong> ${esc(jg.mission)}<br>
        <strong>📝 Paper:</strong> ${esc(jg.paperGoal)}
      </div>
      ${
        showOpenTwist && jg.twist
          ? `<div style="margin-bottom:10px;padding:10px 12px;border-radius:9px;background:#FFFBEB;border:1.5px solid #F59E0B;font-size:0.88rem;font-weight:700;color:#92400E;">
              ⚡ ${esc(jg.twist)}
            </div>`
          : ''
      }
      <div class="grid-2" style="gap:10px;">
        ${jg.roles
          .map((r, ri) => {
            const vk = `jg_sver_${sc}_${ri}`;
            const vPick = state.labState[vk];
            return `
          <div class="mini-card" style="background:#fff;border-top:4px solid ${esc(r.color)};">
            <span class="badge badge-info">${esc(r.badge)}</span>
            <h3 style="margin:5px 0 6px;font-size:0.98rem;">${esc(r.title)}</h3>
            <ul style="margin:0;padding-left:16px;font-size:0.86rem;line-height:1.45;">
              ${r.facts.map((f) => `<li style="margin-bottom:3px;">${decorateVocab(f)}</li>`).join('')}
            </ul>
            ${
              r.spokenStarter
                ? `<div style="margin-top:7px;padding:5px 8px;background:#F0F9FF;border-radius:6px;font-size:0.82rem;color:#0369A1;font-weight:700;">
                    💬 Say: "${esc(r.spokenStarter)}"
                  </div>`
                : ''
            }
            ${
              Array.isArray(r.verifyOptions) && r.verifyOptions.length
                ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--bdr);">
                    <div style="font-size:0.82rem;font-weight:800;margin-bottom:5px;color:var(--navy);">👆 Quick Check: ${esc(r.verifyPrompt)}</div>
                    ${r.verifyOptions
                      .map((vo, vi) => {
                        let cls = 'opt-btn';
                        if (vPick !== undefined || showOpenKey) {
                          if (vi === r.verifyAns) cls += ' correct';
                          else if (vi === vPick) cls += ' wrong';
                        }
                        return `<button type="button" class="${cls}" style="padding:6px 9px;font-size:0.81rem;" onclick="window.AIS.tapLabChoice('${vk}', ${vi})"><strong>${String.fromCharCode(65 + vi)})</strong> ${esc(vo)}</button>`;
                      })
                      .join('')}
                  </div>`
                : ''
            }
          </div>
        `;
          })
          .join('')}
      </div>
      ${
        Array.isArray(jg.decisions) && jg.decisions.length
          ? `<div style="margin-top:12px;padding:12px;background:#F8FAFC;border:1px solid var(--bdr);border-radius:10px;">
              <div style="font-weight:800;font-size:0.92rem;margin-bottom:6px;color:var(--navy);">🔓 Final Decision — Pick the Strongest Safety Plan:</div>
              ${jg.decisions
                .map((d, di) => {
                  let cls = 'opt-btn';
                  if (soloDecPick !== undefined || showOpenKey) {
                    if (di === jg.bestDecision) cls += ' correct';
                    else if (di === soloDecPick) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" onclick="window.AIS.tapLabChoice('jg_sdec_${sc}', ${di})"><strong>Plan ${di + 1}:</strong> ${esc(d)}</button>`;
                })
                .join('')}
              ${
                soloDecPick !== undefined || showOpenKey
                  ? `<div style="margin-top:8px;font-size:0.86rem;font-weight:700;color:${soloDecPick === jg.bestDecision || showOpenKey ? '#065F46' : '#991B1B'};">
                      ${soloDecPick === jg.bestDecision || showOpenKey ? '✅ Best Plan:' : '❌ Check Best Plan:'} ${esc(jg.decisions[jg.bestDecision])}
                    </div>`
                  : ''
              }
            </div>`
          : ''
      }
    </div>
    <div style="text-align:right;margin-bottom:16px;">
      <button class="btn cyan lg" onclick="window.AIS.goPhase('DELIVERABLE')">Next: Step 4 (Exit Check) →</button>
    </div>
  `;
}

/**
 * STEP 4: Calm Smartphone Exit Check (Blank A4 Paper Sketch + 3 Tap Checks + Rule Tap + Optional Short Note)
 * Eliminates mandatory 40-word phone keyboard fatigue for A2-B1 learners!
 */
export function renderPhase4DeliverableHtml(state, ses) {
  if (!state.isTeacher && state.roomDoc?.eyesUpLocked && !state.roomDoc?.liveMixer?.active && !state.roomDoc?.liveCollab?.active) {
    return renderGlobalEyesUpCardHtml(ses, 'STEP 4 • SMARTBOARD FOCUS');
  }
  const sc = ses.code;
  const bp = ses.deliverable;
  const draft = state.ticketDrafts[sc] || '';
  const pickedRule = state.ticketRulePick[sc] || ses.liveJigsaw.decisions[0];
  const submitted = !!state.ticketSubmitted[sc];
  const checks = bp.selfChecks || bp.checkpoints || [
    'I drew my 4-step box sketch on blank A4 paper.',
    'My sketch shows the right smart tool and data step.',
    'My sketch includes a clear human safety check.'
  ];
  const checkedMap = state.labState['exit_chk_' + sc] || {};
  const checkedCount = [0, 1, 2].filter((i) => !!checkedMap[i]).length;
  const kwList = (bp.keywords || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);
  const showOptionalNote = !!state.localUi['opt_note_' + sc] || draft.length > 0;

  const pmObj =
    typeof ses.projectMilestone === 'string'
      ? { tag: `${sc} Milestone`, title: 'Practical Project Step (0T/20P)', instructions: ses.projectMilestone }
      : ses.projectMilestone;
  const milestoneBanner = pmObj
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">🏆 20-MARK PRACTICAL PROJECT (0T/20P) &bull; ${esc(pmObj.tag)}</div>
            <h2 style="margin:3px 0;font-size:1.15rem;">${esc(pmObj.title)}</h2>
            <p style="margin:0;font-size:0.9rem;color:var(--muted);">${esc(pmObj.instructions)}</p>
          </div>
          <button class="btn purple lg" onclick="window.AIS.switchMainTab('PROJECT')">
            🏗️ Open Project →
          </button>
        </div>
      </div>
    `
    : '';

  return `
    ${milestoneBanner}

    <div class="card accent-ok">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
        <div>
          <div class="kicker" style="color:var(--ok);">STEP 4 &bull; PAPER SKETCH &amp; QUICK EXIT CHECK</div>
          <h2 style="margin:4px 0;font-size:1.22rem;">✍️ ${esc(bp.title)}</h2>
        </div>
        ${submitted ? '<span class="badge badge-ok" style="font-size:0.86rem;padding:5px 11px;">✅ Done (+50 XP)</span>' : ''}
      </div>

      <div style="padding:11px 13px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:10px;font-size:0.92rem;margin:8px 0 14px;">
        <strong>🎯 Your Goal (On Blank A4 Paper First):</strong> ${decorateVocab(bp.prompt)}
      </div>

      <div style="font-weight:800;font-size:0.93rem;margin-bottom:8px;">
        1. Tap Each Box After Checking Your Paper Sketch (${checkedCount}/3):
      </div>
      ${checks
        .slice(0, 3)
        .map((cText, idx) => {
          const isOn = !!checkedMap[idx];
          return `
          <button class="check-tile ${isOn ? 'checked' : ''}" onclick="window.AIS.toggleExitCheck('${sc}', ${idx})">
            <span class="check-box-icon">${isOn ? '✓' : ''}</span>
            <span>${esc(cText)}</span>
          </button>
        `;
        })
        .join('')}

      <div style="font-weight:800;font-size:0.93rem;margin:14px 0 8px;">
        2. Tap the Best Smart Plan for Today's Lesson:
      </div>
      ${ses.liveJigsaw.decisions
        .map(
          (d) => `
        <button class="opt-btn ${pickedRule === d ? 'selected' : ''}" onclick="window.AIS.pickTicketRule('${sc}', ${JSON.stringify(d).replace(/"/g, '&quot;')})">
          ${pickedRule === d ? '🔘' : '⚪'} ${esc(d)}
        </button>
      `
        )
        .join('')}

      <div style="margin-top:12px;">
        <button class="btn ghost" style="width:100%;font-size:0.84rem;padding:8px 12px;" onclick="window.AIS.toggleUiFlag('opt_note_${sc}')">
          ✏️ ${showOptionalNote ? 'Hide Optional 1-Sentence Note ▲' : 'Optional: Add a 1-Sentence Note (Extra Exam Practice) ▼'}
        </button>
        ${
          showOptionalNote
            ? `<div style="margin-top:10px;padding:12px;background:#F8FAFC;border:1px solid var(--bdr);border-radius:10px;">
                ${
                  kwList.length
                    ? `<div style="margin-bottom:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                        <span style="font-size:0.8rem;color:var(--muted);font-weight:700;">Tap to add word:</span>
                        ${kwList
                          .map(
                            (kw) =>
                              `<button type="button" class="kw-chip" onclick="window.AIS.appendTicketKeyword('${sc}', '${esc(kw)}')">+ ${esc(kw)}</button>`
                          )
                          .join('')}
                      </div>`
                    : ''
                }
                <textarea id="exitNoteBox_${sc}" class="textarea" style="min-height:68px;" placeholder="Optional: Write 1 short plain-English sentence..." oninput="window.AIS.inputTicketText('${sc}', this.value)">${esc(draft)}</textarea>
              </div>`
            : ''
        }
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
        <button class="btn ok lg" onclick="window.AIS.submitWorkTicket('${sc}')">
          ${submitted ? '✅ Exit Check Saved (+50 XP)' : '✅ Finish Exit Check (+50 XP)'}
        </button>
        <button type="button" class="btn ghost" onclick="window.AIS.resetTicket('${esc(sc)}')">↺ Reset Check</button>
        ${
          state.isTeacher || submitted
            ? `<button class="btn ghost" onclick="window.AIS.toggleUiFlag('bp_mod_${sc}')">
                ${state.localUi['bp_mod_' + sc] ? 'Hide Example Answer' : '👁️ See Example Answer'}
              </button>`
            : ''
        }
      </div>

      ${
        state.localUi['bp_mod_' + sc]
          ? `<div style="margin-top:12px;padding:12px 14px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:10px;font-size:0.9rem;">
              <strong>Example Plain-English Answer:</strong><br>"${esc(bp.modelAnswer)}"
            </div>`
          : ''
      }
    </div>

    <div style="text-align:right;margin-bottom:16px;">
      ${
        !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 5
          ? '<div class="badge badge-warn" style="padding:10px 14px;font-size:0.86rem;width:100%;justify-content:center;">🎮 Get Ready! The 10-Round Class Game opens when your teacher starts it</div>'
          : '<button class="btn purple lg" onclick="window.AIS.goPhase(\'ARENA\')">Next: Step 5 (10-Round Class Game) →</button>'
      }
    </div>
  `;
}

/**
 * STEP 5: Once-a-Lesson 10-Round Live Class Game Show
 */
export function renderPhase5ArenaHtml(state, ses) {
  const room = state.roomDoc;
  const arena = room?.arena || null;
  const isTeacher = state.isTeacher;

  const selectedMode = arena?.mode || ses.recommendedArena || 'BLITZ';
  const modeMeta = ARENA_MODES[selectedMode] || ARENA_MODES.BLITZ;
  const roundTarget = room?.ramadanMode ? 8 : 10;

  const teacherControlsHtml = isTeacher && room
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">LIVE CLASS GAME HOST (${esc(ses.code)})</div>
            <h2 style="margin:2px 0;">🎮 10-Round Whole-Class Game Controls</h2>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${Object.values(ARENA_MODES)
              .map(
                (m) => `
              <button class="btn ${selectedMode === m.id ? 'purple' : 'ghost'}" style="font-size:0.8rem;padding:6px 11px;" onclick="window.AIS.selectArenaMode('${m.id}')">
                ${m.icon} ${esc(m.title)}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
        <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          ${
            !arena || arena.status === 'LOBBY' || arena.status === 'PODIUM'
              ? `<button class="btn ok lg" onclick="window.AIS.startArenaShowdown('${selectedMode}')">
                  🚀 Start ${esc(modeMeta.title)} (${roundTarget} Rounds)
                </button>`
              : ''
          }
          ${
            arena?.status === 'QUESTION'
              ? `<button class="btn warn lg" onclick="window.AIS.revealArenaRound()">
                  📊 Show Answer for Round ${(arena.qIndex || 0) + 1} (${state.currentRoundAnswerCount || 0} Answered)
                </button>`
              : ''
          }
          ${
            arena?.status === 'REVEAL'
              ? `<button class="btn cyan lg" onclick="window.AIS.nextArenaRound()">
                  ${arena.qIndex + 1 >= arena.totalQ ? '🏆 Show Final Winners!' : `▶ Next: Round ${arena.qIndex + 2} of ${arena.totalQ} →`}
                </button>`
              : ''
          }
        </div>
      </div>
    `
    : '';

  if (!room || !arena || arena.status === 'LOBBY') {
    const solo = state.soloArena;
    if (solo && solo.sessionCode === ses.code) {
      return renderSoloArenaPracticeHtml(solo, ses);
    }
    return `
      ${teacherControlsHtml}
      <div class="arena-stage" style="text-align:center;">
        <div class="kicker" style="color:#38BDF8;">LIVE 10-ROUND CLASS GAME</div>
        <h1 style="margin:8px 0;font-size:1.65rem;">${modeMeta.icon} ${esc(modeMeta.title)} (${esc(ses.code)})</h1>
        <p style="color:#CBD5E1;max-width:580px;margin:0 auto 18px;font-size:0.98rem;">
          ${esc(modeMeta.subtitle)}
        </p>
        ${
          room
            ? `<div style="padding:14px;background:rgba(255,255,255,0.1);border-radius:12px;display:inline-block;">
                🟢 Ready in Room <strong>${esc(room.roomCode)}</strong>! Watch the Smartboard — Round 1 starts when your teacher taps Start.
              </div>`
            : `<button class="btn ok lg" onclick="window.AIS.startSoloArena('${ses.code}', '${selectedMode}')">
                🎮 Play 10-Round Practice Game Now
              </button>`
        }
      </div>
    `;
  }

  // LIVE PODIUM VIEW
  if (arena.status === 'PODIUM') {
    const topPlayers = arena.leaderboardTop || [];
    const topPods = arena.podLeaderboard || [];
    const smallClass = (state.onlineStudents || []).length <= 3;
    const totalRounds = Number(arena.totalQ || 10);
    return `
      ${teacherControlsHtml}
      <div class="arena-stage" style="text-align:center;">
        <div class="kicker" style="color:#FDE68A;">🏁 ${esc(ses.code)} GAME FINISHED &bull; ${smallClass ? 'TARGET: ≥80% MASTERY' : `SCORE: ${arena.raidSla || 96}%`}</div>
        <h1 style="margin:6px 0 18px;font-size:1.75rem;">${smallClass ? '🎯 Mastery Check Complete!' : '🏆 Winning Teams &amp; Top 5 Players!'}</h1>
        ${
          smallClass
            ? `<div style="margin:-6px auto 16px;max-width:460px;padding:10px 14px;border-radius:10px;background:rgba(16,185,129,0.2);border:1px solid #34D399;font-size:0.9rem;font-weight:700;">
                Small-class goal: reach <strong>80%+ accuracy</strong> (≥${Math.ceil(totalRounds * 0.8)}/${totalRounds} right)!
              </div>`
            : ''
        }

        <div class="grid-2" style="text-align:left;">
          <div style="background:rgba(255,255,255,0.09);border-radius:14px;padding:15px;">
            <div class="kicker" style="color:#34D399;">🥇 TOP TEAMS (TEAM AVERAGE)</div>
            ${
              topPods.length === 0
                ? '<p style="color:#CBD5E1;">Great effort across the whole class!</p>'
                : topPods
                    .map(
                      (p, idx) => `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;margin-top:8px;background:rgba(255,255,255,${idx === 0 ? '0.18' : '0.07'});border-radius:10px;">
                      <strong>${idx === 0 ? '🏆' : `#${idx + 1}`} ${esc(p.hubBadge)} ${esc(p.podName)}</strong>
                      <span class="badge badge-ok">${p.avgScore} pts</span>
                    </div>
                  `
                    )
                    .join('')
            }
          </div>

          <div style="background:rgba(255,255,255,0.09);border-radius:14px;padding:15px;">
            <div class="kicker" style="color:#38BDF8;">⚡ TOP 5 PLAYERS</div>
            ${
              topPlayers.length === 0
                ? '<p style="color:#CBD5E1;">No answers recorded yet.</p>'
                : topPlayers
                    .map(
                      (p, idx) => `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;margin-top:8px;background:rgba(255,255,255,${idx === 0 ? '0.18' : '0.07'});border-radius:10px;">
                      <strong>${['🥇', '🥈', '🥉', '⭐', '⭐'][idx]} ${esc(p.displayName)}</strong>
                      <span class="badge badge-info">${p.score} pts (${p.correct}✓)</span>
                    </div>
                  `
                    )
                    .join('')
            }
          </div>
        </div>
      </div>
    `;
  }

  // LIVE QUESTION OR REVEAL VIEW
  const qPrompt = arena.questionPrompt || {};
  const qIdx = arena.qIndex || 0;
  const myTap = state.myArenaTaps[`${room.roomCode}_${qIdx}`];
  const rev = arena.status === 'REVEAL' ? arena.revealAnswer : null;

  return `
    ${teacherControlsHtml}
    <div class="arena-stage">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <span class="badge badge-info" style="font-size:0.84rem;padding:5px 11px;">
          ${modeMeta.icon} ROUND ${qIdx + 1} OF ${arena.totalQ || 10}
        </span>
        <div style="display:flex;gap:8px;align-items:center;">
          ${
            arena.mode === 'RAID'
              ? `<span class="badge ${(arena.raidSla || 80) >= 90 ? 'badge-ok' : 'badge-warn'}" style="font-size:0.84rem;padding:5px 10px;">🚛 Route: ${arena.raidSla || 80}%</span>`
              : ''
          }
          <span class="badge badge-warn" style="font-size:0.88rem;padding:5px 11px;" id="arenaCountdownPill">
            ${arena.roundOpen ? `⏱️ ${state.arenaSecondsLeft ?? 18}s` : '🔒 Closed'}
          </span>
        </div>
      </div>

      <div style="background:#fff;color:var(--navy);border-radius:14px;padding:16px 18px;margin-bottom:12px;">
        <div class="kicker">${esc(qPrompt.tag || 'LIVE QUESTION')}</div>
        <h2 style="margin:5px 0 0;font-size:1.18rem;line-height:1.38;">${esc(qPrompt.stem || '')}</h2>
      </div>

      <div class="arena-grid">
        ${(qPrompt.options || [])
          .map((opt, oi) => {
            let extraStyle = '';
            if (rev) {
              if (oi === rev.ans) extraStyle = 'outline:4px solid #34D399;opacity:1;';
              else extraStyle = 'opacity:0.36;';
            } else if (myTap !== undefined) {
              extraStyle = myTap === oi ? 'outline:4px solid #fff;opacity:1;' : 'opacity:0.42;';
            }
            const countBadge =
              rev && Array.isArray(rev.optionCounts)
                ? `<span style="margin-left:auto;background:rgba(0,0,0,0.35);padding:3px 9px;border-radius:999px;font-size:0.82rem;">${rev.optionCounts[oi] || 0}</span>`
                : '';
            return `
            <button class="arena-tile tile-${oi}" style="${extraStyle}" ${!arena.roundOpen || myTap !== undefined ? 'disabled' : ''} onclick="window.AIS.tapLiveArenaAnswer(${qIdx}, ${oi})">
              <span class="tile-shape">${TILE_SHAPES[oi]}</span>
              <span>${esc(opt)}</span>
              ${countBadge}
            </button>
          `;
          })
          .join('')}
      </div>

      ${
        myTap !== undefined && !rev
          ? `<div style="text-align:center;margin-top:14px;font-weight:800;color:#38BDF8;">
              ✅ Answer Saved! Watch the Smartboard...
            </div>`
          : ''
      }

      ${
        rev
          ? `<div style="margin-top:14px;padding:13px 15px;border-radius:12px;background:rgba(16,185,129,0.18);border:1px solid #34D399;">
              <div style="font-weight:800;color:#A7F3D0;margin-bottom:4px;">
                ${myTap !== undefined ? (myTap === rev.ans ? '🎉 Correct!' : '💡 Good Try — Check Why:') : `📊 Class Right: ${rev.correctCount}/${rev.totalAns}`}
              </div>
              <div style="font-size:0.94rem;">${esc(rev.rationale)}</div>
            </div>`
          : ''
      }
    </div>
  `;
}

function renderSoloArenaPracticeHtml(solo, ses) {
  if (solo.done) {
    return `
      <div class="arena-stage" style="text-align:center;">
        <div class="kicker" style="color:#34D399;">10-ROUND PRACTICE COMPLETE</div>
        <h1 style="margin:8px 0;">🏆 Score: ${solo.score} pts (${solo.correct}/${solo.deck.length} Right)</h1>
        <button class="btn ok lg" onclick="window.AIS.startSoloArena('${ses.code}', '${solo.mode}')">↻ Play Again</button>
      </div>
    `;
  }
  const cur = solo.deck[solo.idx];
  return `
    <div class="arena-stage">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span class="badge badge-info">ROUND ${solo.idx + 1} OF ${solo.deck.length}</span>
        <span class="badge badge-ok">${solo.score} pts (×${solo.streak})</span>
      </div>
      <div style="background:#fff;color:var(--navy);border-radius:14px;padding:16px 18px;">
        <div class="kicker">${esc(cur.tag)}</div>
        <h2 style="margin:6px 0 0;font-size:1.16rem;">${esc(cur.stem)}</h2>
      </div>
      <div class="arena-grid">
        ${cur.options
          .map((opt, oi) => {
            let st = '';
            if (solo.picked !== null) {
              st = oi === cur.ans ? 'outline:4px solid #34D399;opacity:1;' : oi === solo.picked ? 'outline:4px solid #EF4444;opacity:0.6;' : 'opacity:0.35;';
            }
            return `<button class="arena-tile tile-${oi}" style="${st}" ${solo.picked !== null ? 'disabled' : ''} onclick="window.AIS.tapSoloArena(${oi})">
              <span class="tile-shape">${TILE_SHAPES[oi]}</span><span>${esc(opt)}</span>
            </button>`;
          })
          .join('')}
      </div>
      ${
        solo.picked !== null
          ? `<div style="margin-top:14px;padding:12px 14px;background:rgba(255,255,255,0.12);border-radius:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div><strong>Why:</strong> ${esc(cur.rationale)}</div>
              <button class="btn ok" onclick="window.AIS.nextSoloArena()">Next Round →</button>
            </div>`
          : ''
      }
    </div>
  `;
}

/**
 * Render Extra Mini-Games View (3 Fast 60s Logistics Games)
 */
export function renderLiveMixerOverlayHtml(state, ses) {
  const mixer = state.roomDoc?.liveMixer;
  if (!mixer || !mixer.active) return '';
  const uid = state.user?.uid || '';

  if (state.isTeacher) {
    let body = '';
    if (mixer.mode === 'SPEED_PAIRS') {
      const doneSet = new Set(mixer.doneUids || []);
      body = `
        <div class="grid-3" style="gap:8px;margin-top:8px;">
          ${(mixer.pairsSummary || []).map((p) => `
            <div class="mini-card" style="background:#fff;border-left:4px solid var(--ok);">
              <div style="font-weight:800;font-size:0.86rem;">Pair #${p.pairNum}: ${esc((p.names || []).join(' + '))}</div>
              <div style="font-size:0.78rem;color:var(--muted);">Codes: ${esc((p.codes || []).join(' / '))}</div>
              <div style="font-size:0.8rem;margin-top:3px;">${esc(p.prompt || '')}</div>
            </div>
          `).join('')}
        </div>
        <div style="margin-top:8px;font-size:0.82rem;color:#065F46;font-weight:700;">✅ Finished talking: ${doneSet.size} student(s)</div>
      `;
    } else if (mixer.mode === 'HALF_MATCH') {
      body = mixer.isSoloMode && mixer.instructorHalf
        ? `<div style="margin-top:8px;padding:12px;background:#F0F9FF;border:2px solid var(--cyan);border-radius:10px;">
            <div style="font-size:0.78rem;font-weight:800;color:#0369A1;">🎯 SOLO 1-ON-1 MODE &bull; YOUR CODE: <strong>T1</strong></div>
            <div style="font-size:1.05rem;font-weight:800;margin-top:4px;">Read this matching half aloud: "${esc(mixer.instructorHalf)}"</div>
          </div>`
        : `<div style="margin-top:6px;font-size:0.9rem;color:#0F172A;">Students are walking around reading their half-sentence aloud to find their matching classmate! <strong>Matched so far: ${(mixer.matchedUids || []).length}</strong></div>`;
    } else if (mixer.mode === 'BINGO') {
      body = `<div style="margin-top:6px;font-size:0.9rem;color:#0F172A;">${mixer.smallClassMode ? 'Small-class mode ON: students may ask peers or you (Instructor Code: <strong>T1</strong>) and reuse codes across boxes.' : 'Students are talking to 4 different classmates to unlock their 2×2 Bingo grid!'} <strong>BINGO completed: ${(mixer.bingoUids || []).length}</strong></div>`;
    } else if (mixer.mode === 'WORD_BOMB') {
      body = `<div style="margin-top:8px;padding:12px;background:#FFFBEB;border:2px solid #F59E0B;border-radius:10px;font-size:1.15rem;font-weight:900;color:#92400E;text-align:center;">🔥 ${esc(mixer.prompt || '')}</div>`;
    }
    return `
      <div class="card accent-ok" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <div class="kicker" style="color:var(--ok);">🎲 LIVE CLASS MIXER ACTIVE &bull; ROUND ${mixer.round || 1}</div>
            <strong style="font-size:1.05rem;">${esc(mixer.mode.replace('_', ' '))}</strong>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn cyan" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.startLiveMixer('${esc(mixer.mode)}')">🔀 Next Round</button>
            <button type="button" class="btn err" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.stopLiveMixer()">⏹ End Mixer</button>
          </div>
        </div>
        ${body}
      </div>
    `;
  }

  // STUDENT VIEW
  const me = mixer.assignments?.[uid] || null;
  if (mixer.mode === 'WORD_BOMB') {
    return `
      <div class="card accent-warn" style="text-align:center;margin-bottom:14px;">
        <div class="kicker" style="color:var(--warn);">🔥 LIVE 15-SECOND WORD BOMB</div>
        <h2 style="margin:6px 0;font-size:1.25rem;">${esc(mixer.prompt || '')}</h2>
        <div style="font-size:0.88rem;color:var(--muted);">Say your answer aloud to your partner BEFORE the timer runs out!</div>
      </div>
    `;
  }
  if (!me) {
    return `
      <div class="card accent-ok" style="margin-bottom:14px;text-align:center;">
        <strong>🎲 Live ${esc(mixer.mode.replace('_', ' '))} is running!</strong>
        <div style="font-size:0.86rem;color:var(--muted);margin-top:4px;">Ask your teacher to tap Next Round so your phone joins!</div>
      </div>
    `;
  }

  if (mixer.mode === 'SPEED_PAIRS') {
    const isDone = (mixer.doneUids || []).includes(uid);
    return `
      <div class="card accent-ok" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="kicker" style="color:var(--ok);">🔀 SPEED-TALK MIXER &bull; ROUND ${mixer.round || 1}</span>
          <span class="badge badge-info">My Code: <strong>${esc(me.myCode)}</strong></span>
        </div>
        <h2 style="margin:6px 0 4px;font-size:1.22rem;">Find: ${esc((me.partnerNames || []).join(' & '))}</h2>
        <div style="font-size:0.84rem;color:var(--muted);margin-bottom:10px;">Partner Code: <strong>${esc((me.partnerCodes || []).join(' / '))}</strong> &bull; ${esc(me.role)}</div>
        <div style="padding:12px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:8px;font-weight:700;font-size:0.96rem;">
          ${esc(me.prompt)}
        </div>
        <div style="font-size:0.84rem;color:var(--muted);margin-top:6px;">${esc(me.followUp || '')}</div>
        <button type="button" class="btn ${isDone ? 'ghost' : 'ok'}" style="width:100%;margin-top:10px;" ${isDone ? 'disabled' : ''} onclick="window.AIS.markMixerPairDone()">
          ${isDone ? '✅ Done! Waiting for next round...' : '✓ We Talked!'}
        </button>
      </div>
    `;
  }

  if (mixer.mode === 'HALF_MATCH') {
    const matched = (mixer.matchedUids || []).includes(uid) || !!state.mixerLocal?.halfMatched;
    return `
      <div class="card accent-cyan" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="kicker">🧩 FIND YOUR MISSING HALF</span>
          <span class="badge badge-info">My Code: <strong>${esc(me.myCode)}</strong></span>
        </div>
        <p style="margin:6px 0;font-size:0.86rem;color:var(--muted);">Walk around and <strong>read your part aloud</strong> (do not show your phone!):</p>
        <div style="padding:14px;background:#F8FAFC;border:2px solid var(--cyan);border-radius:10px;font-size:1.08rem;font-weight:800;text-align:center;">
          "${esc(me.text)}"
        </div>
        ${
          matched
            ? `<div style="margin-top:10px;padding:10px;background:#ECFDF5;border-radius:8px;color:#065F46;font-weight:800;">✅ Match Found! "${esc(me.fullSentence)}"</div>`
            : `<div style="display:flex;gap:8px;margin-top:10px;">
                <input id="halfPartnerCodeInput" class="input" maxlength="2" placeholder="Partner 2-letter code" style="text-transform:uppercase;font-weight:800;text-align:center;flex:1;" />
                <button type="button" class="btn ok" onclick="window.AIS.verifyHalfMatchCode()">Check Match</button>
              </div>
              ${state.mixerLocal?.halfErr ? `<div style="margin-top:6px;font-size:0.82rem;color:var(--err);font-weight:700;">${esc(state.mixerLocal.halfErr)}</div>` : ''}`
        }
      </div>
    `;
  }

  // BINGO (2x2 Find Someone Who)
  const solvedCells = state.mixerLocal?.bingoCells || {};
  const doneCount = Object.keys(solvedCells).length;
  return `
    <div class="card accent-purple" style="margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
        <span class="kicker" style="color:var(--purple);">🕵️ FIND SOMEONE WHO (${doneCount}/4)</span>
        <span class="badge badge-purple">My Code: <strong>${esc(me.myCode)}</strong></span>
      </div>
      <p style="margin:6px 0 10px;font-size:0.84rem;color:var(--muted);">${mixer.smallClassMode ? 'Small-class mode: ask a classmate or your instructor (Code: <strong>T1</strong>). You can reuse a code to finish all 4 boxes:' : 'Ask a classmate in English. Type their 2-letter code to unlock each box:'}</p>
      <div class="grid-2" style="gap:8px;">
        ${(me.cells || []).map((cellText, ci) => {
          const hitName = solvedCells[ci];
          return `
            <div class="mini-card" style="background:${hitName ? '#ECFDF5' : '#fff'};border-color:${hitName ? '#6EE7B7' : 'var(--bdr)'};">
              <div style="font-size:0.86rem;font-weight:700;margin-bottom:6px;">${esc(cellText)}</div>
              ${
                hitName
                  ? `<span class="badge badge-ok">✓ ${esc(hitName)}</span>`
                  : `<div style="display:flex;gap:4px;">
                      <input id="bingoCode_${ci}" class="input" maxlength="2" placeholder="Code" style="padding:4px 6px;font-size:0.82rem;text-transform:uppercase;text-align:center;width:64px;" />
                      <button type="button" class="btn purple" style="padding:4px 8px;font-size:0.78rem;" onclick="window.AIS.verifyBingoCellCode(${ci})">OK</button>
                    </div>`
              }
            </div>
          `;
        }).join('')}
      </div>
      ${state.mixerLocal?.bingoErr ? `<div style="margin-top:6px;font-size:0.82rem;color:var(--err);font-weight:700;">${esc(state.mixerLocal.bingoErr)}</div>` : ''}
      ${doneCount >= 4 ? `<div style="margin-top:10px;padding:8px;background:#ECFDF5;border-radius:8px;color:#065F46;font-weight:900;text-align:center;">🎉 BINGO! You spoke to 4 classmates!</div>` : ''}
    </div>
  `;
}

/**
 * Render Extra Mini-Games View (Course-aware: ENG101 Wind-Down Arcade or AIS215 Ops Arcade)
 */
export function renderArcadeHtml(state) {
  const curObj = getCurriculum() || {};
  const curCode = curObj.courseCode || 'AIS215';
  const arc = state.arcade;

  // FTO211 Unique Freight Transport Wind-Down Arcade
  if (curObj.arcade?.ftoArcade) {
    const fa = curObj.arcade.ftoArcade;
    let stageHtml = '';
    if (arc.active === 'cargo') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      const modes = ['🚛 Road', '🚆 Rail', '🚢 Sea', '✈️ Air'];
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>🚢 Cargo Match Complete — ${arc.score} pts!</h2><button class="btn ok" onclick="window.AIS.startFtoArcade('cargo')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} pts (×${arc.streak})</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;margin-bottom:12px;font-size:1.08rem;font-weight:800;">
              ${esc(card.cargo || '')}<div style="font-size:0.86rem;color:var(--muted);margin-top:4px;">${esc(card.clue || '')}</div>
            </div>
            <div class="grid-2" style="gap:8px;">
              ${modes.map((m, mi) => `<button class="btn cyan lg" onclick="window.AIS.ftoArcadeAction('cargo_pick', ${mi})">${m}</button>`).join('')}
            </div>
            ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
          </div>`;
    } else if (arc.active === 'customs') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage" style="text-align:center;">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
            <span>⭐ ${arc.score} cleared (×${arc.streak})</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <div style="background:#FFFDF7;color:#0F172A;padding:16px;border-radius:12px;border:2px dashed #D97706;margin-bottom:12px;text-align:left;">
            <div style="font-size:0.75rem;font-weight:800;color:#92400E;">CUSTOMS FILE CHECK</div>
            <div style="font-size:1.06rem;font-weight:800;margin-top:4px;">${esc(card.doc || '')}</div>
          </div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn ok lg" onclick="window.AIS.ftoArcadeAction('customs_pick', true)">✅ Clear Cargo</button>
            <button class="btn err lg" onclick="window.AIS.ftoArcadeAction('customs_pick', false)">🛑 Hold at Port</button>
          </div>
          ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
        </div>`;
    } else if (arc.active === 'quote') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} won</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 10px;">💰 ${esc(card.brief || '')}</h3>
          <div class="grid-2" style="gap:8px;">
            ${(card.options || []).map((opt, oi) => {
              let cls = 'btn ghost lg';
              if (arc.picked !== null) {
                if (oi === card.best) cls = 'btn ok lg';
                else if (oi === arc.picked) cls = 'btn err lg';
              }
              return `<button class="${cls}" style="text-align:left;justify-content:flex-start;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.ftoArcadeAction('quote_pick', ${oi})">${oi === 0 ? 'Quote A' : 'Quote B'}: ${esc(opt)}</button>`;
            }).join('')}
          </div>
          ${arc.picked !== null ? `<div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.ftoArcadeAction('quote_next')">Next Deal →</button></div>` : ''}
        </div>`;
    }
    return `
      <div class="card hero" style="padding:16px 18px;">
        <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} Freight Ops Games</h1>
      </div>
      <div class="grid-3" style="margin-bottom:16px;gap:10px;">
        <div class="card accent-cyan" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🚢 Cargo Match Blitz</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Pick Road, Rail, Sea, or Air fast!</p>
          <button class="btn cyan" onclick="window.AIS.startFtoArcade('cargo')">Play (45s)</button>
        </div>
        <div class="card accent-warn" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">📋 Customs Stamp</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Clear valid files or Hold at Port!</p>
          <button class="btn warn" onclick="window.AIS.startFtoArcade('customs')">Play</button>
        </div>
        <div class="card accent-ok" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">💰 Freight Quote Duel</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Compare Quote A vs. Quote B.</p>
          <button class="btn ok" onclick="window.AIS.startFtoArcade('quote')">Play</button>
        </div>
      </div>
      ${stageHtml}
    `;
  }

  // RLO214 Unique Robotics Wind-Down Arcade
  if (curObj.arcade?.rloArcade) {
    let stageHtml = '';
    if (arc.active === 'bot') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      const bots = ['AGV', 'AMR', 'AS/RS', 'Drone'];
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>🦾 Bot Match Done — ${arc.score} pts!</h2><button class="btn ok" onclick="window.AIS.startRloArcade('bot')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} pts (×${arc.streak})</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;margin-bottom:12px;font-size:1.06rem;font-weight:800;">
              ${esc(card.task || '')}
            </div>
            <div class="grid-2" style="gap:8px;">
              ${bots.map((b, bi) => `<button class="btn purple lg" onclick="window.AIS.rloArcadeAction('bot_pick', ${bi})">🤖 ${b}</button>`).join('')}
            </div>
            ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
          </div>`;
    } else if (arc.active === 'interlock') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>🛑 Interlock Check Done — ${arc.score} pts!</h2><button class="btn ok" onclick="window.AIS.startRloArcade('interlock')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} pts (×${arc.streak})</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;margin-bottom:12px;font-size:1.08rem;font-weight:800;">
              "${esc(card.event || '')}"
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn ok lg" onclick="window.AIS.rloArcadeAction('int_pick', true)">✅ Safe Move</button>
              <button class="btn err lg" onclick="window.AIS.rloArcadeAction('int_pick', false)">🔴 Hit E-Stop</button>
            </div>
            ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
          </div>`;
    } else if (arc.active === 'fault') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} fixed</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 10px;">📡 ${esc(card.fault || '')}</h3>
          ${(card.options || []).map((opt, oi) => {
            let cls = 'btn ghost lg';
            if (arc.picked !== null) {
              if (oi === card.best) cls = 'btn ok lg';
              else if (oi === arc.picked) cls = 'btn err lg';
            }
            return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.rloArcadeAction('fault_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
          }).join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.rloArcadeAction('fault_next')">Next Fault →</button></div>` : ''}
        </div>`;
    }
    return `
      <div class="card hero" style="padding:16px 18px;">
        <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} Robotics Floor Games</h1>
      </div>
      <div class="grid-3" style="margin-bottom:16px;gap:10px;">
        <div class="card accent-purple" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🦾 Pick the Right Bot</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Match AGV, AMR, AS/RS, or Drone fast!</p>
          <button class="btn purple" onclick="window.AIS.startRloArcade('bot')">Play (45s)</button>
        </div>
        <div class="card accent-warn" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🛑 Forklift &amp; Crane Interlock</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Safe Move or Hit E-Stop fast!</p>
          <button class="btn warn" onclick="window.AIS.startRloArcade('interlock')">Play (45s)</button>
        </div>
        <div class="card accent-cyan" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">📡 RFID &amp; Fault Hunter</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Pick the 1-step robotics fix.</p>
          <button class="btn cyan" onclick="window.AIS.startRloArcade('fault')">Play</button>
        </div>
      </div>
      ${stageHtml}
    `;
  }

  // SCM215 Unique Supply Chain Strategy Wind-Down Arcade
  if (curObj.arcade?.scmArcade) {
    let stageHtml = '';
    if (arc.active === 'scor') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      const stages = ['Plan', 'Source', 'Make', 'Deliver', 'Return'];
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>🔄 SCOR Sprint Done — ${arc.score} pts!</h2><button class="btn ok" onclick="window.AIS.startScmArcade('scor')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} pts (×${arc.streak})</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;margin-bottom:12px;font-size:1.06rem;font-weight:800;">
              ${esc(card.action || '')}
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
              ${stages.map((st, si) => `<button class="btn cyan" style="flex:1 1 88px;" onclick="window.AIS.scmArcadeAction('scor_pick', ${si})">${st}</button>`).join('')}
            </div>
            ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
          </div>`;
    } else if (arc.active === 'waste') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} fixed</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 10px;">🧹 ${esc(card.scene || '')}</h3>
          ${(card.options || []).map((opt, oi) => {
            let cls = 'btn ghost lg';
            if (arc.picked !== null) {
              if (oi === card.best) cls = 'btn ok lg';
              else if (oi === arc.picked) cls = 'btn err lg';
            }
            return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.scmArcadeAction('waste_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
          }).join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.scmArcadeAction('waste_next')">Next →</button></div>` : ''}
        </div>`;
    } else if (arc.active === 'esg') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} balanced</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 10px;">🌍 ${esc(card.pitch || '')}</h3>
          ${(card.options || []).map((opt, oi) => {
            let cls = 'btn ghost lg';
            if (arc.picked !== null) {
              if (oi === card.best) cls = 'btn ok lg';
              else if (oi === arc.picked) cls = 'btn err lg';
            }
            return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.scmArcadeAction('esg_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
          }).join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn ok" onclick="window.AIS.scmArcadeAction('esg_next')">Next Pitch →</button></div>` : ''}
        </div>`;
    }
    return `
      <div class="card hero" style="padding:16px 18px;">
        <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} Supply Chain Strategy Games</h1>
      </div>
      <div class="grid-3" style="margin-bottom:16px;gap:10px;">
        <div class="card accent-teal" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🔄 SCOR Sprint</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Sort actions into Plan, Source, Make, Deliver, Return!</p>
          <button class="btn cyan" onclick="window.AIS.startScmArcade('scor')">Play (45s)</button>
        </div>
        <div class="card accent-warn" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🧹 Kill the Lean Waste</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Spot the exact TIMWOODS waste!</p>
          <button class="btn warn" onclick="window.AIS.startScmArcade('waste')">Play</button>
        </div>
        <div class="card accent-ok" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🌍 Vision 2030 ESG Pitch</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Balance Profit, Planet, and People.</p>
          <button class="btn ok" onclick="window.AIS.startScmArcade('esg')">Play</button>
        </div>
      </div>
      ${stageHtml}
    `;
  }

  // HSE215 Unique HSE Control Room Wind-Down Arcade
  if (curObj.arcade?.hseArcade) {
    let stageHtml = '';
    if (arc.active === 'ptwgate') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>📋 PTW Gate Done — ${arc.score} pts!</h2><button class="btn ok" onclick="window.AIS.startHseArcade('ptwgate')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} pts (×${arc.streak})</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;margin-bottom:12px;font-size:1.04rem;font-weight:800;">
              ${esc(card.job || '')}
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn ok lg" onclick="window.AIS.hseArcadeAction('ptw_pick', true)">✅ Approve Work</button>
              <button class="btn err lg" onclick="window.AIS.hseArcadeAction('ptw_pick', false)">🛑 Hold — Fix First</button>
            </div>
            ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
          </div>`;
    } else if (arc.active === 'kpi') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} right</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 10px;">📊 ${esc(card.prompt || '')}</h3>
          ${(card.options || []).map((opt, oi) => {
            let cls = 'btn ghost lg';
            if (arc.picked !== null) {
              if (oi === card.best) cls = 'btn ok lg';
              else if (oi === arc.picked) cls = 'btn err lg';
            }
            return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.hseArcadeAction('kpi_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
          }).join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.hseArcadeAction('kpi_next')">Next →</button></div>` : ''}
        </div>`;
    } else if (arc.active === 'ecospill') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} handled</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 10px;">🌿 ${esc(card.incident || '')}</h3>
          ${(card.options || []).map((opt, oi) => {
            let cls = 'btn ghost lg';
            if (arc.picked !== null) {
              if (oi === card.best) cls = 'btn ok lg';
              else if (oi === arc.picked) cls = 'btn err lg';
            }
            return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.hseArcadeAction('eco_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
          }).join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn ok" onclick="window.AIS.hseArcadeAction('eco_next')">Next Incident →</button></div>` : ''}
        </div>`;
    }
    return `
      <div class="card hero" style="padding:16px 18px;">
        <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} HSE Control Room Games</h1>
      </div>
      <div class="grid-3" style="margin-bottom:16px;gap:10px;">
        <div class="card accent-warn" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">📋 PTW Gate Rush</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Approve safe jobs or Hold unsafe requests fast!</p>
          <button class="btn warn" onclick="window.AIS.startHseArcade('ptwgate')">Play (45s)</button>
        </div>
        <div class="card accent-cyan" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">📊 KPI &amp; Audit Triager</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Spot the right LTIR, TRIR, ISO, or RCA call!</p>
          <button class="btn cyan" onclick="window.AIS.startHseArcade('kpi')">Play</button>
        </div>
        <div class="card accent-ok" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🌿 Eco-Spill &amp; Fire Drill</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Stop chemical spills, electrical &amp; fire risks!</p>
          <button class="btn ok" onclick="window.AIS.startHseArcade('ecospill')">Play</button>
        </div>
      </div>
      ${stageHtml}
    `;
  }

  // OHS113 Unique Safety Inspector Wind-Down Arcade!
  if (curObj.arcade?.stopWorkCards) {
    let stageHtml = '';
    if (arc.active === 'stopwork') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>🛑 Inspection Complete — ${arc.score} pts!</h2><button class="btn ok" onclick="window.AIS.startOhsArcade('stopwork')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} pts (×${arc.streak})</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:18px;border-radius:12px;margin-bottom:12px;font-size:1.12rem;font-weight:800;">
              "${esc(card.stmt || '')}"
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn ok lg" onclick="window.AIS.ohsArcadeAction('sw_pick', true)">✅ Safe to Work</button>
              <button class="btn err lg" onclick="window.AIS.ohsArcadeAction('sw_pick', false)">🛑 STOP WORK!</button>
            </div>
            ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
          </div>`;
    } else if (arc.active === 'crisis') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} handled</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 12px;">🚨 ${esc(card.crisis || 'Warehouse emergency:')}</h3>
          ${(card.options || [])
            .map((opt, oi) => {
              let cls = 'btn ghost lg';
              if (arc.picked !== null) {
                if (oi === card.best) cls = 'btn ok lg';
                else if (oi === arc.picked) cls = 'btn err lg';
              }
              return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.ohsArcadeAction('cr_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
            })
            .join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.ohsArcadeAction('cr_next')">Next Emergency →</button></div>` : ''}
        </div>`;
    } else if (arc.active === 'gear') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} matched</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 12px;">🦺 Hazard: ${esc(card.hazard || '')}</h3>
          ${(card.options || [])
            .map((opt, oi) => {
              let cls = 'btn ghost lg';
              if (arc.picked !== null) {
                if (oi === card.best) cls = 'btn ok lg';
                else if (oi === arc.picked) cls = 'btn err lg';
              }
              return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.ohsArcadeAction('gr_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
            })
            .join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.ohsArcadeAction('gr_next')">Next Hazard →</button></div>` : ''}
        </div>`;
    }
    return `
      <div class="card hero" style="padding:16px 18px;">
        <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} Safety Inspector Games</h1>
      </div>
      <div class="grid-3" style="margin-bottom:16px;gap:10px;">
        <div class="card accent-warn" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🛑 Safe or STOP WORK?</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Spot safe vs. dangerous actions fast!</p>
          <button class="btn warn" onclick="window.AIS.startOhsArcade('stopwork')">Play (45s)</button>
        </div>
        <div class="card accent-cyan" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🧯 Emergency First Move</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Pick the safest first action in a crisis.</p>
          <button class="btn cyan" onclick="window.AIS.startOhsArcade('crisis')">Play</button>
        </div>
        <div class="card accent-ok" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🦺 Gear &amp; Control Match</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Match the right PPE or fire tool.</p>
          <button class="btn ok" onclick="window.AIS.startOhsArcade('gear')">Play</button>
        </div>
      </div>
      ${stageHtml}
    `;
  }

  // SSK103 Unique People-Skills Wind-Down Arcade!
  if (curObj.arcade?.vibeFlags) {
    let stageHtml = '';
    if (arc.active === 'flags') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>🚦 Flag Round Done — ${arc.score} pts!</h2><button class="btn ok" onclick="window.AIS.startSskArcade('flags')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} pts (×${arc.streak})</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:18px;border-radius:12px;margin-bottom:12px;font-size:1.12rem;font-weight:800;">
              "${esc(card.stmt || '')}"
            </div>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
              <button class="btn ok lg" onclick="window.AIS.sskArcadeAction('flag_pick', true)">🟢 Green Habit</button>
              <button class="btn err lg" onclick="window.AIS.sskArcadeAction('flag_pick', false)">🔴 Red Flag</button>
            </div>
            ${arc.msg ? `<div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg)}</div>` : ''}
          </div>`;
    } else if (arc.active === 'drama') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} fixed</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 12px;">${esc(card.badQuote || 'Tough workplace moment:')}</h3>
          ${(card.options || [])
            .map((opt, oi) => {
              let cls = 'btn ghost lg';
              if (arc.picked !== null) {
                if (oi === card.best) cls = 'btn ok lg';
                else if (oi === arc.picked) cls = 'btn err lg';
              }
              return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.sskArcadeAction('drama_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
            })
            .join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.sskArcadeAction('drama_next')">Next →</button></div>` : ''}
        </div>`;
    } else if (arc.active === 'hotseat') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage" style="text-align:center;">
          <div style="font-size:2rem;font-weight:900;color:${arc.time <= 4 ? '#FCA5A5' : '#FDE68A'};">⚡ <span id="arcTimerSpan">${arc.time}s</span></div>
          <div style="background:#fff;color:var(--navy);padding:18px;border-radius:12px;margin:12px 0;font-size:1.18rem;font-weight:800;">
            ${esc(card.prompt || '')}
          </div>
          <button class="btn ok lg" onclick="window.AIS.sskArcadeAction('hot_next')">Next Hot Seat →</button>
        </div>`;
    }
    return `
      <div class="card hero" style="padding:16px 18px;">
        <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} People Wind-Down Games</h1>
      </div>
      <div class="grid-3" style="margin-bottom:16px;gap:10px;">
        <div class="card accent-ok" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🚦 Red Flag / Green Flag</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Spot pro habits vs. bad habits fast!</p>
          <button class="btn ok" onclick="window.AIS.startSskArcade('flags')">Play (45s)</button>
        </div>
        <div class="card accent-purple" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🎭 Fix the Bad Reply</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Pick the calm, smart response.</p>
          <button class="btn purple" onclick="window.AIS.startSskArcade('drama')">Play</button>
        </div>
        <div class="card accent-warn" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">⚡ 15s Hot Seat</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Quick partner speaking challenge!</p>
          <button class="btn warn" onclick="window.AIS.startSskArcade('hotseat')">Play (15s)</button>
        </div>
      </div>
      ${stageHtml}
    `;
  }

  // ENG101/ENG201 Fun English Wind-Down Arcade!
  if (curObj.arcade?.tabooCards) {
    let stageHtml = '';
    if (arc.active === 'taboo') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = arc.over
        ? `<div class="arena-stage" style="text-align:center;"><h2>🎉 Taboo Round Done — ${arc.score} guessed!</h2><button class="btn ok" onclick="window.AIS.startEngArcade('taboo')">Play Again</button></div>`
        : `<div class="arena-stage" style="text-align:center;">
            <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
              <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
              <span>⭐ ${arc.score} guessed</span>
              <span class="badge badge-info">${esc(card.s || '')}</span>
            </div>
            <div style="background:#fff;color:var(--navy);padding:18px;border-radius:12px;margin-bottom:12px;">
              <div style="font-size:0.78rem;color:var(--muted);font-weight:700;">DESCRIBE THIS WORD:</div>
              <div style="font-size:1.65rem;font-weight:900;margin:6px 0;">${esc(card.word || '')}</div>
              <div style="color:#991B1B;font-weight:800;font-size:0.9rem;">🚫 Do NOT say: ${esc((card.forbidden || []).join(' • '))}</div>
              ${arc.showHint ? `<div style="margin-top:8px;color:#0369A1;font-size:0.86rem;" dir="rtl">${esc(card.ar || card.hint || '')}</div>` : ''}
            </div>
            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button class="btn ok lg" onclick="window.AIS.engArcadeAction('taboo_hit')">✓ Partner Guessed!</button>
              <button class="btn ghost" onclick="window.AIS.engArcadeAction('taboo_hint')">🌐 Arabic Hint</button>
              <button class="btn warn" onclick="window.AIS.engArcadeAction('taboo_skip')">Skip →</button>
            </div>
          </div>`;
    } else if (arc.active === 'bomb') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage" style="text-align:center;">
          <div style="font-size:2rem;font-weight:900;color:${arc.time <= 4 ? '#FCA5A5' : '#FDE68A'};">🔥 <span id="arcTimerSpan">${arc.time}s</span></div>
          <div style="background:#fff;color:var(--navy);padding:18px;border-radius:12px;margin:12px 0;font-size:1.2rem;font-weight:800;">
            ${esc(card.prompt || '')}
          </div>
          <button class="btn ok lg" onclick="window.AIS.engArcadeAction('bomb_next')">⚡ Answered! Pass Bomb →</button>
        </div>`;
    } else if (arc.active === 'scramble') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      const word = String(card.word || 'SHIFT');
      const letters = arc.letters || [];
      const built = (arc.builtIdx || []).map((i) => letters[i]).join('');
      const solved = built === word;
      stageHtml = `<div class="arena-stage" style="text-align:center;">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:10px;">
            <span>⭐ ${arc.score} solved</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;margin-bottom:12px;">
            <div style="font-size:0.86rem;color:var(--muted);margin-bottom:6px;">${esc(card.hint || '')}</div>
            ${arc.showHint && card.ar ? `<div dir="rtl" style="font-size:0.95rem;color:#0369A1;font-weight:700;margin-bottom:6px;">${esc(card.ar)}</div>` : ''}
            <div style="font-size:1.6rem;font-weight:900;letter-spacing:0.18em;min-height:38px;color:${solved ? '#065F46' : '#0F172A'};">${esc(built || '• '.repeat(word.length))}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:10px;">
              ${letters.map((ch, li) => {
                const used = (arc.builtIdx || []).includes(li);
                return `<button class="btn ${used ? 'ghost' : 'cyan'}" style="min-width:42px;font-weight:900;${used ? 'opacity:0.3;' : ''}" ${used ? 'disabled' : ''} onclick="window.AIS.engArcadeAction('scr_tap', ${li})">${esc(ch)}</button>`;
              }).join('')}
            </div>
          </div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button class="btn ghost" onclick="window.AIS.engArcadeAction('scr_reset')">↺ Reset</button>
            <button class="btn ghost" onclick="window.AIS.engArcadeAction('taboo_hint')">🌐 Arabic Hint</button>
            <button class="btn ${solved ? 'ok lg' : 'warn'}" onclick="window.AIS.engArcadeAction('scr_next')">${solved ? 'Next Word →' : 'Skip →'}</button>
          </div>
        </div>`;
    } else if (arc.active === 'truths') {
      const card = arc.pool[arc.idx % Math.max(1, arc.pool.length)] || {};
      stageHtml = `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px;">
            <span>⭐ ${arc.score} right (×${arc.streak})</span>
            <span class="badge badge-info">${esc(card.s || '')}</span>
          </div>
          <h3 style="margin:4px 0 12px;">${esc(card.prompt || 'Spot the 1 grammar bug:')}</h3>
          ${(card.options || []).map((opt, oi) => {
            let cls = 'btn ghost lg';
            if (arc.picked !== null) {
              if (oi === card.bugIdx) cls = 'btn ok lg';
              else if (oi === arc.picked) cls = 'btn err lg';
            }
            return `<button class="${cls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;text-align:left;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.engArcadeAction('truth_pick', ${oi})">${oi + 1}) ${esc(opt)}</button>`;
          }).join('')}
          ${arc.picked !== null ? `<div style="margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(card.why || '')}</span><button class="btn cyan" onclick="window.AIS.engArcadeAction('truth_next')">Next →</button></div>` : ''}
        </div>`;
    }

    return `
      <div class="card hero" style="padding:16px 18px;">
        <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} Fun Wind-Down Games</h1>
      </div>
      <div class="grid-4" style="margin-bottom:16px;gap:10px;">
        <div class="card accent-cyan" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🚫 Don't Say It!</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Describe the word without forbidden clues.</p>
          <button class="btn cyan" onclick="window.AIS.startEngArcade('taboo')">Play (45s)</button>
        </div>
        <div class="card accent-warn" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🔥 Word Bomb</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Say 3 answers before the timer pops!</p>
          <button class="btn warn" onclick="window.AIS.startEngArcade('bomb')">Play (15s)</button>
        </div>
        <div class="card accent-ok" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">🔤 Word Scramble</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Unscramble lesson words (+ Arabic hint).</p>
          <button class="btn ok" onclick="window.AIS.startEngArcade('scramble')">Play</button>
        </div>
        <div class="card accent-purple" style="margin-bottom:0;">
          <h3 style="margin:0 0 4px;">⚡ 2 Truths, 1 Bug</h3>
          <p style="font-size:0.84rem;color:var(--muted);margin:0 0 10px;">Spot the sneaky grammar mistake!</p>
          <button class="btn purple" onclick="window.AIS.startEngArcade('truths')">Play</button>
        </div>
      </div>
      ${stageHtml}
    `;
  }

  let stageHtml = '';

  if (arc.active === 'belt') {
    const cur = arc.pool[arc.idx % arc.pool.length];
    stageHtml = arc.over
      ? `<div class="arena-stage" style="text-align:center;">
          <h2>🏁 Belt Rush Done — ${arc.score} pts!</h2>
          <button class="btn ok" onclick="window.AIS.startArcade('belt')">Play Again</button>
        </div>`
      : `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-weight:800;">
            <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
            <span>⭐ ${arc.score} pts (×${arc.streak})</span>
            <span>${'❤️'.repeat(Math.max(0, arc.lives))}</span>
          </div>
          <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;text-align:center;font-weight:800;font-size:1.08rem;margin-bottom:14px;">
            📦 ${esc(cur.text)}
          </div>
          <div class="grid-3">
            <button class="btn cyan lg" onclick="window.AIS.tapArcadeBelt(0)">📡 IoT &amp; Data</button>
            <button class="btn purple lg" onclick="window.AIS.tapArcadeBelt(1)">🧠 AI &amp; Prompts</button>
            <button class="btn ok lg" onclick="window.AIS.tapArcadeBelt(2)">⚙️ Bots &amp; Flows</button>
          </div>
          <div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg || '')}</div>
        </div>`;
  } else if (arc.active === 'blitz') {
    const cur = arc.pool[arc.idx % arc.pool.length];
    stageHtml = arc.over
      ? `<div class="arena-stage" style="text-align:center;">
          <h2>⚡ True/False Quiz Done — ${arc.score} pts!</h2>
          <button class="btn ok" onclick="window.AIS.startArcade('blitz')">Play Again</button>
        </div>`
      : `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-weight:800;">
            <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
            <span>⭐ ${arc.score} pts (×${arc.streak})</span>
          </div>
          <div style="background:#fff;color:var(--navy);padding:16px;border-radius:12px;text-align:center;font-weight:800;font-size:1.08rem;margin-bottom:14px;">
            "${esc(cur.stmt)}"
          </div>
          <div class="grid-2">
            <button class="btn ok lg" onclick="window.AIS.tapArcadeBlitz(true)">✅ TRUE</button>
            <button class="btn err lg" onclick="window.AIS.tapArcadeBlitz(false)">❌ FALSE</button>
          </div>
          <div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg || '')}</div>
        </div>`;
  } else if (arc.active === 'rescue') {
    const cur = arc.pool[arc.idx];
    stageHtml = arc.over
      ? `<div class="arena-stage" style="text-align:center;">
          <h2>🏆 Hubs Saved: ${arc.score} / ${arc.pool.length}!</h2>
          <button class="btn ok" onclick="window.AIS.startArcade('rescue')">Play Again</button>
        </div>`
      : `<div class="arena-stage">
          <div class="kicker" style="color:#38BDF8;">HUB ${arc.idx + 1} OF ${arc.pool.length} &bull; ${esc(cur.hub)}</div>
          <h2 style="margin:6px 0 12px;font-size:1.18rem;">🚨 ${esc(cur.crisis)}</h2>
          ${cur.choices
            .map((ch, ci) => {
              let bCls = 'btn ghost lg';
              if (arc.picked !== null) {
                if (ci === cur.ans) bCls = 'btn ok lg';
                else if (ci === arc.picked) bCls = 'btn err lg';
              }
              return `<button class="${bCls}" style="width:100%;justify-content:flex-start;margin-bottom:8px;" ${arc.picked !== null ? 'disabled' : ''} onclick="window.AIS.tapArcadeRescue(${ci})"><strong>${String.fromCharCode(65 + ci)})</strong> ${esc(ch)}</button>`;
            })
            .join('')}
          ${
            arc.picked !== null
              ? `<div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                  <span>${esc(cur.why)}</span>
                  <button class="btn cyan" onclick="window.AIS.nextArcadeRescue()">Next Hub →</button>
                </div>`
              : ''
          }
        </div>`;
  }

  const curName = getCurriculum()?.courseName || curCode;
  return `
    <div class="card hero" style="padding:16px 18px;">
      <h1 style="margin:0;font-size:1.35rem;">🎮 ${esc(curCode)} Mini-Games</h1>
    </div>
    <div class="grid-3" style="margin-bottom:16px;">
      <div class="card accent-cyan">
        <h3 style="margin-top:0;">📦 Speed Sort (60s)</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Sort key ideas into the right lane.</p>
        <button class="btn cyan" onclick="window.AIS.startArcade('belt')">Play</button>
      </div>
      <div class="card accent-ok">
        <h3 style="margin-top:0;">🚨 Hub Rescue</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Pick the right fix for each case.</p>
        <button class="btn ok" onclick="window.AIS.startArcade('rescue')">Play</button>
      </div>
      <div class="card accent-warn">
        <h3 style="margin-top:0;">⚡ True / False (45s)</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Quick exam True/False round.</p>
        <button class="btn warn" onclick="window.AIS.startArcade('blitz')">Play</button>
      </div>
    </div>
    ${stageHtml}
  `;
}
