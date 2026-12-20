import { CURRICULUM } from '../data/curriculum.js';
import { ARENA_MODES, TILE_SHAPES } from './arena-engine.js';

export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Single-pass text glossary highlighter (zero nested-span bugs)
const GLOSS_KEYS = Object.keys(CURRICULUM.glossary).sort((a, b) => b.length - a.length);
const GLOSS_REGEX = new RegExp(
  '\\b(' + GLOSS_KEYS.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b',
  'gi'
);
const GLOSS_LOWER_MAP = Object.fromEntries(GLOSS_KEYS.map((k) => [k.toLowerCase(), k]));

export function decorateVocab(text) {
  const safe = esc(text);
  return safe.replace(GLOSS_REGEX, (match) => {
    const canonical = GLOSS_LOWER_MAP[match.toLowerCase()] || match;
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

/**
 * Render Persistent 22-Session Saudi Route Progress Banner
 * Collapses automatically to a calm 1-line bar for students on smartphones!
 */
export function renderCorridorBannerHtml(corridor, activeSession, state = null) {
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

  if (!room) {
    return `
      <div class="card accent-cyan">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div class="kicker">INSTRUCTOR LIVE CLASS CONSOLE (${esc(state.user?.email || 'Instructor')})</div>
            <h2 style="margin:4px 0;">Open a Live Room for ${esc(ses.code)}</h2>
            <p style="margin:0;color:var(--muted);font-size:0.9rem;">
              Creates a 4-letter Room Code + QR so students in class right now join for team cards and the 10-round live game.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input id="customRoomInput" class="input" style="width:140px;text-transform:uppercase;font-weight:800;text-align:center;" maxlength="6" placeholder="Auto Code">
            <button class="btn cyan lg" onclick="window.AIS.createLiveRoom()">🚀 Open Live Room</button>
          </div>
        </div>
      </div>
    `;
  }

  const joinUrl = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(room.roomCode)}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=${encodeURIComponent(joinUrl)}`;

  const simDoneCnt = onlineList.filter((p) => p.stage1Done).length;
  const jigDoneCnt = onlineList.filter((p) => p.stage2Done).length;
  const delivDoneCnt = onlineList.filter((p) => p.stage3Done).length;

  return `
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px;">
        <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;">
          <img src="${qrSrc}" alt="Join QR" width="88" height="88" style="border-radius:10px;border:2px solid var(--bdr);background:#fff;padding:4px;" onerror="this.style.display='none'">
          <div>
            <div class="kicker">LIVE ROOM ACTIVE &bull; ${esc(room.sessionCode)} ${room.ramadanMode ? '• 🌙 60M RAMADAN' : '• ⏱️ 90M STANDARD'}</div>
            <div style="font-size:1.75rem;font-weight:900;letter-spacing:0.08em;color:var(--navy);">
              ROOM CODE: <span style="color:var(--cyan);background:var(--cyan-soft);padding:2px 12px;border-radius:10px;">${esc(room.roomCode)}</span>
            </div>
            <div style="font-size:0.84rem;color:var(--muted);margin-top:4px;">
              <strong>${onlineList.length} Online Now</strong> (${allPresence.length} joined) &bull;
              100-Truck Test: <strong>${simDoneCnt}/${onlineList.length}</strong> &bull;
              Team Card: <strong>${jigDoneCnt}/${onlineList.length}</strong> &bull;
              Exit Check: <strong>${delivDoneCnt}/${onlineList.length}</strong>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">
          <button class="btn ${room.strictLock !== false ? 'ok' : 'ghost'}" onclick="window.AIS.toggleRoomStrictLock()">
            ${room.strictLock !== false ? '🔒 Step Lock ON' : '🔓 Free Pace'}
          </button>
          <button class="btn ${room.ramadanMode ? 'warn' : 'ghost'}" onclick="window.AIS.toggleRoomRamadan()">
            ${room.ramadanMode ? '🌙 60m Ramadan ON' : '⏱️ 90m Standard'}
          </button>
          <button class="btn ghost" onclick="window.AIS.toggleRosterDrawer()">
            📋 Progress (${onlineList.length})
          </button>
          <button class="btn err" onclick="window.AIS.closeLiveRoom()">✕ End Room</button>
        </div>
      </div>

      <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--bdr);display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <strong style="font-size:0.82rem;color:var(--muted);margin-right:4px;">SEND CLASS TO STEP:</strong>
        ${SHIFT_PHASES.map(
          (ph) => `
          <button class="btn ${room.phase === ph.id ? 'cyan' : 'ghost'}" style="padding:6px 11px;font-size:0.8rem;" onclick="window.AIS.setRoomPhase('${ph.id}')">
            ${esc(ph.label)}
          </button>
        `
        ).join('')}
      </div>

      ${
        state.showRosterDrawer
          ? `<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--bdr);">
              <div class="kicker" style="margin-bottom:6px;">LIVE STUDENT PROGRESS (${onlineList.length} ONLINE)</div>
              ${
                allPresence.length === 0
                  ? '<p style="margin:0;color:var(--muted);font-size:0.88rem;">Waiting for students to enter Room Code <strong>' + esc(room.roomCode) + '</strong>...</p>'
                  : `<table class="ops-table">
                      <thead><tr><th>Trainee</th><th>Status</th><th>Team</th><th>100-Truck Test</th><th>Team Card</th><th>Exit Check</th></tr></thead>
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

/**
 * STEP 1: Calm Smartphone Warm-Up First + Collapsible Extra Study Notes/Audio/Video
 * (Since the teacher's Smartboard PowerPoint already displays Audio, Videos & Slides!)
 */
export function renderPhase1BriefingHtml(state, ses) {
  const sc = ses.code;
  const ar = ses.arabicGuide;
  const showAr = !!state.localUi['ar_' + sc];
  const showNotes = state.isTeacher || !!state.localUi['notes_' + sc];
  const lab = ses.stage1.lab;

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
  if (lab?.type === 'order') {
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

  const extraStudyHtml = `
    <div class="card" style="background:#0F172A;color:#fff;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker" style="color:#38BDF8;">🔊 LESSON AUDIO &bull; ${esc(ses.corridorHub)}</div>
          <div style="font-weight:800;font-size:1rem;margin-top:2px;">Listen: ${esc(ses.title)}</div>
        </div>
        <span class="badge badge-info">${esc(ses.eraTitle)}</span>
      </div>
      <audio controls preload="none" style="width:100%;margin-top:10px;" src="${esc(ses.audioFile)}"></audio>
    </div>

    ${videosHtml}

    <div class="card">
      <div class="kicker">4 KEY LESSON IDEAS &bull; ${esc(ses.unitRef)}</div>
      <h2 style="margin:4px 0 12px;font-size:1.15rem;">${esc(ses.stage1.blueprintTitle)}</h2>
      <div class="grid-4">
        ${(ses.stage1.pillars || [])
          .map(
            (p, idx) => `
          <div class="mini-card" style="background:#fff;border-top:3px solid var(--cyan);">
            <div class="kicker">IDEA ${idx + 1}</div>
            <div style="font-weight:800;margin:3px 0 6px;">${esc(p.title)}</div>
            <p style="margin:0;font-size:0.89rem;color:var(--muted);">${decorateVocab(p.body)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;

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
                      ${(ar.points || []).map((pt) => `<li>${esc(pt)}</li>`).join('')}
                    </ul>
                  </div>`
                : ''
            }
          </div>`
        : ''
    }

    ${labHtml}

    ${
      !state.isTeacher
        ? `<div style="margin-bottom:12px;">
            <button class="btn ghost" style="width:100%;padding:11px 14px;" onclick="window.AIS.toggleUiFlag('notes_${sc}')">
              📖 ${showNotes ? 'Hide Extra Lesson Notes, Audio & Videos ▲' : 'Open Extra Lesson Notes, Audio & Videos (For Self-Study) ▼'}
            </button>
          </div>`
        : ''
    }

    ${showNotes ? extraStudyHtml : ''}

    <div style="text-align:right;margin-bottom:16px;">
      ${
        !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 2
          ? '<div class="badge badge-warn" style="padding:10px 14px;font-size:0.86rem;width:100%;justify-content:center;">👀 Watch the Smartboard — Step 2 opens when your teacher unlocks it</div>'
          : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'SIMULATOR\')">Next: Step 2 (100-Truck Test) →</button>'
      }
    </div>
  `;
}

/**
 * STEP 2: 100-Truck AI Test (Clean A2-B1 Controls & Clear Visual Feedback)
 */
export function renderPhase2SimulatorHtml(state, ses) {
  const sc = ses.code;
  const sim = ses.aiSim;
  const picks = state.simChoices[sc] || [0, 0, 0];
  const res = state.simResults[sc] || null;

  return `
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
        <div>
          <div class="kicker">STEP 2 &bull; ${esc(ses.eraTitle)}</div>
          <h2 style="margin:4px 0 4px;font-size:1.25rem;">🚛 ${esc(sim.title)}</h2>
          <p style="margin:0;color:var(--muted);font-size:0.93rem;">${decorateVocab(sim.brief)}</p>
        </div>
        <span class="badge badge-warn">Old Way: ${esc(sim.baselineLabel)}</span>
      </div>

      <div class="grid-3" style="margin-top:14px;">
        ${sim.controls
          .map(
            (ctrl, ci) => `
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <div style="font-weight:800;margin-bottom:8px;font-size:0.94rem;">${esc(ctrl.label)}</div>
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
        `
          )
          .join('')}
      </div>

      <div style="margin-top:14px;">
        <button class="btn ok lg" onclick="window.AIS.run100ShipmentSim('${sc}')">
          ▶ Test 100 Trucks Now
        </button>
      </div>

      ${
        res
          ? `<div style="margin-top:14px;padding:14px;border-radius:12px;border:2px solid ${res.slaPct >= 88 ? '#10B981' : '#F59E0B'};background:${res.slaPct >= 88 ? '#ECFDF5' : '#FFFBEB'};">
              <div style="font-weight:900;font-size:1.08rem;color:${res.slaPct >= 88 ? '#065F46' : '#92400E'};">
                ${
                  res.slaPct >= 88
                    ? `✅ Great Job! ${res.slaPct} of 100 Trucks On Time (+${res.sarSaved.toLocaleString()} SAR Saved)`
                    : `⚠️ Almost! ${res.rightSwitches ?? 1} of 3 Choices Right (${res.slaPct} of 100 On Time)`
                }
              </div>

              <div class="sim-track" style="margin:10px 0;">
                <div class="sim-fill" style="width:${res.slaPct}%;background:${res.slaPct >= 88 ? 'linear-gradient(90deg,#0284C7,#10B981)' : 'linear-gradient(90deg,#D97706,#DC2626)'};">
                  ${res.slaPct}% On Time
                </div>
              </div>

              <div style="font-size:0.92rem;color:#0F172A;line-height:1.5;">
                ${
                  res.slaPct >= 88
                    ? `<strong>What happened:</strong> ${esc(sim.goodOutcome)}`
                    : `<strong>💡 Hint:</strong> ${esc(sim.trapNote)}<br><span style="color:#92400E;font-weight:700;">Change 1 or 2 choices above and tap Test 100 Trucks again!</span>`
                }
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
  const jg = ses.liveJigsaw;
  const room = state.roomDoc;
  const isTeacher = state.isTeacher;
  const onlineCount = (state.onlineStudents || []).length;

  // Teacher Jigsaw Orchestration Deck
  const teacherJigsawHtml = isTeacher && room
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">LIVE TEAM CARD DEALER</div>
            <h2 style="margin:2px 0;">🤝 ${onlineCount} Students Online Right Now</h2>
            <p style="margin:0;font-size:0.88rem;color:var(--muted);">
              Deals private clue cards only to the <strong>${onlineCount}</strong> online students (${room.ramadanMode ? '2–3 per team' : '3–4 per team'}, auto-combining cards so every team has 100% of clues!).
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn purple" onclick="window.AIS.generateLiveJigsawPods()">
              ⚡ Deal Team Cards (${onlineCount} Online)
            </button>
            <button class="btn cyan" onclick="window.AIS.slotUnassignedStudents()">
              + Add Late Joiners
            </button>
            <button class="btn ${room.eyesUpLocked ? 'ok' : 'ghost'}" onclick="window.AIS.toggleEyesUpLock()">
              ${room.eyesUpLocked ? '🔓 Unlock Screens' : '👀 Eyes-Up Talk Mode'}
            </button>
            <button class="btn warn" onclick="window.AIS.broadcastWorkplaceTwist()">
              ${room.activeTwist ? '🔕 Clear Update' : '⚡ Send Live Update'}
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
            <h2 style="margin:2px 0;font-size:1.2rem;">🤝 ${esc(jg.title)}</h2>
          </div>
          ${
            myPacket.arHint
              ? `<button class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleUiFlag('jgar_${ses.code}')">🌐 عربي</button>`
              : ''
          }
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
          <strong>💬 Say Aloud to Your Team:</strong><br>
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
        <h2 style="margin:6px 0;">🤝 Getting Your Team Card Ready...</h2>
        <p style="color:var(--muted);max-width:460px;margin:0 auto;">
          You are connected to Room <strong>${esc(room.roomCode)}</strong>. As soon as your teacher taps <strong>Deal Team Cards</strong>, your private clue card appears right here!
        </p>
      </div>
    `;
  }

  return `
    ${teacherJigsawHtml}
    ${twistBannerHtml}
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div>
          <div class="kicker">4 TEAM CLUE CARDS (SELF-STUDY VIEW)</div>
          <h2 style="margin:2px 0;font-size:1.2rem;">🤝 ${esc(jg.title)}</h2>
        </div>
        <button class="btn ghost" onclick="window.AIS.toggleUiFlag('jg_rev_${ses.code}')">
          ${state.localUi['jg_rev_' + ses.code] ? 'Hide Answer Key' : 'Show Answer Key'}
        </button>
      </div>
      <div style="padding:10px 14px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:8px;margin-bottom:12px;font-size:0.9rem;">
        <strong>🎯 Goal:</strong> ${esc(jg.mission)}<br>
        <strong>📝 Blank Paper:</strong> ${esc(jg.paperGoal)}
      </div>
      <div class="grid-2">
        ${jg.roles
          .map(
            (r) => `
          <div class="mini-card" style="background:#fff;border-top:4px solid ${esc(r.color)};">
            <span class="badge badge-info">${esc(r.badge)}</span>
            <h3 style="margin:6px 0;font-size:1rem;">${esc(r.title)}</h3>
            <ul style="margin:0;padding-left:18px;font-size:0.88rem;">
              ${r.facts.map((f) => `<li style="margin-bottom:4px;">${decorateVocab(f)}</li>`).join('')}
            </ul>
          </div>
        `
          )
          .join('')}
      </div>
      ${
        state.localUi['jg_rev_' + ses.code]
          ? `<div style="margin-top:12px;padding:12px 14px;background:#ECFDF5;border:1px solid #6EE7B7;border-radius:10px;font-size:0.9rem;">
              <strong>✓ Best Team Plan:</strong> ${esc(jg.decisions[jg.bestDecision])}
            </div>`
          : ''
      }
    </div>
  `;
}

/**
 * STEP 4: Calm Smartphone Exit Check (Blank A4 Paper Sketch + 3 Tap Checks + Rule Tap + Optional Short Note)
 * Eliminates mandatory 40-word phone keyboard fatigue for A2-B1 learners!
 */
export function renderPhase4DeliverableHtml(state, ses) {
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

  const milestoneBanner = ses.projectMilestone
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">🏆 20-MARK TEAM PROJECT STEP &bull; ${esc(ses.projectMilestone.tag)}</div>
            <h2 style="margin:3px 0;font-size:1.15rem;">${esc(ses.projectMilestone.title)}</h2>
            <p style="margin:0;font-size:0.9rem;color:var(--muted);">${esc(ses.projectMilestone.instructions)}</p>
          </div>
          <button class="btn purple lg" onclick="window.AIS.switchMainTab('PROJECT')">
            🏗️ Open Team Project →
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
        <strong>📝 On Blank A4 Paper First:</strong> ${decorateVocab(bp.prompt)}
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
    return `
      ${teacherControlsHtml}
      <div class="arena-stage" style="text-align:center;">
        <div class="kicker" style="color:#FDE68A;">🏁 ${esc(ses.code)} GAME FINISHED &bull; ROUTE SCORE: ${arena.raidSla || 96}%</div>
        <h1 style="margin:6px 0 18px;font-size:1.75rem;">🏆 Winning Teams &amp; Top 5 Players!</h1>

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
export function renderArcadeHtml(state) {
  const arc = state.arcade;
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

  return `
    <div class="card hero">
      <div class="kicker">EXTRA 60-SECOND PRACTICE GAMES</div>
      <h1 style="margin:6px 0;font-size:1.45rem;">🎮 AIS215 Mini-Games</h1>
      <p style="margin:0;color:#CBD5E1;font-size:0.92rem;">Quick 1-minute practice games whenever you finish early or want to review.</p>
    </div>
    <div class="grid-3" style="margin-bottom:16px;">
      <div class="card accent-cyan">
        <h3 style="margin-top:0;">📦 Belt Rush (60s)</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Sort Saudi boxes into IoT/Data, AI/Prompts, or Bots/Flows!</p>
        <button class="btn cyan" onclick="window.AIS.startArcade('belt')">Play Belt Rush</button>
      </div>
      <div class="card accent-ok">
        <h3 style="margin-top:0;">🚨 Hub Rescue</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Fix urgent problems at Jeddah, Riyadh, Dammam &amp; Yanbu!</p>
        <button class="btn ok" onclick="window.AIS.startArcade('rescue')">Play Hub Rescue</button>
      </div>
      <div class="card accent-warn">
        <h3 style="margin-top:0;">⚡ True / False (45s)</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Fast True/False practice on key AIS215 exam ideas!</p>
        <button class="btn warn" onclick="window.AIS.startArcade('blitz')">Play True / False</button>
      </div>
    </div>
    ${stageHtml}
  `;
}
