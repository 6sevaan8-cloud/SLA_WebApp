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
  { id: 'BRIEFING', num: 1, label: '1. Shift Briefing & Lab' },
  { id: 'SIMULATOR', num: 2, label: '2. 100-Shipment AI Sim' },
  { id: 'JIGSAW', num: 3, label: '3. Dynamic Jigsaw Pods' },
  { id: 'DELIVERABLE', num: 4, label: '4. Ops Work Ticket' },
  { id: 'ARENA', num: 5, label: '5. Live Multiplayer Arena' }
];

/**
 * Render Persistent 22-Session Saudi Corridor Digital Twin Banner
 */
export function renderCorridorBannerHtml(corridor, activeSession) {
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
    1: 'ERA 1: Connected Visibility',
    2: 'ERA 2: AI Copilot & Prompts',
    3: 'ERA 3: Autonomous Bot Governor'
  };
  const eraNum = activeSession?.era || c.era || 1;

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
        <span class="kpi-chip">Throughput: <strong>${c.throughputPerHr || 420}/hr</strong></span>
        <span class="kpi-chip">Cold-Chain: <strong>${c.coldChainIntegrity || 91.4}%</strong></span>
        <span class="kpi-chip">ZATCA SLA: <strong>${c.zatcaClearancePct || 93}%</strong></span>
        <span class="kpi-chip">Rogue AI Caught: <strong>${c.overridesCaught || 0}</strong></span>
        <span class="kpi-chip">Cohort Value: <strong>${Number(c.sarSaved || 0).toLocaleString()} SAR</strong></span>
      </div>
    </div>
  `;
}

/**
 * Render Teacher Smartboard Live Operations Command Bar & Pull-Your-Weight Accountability Board
 */
export function renderTeacherCommandPanelHtml(state, ses) {
  if (!state.isTeacher) return '';
  const room = state.roomDoc;
  const onlineList = state.onlineStudents || [];
  const allPresence = state.presenceList || [];
  const pods = state.allPods || [];
  const delivs = state.deliverablesList || [];

  if (!room) {
    return `
      <div class="card accent-cyan">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div class="kicker">INSTRUCTOR SMARTBOARD OPS CONSOLE (${esc(state.user?.email || 'Instructor')})</div>
            <h2 style="margin:4px 0;">Launch a Live Classroom Shift Room for ${esc(ses.code)}</h2>
            <p style="margin:0;color:var(--muted);font-size:0.9rem;">
              Generates a 4-character Room Code + QR so students currently in the classroom join live for dynamic jigsaw pods &amp; multiplayer games.
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <input id="customRoomInput" class="input" style="width:140px;text-transform:uppercase;font-weight:800;text-align:center;" maxlength="6" placeholder="Auto Code">
            <button class="btn cyan lg" onclick="window.AIS.createLiveRoom()">🚀 Open Live Shift Room</button>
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
            <div class="kicker">LIVE SHIFT ROOM ACTIVE &bull; ${esc(room.sessionCode)} ${room.ramadanMode ? '• 🌙 60M RAMADAN PACE' : '• ⏱️ 90M STANDARD PACE'}</div>
            <div style="font-size:1.75rem;font-weight:900;letter-spacing:0.08em;color:var(--navy);">
              ROOM CODE: <span style="color:var(--cyan);background:var(--cyan-soft);padding:2px 12px;border-radius:10px;">${esc(room.roomCode)}</span>
            </div>
            <div style="font-size:0.84rem;color:var(--muted);margin-top:4px;">
              <strong>${onlineList.length} Active Online Now</strong> (${allPresence.length} total checked in) &bull;
              Sim Cleared: <strong>${simDoneCnt}/${onlineList.length}</strong> &bull;
              Jigsaw Verified: <strong>${jigDoneCnt}/${onlineList.length}</strong> &bull;
              Work Tickets: <strong>${delivDoneCnt}/${onlineList.length}</strong>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">
          <button class="btn ${room.strictLock !== false ? 'ok' : 'ghost'}" onclick="window.AIS.toggleRoomStrictLock()">
            ${room.strictLock !== false ? '🔒 Stage Lock ON' : '🔓 Free Pace'}
          </button>
          <button class="btn ${room.ramadanMode ? 'warn' : 'ghost'}" onclick="window.AIS.toggleRoomRamadan()">
            ${room.ramadanMode ? '🌙 60m Ramadan ON' : '⏱️ 90m Standard'}
          </button>
          <button class="btn ghost" onclick="window.AIS.toggleRosterDrawer()">
            📋 Shift Board (${onlineList.length})
          </button>
          <button class="btn err" onclick="window.AIS.closeLiveRoom()">✕ End Room</button>
        </div>
      </div>

      <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--bdr);display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <strong style="font-size:0.82rem;color:var(--muted);margin-right:4px;">BROADCAST PHASE TO CLASS:</strong>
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
              <div class="kicker" style="margin-bottom:6px;">PULL-YOUR-WEIGHT LIVE ACCOUNTABILITY BOARD (ACTIVE STUDENTS)</div>
              ${
                allPresence.length === 0
                  ? '<p style="margin:0;color:var(--muted);font-size:0.88rem;">Waiting for trainees to enter Room Code <strong>' + esc(room.roomCode) + '</strong>...</p>'
                  : `<table class="ops-table">
                      <thead><tr><th>Trainee</th><th>Status</th><th>Pod</th><th>100-Ship Sim</th><th>Jigsaw Intel</th><th>Work Ticket</th></tr></thead>
                      <tbody>
                        ${allPresence
                          .map((p) => {
                            const isOn = onlineList.some((o) => o.uid === p.uid);
                            return `<tr>
                              <td><strong>${esc(p.displayName)}</strong> <span style="color:var(--muted);font-size:0.78rem;">(${esc(p.traineeId || '')})</span></td>
                              <td><span class="badge ${isOn ? 'badge-ok' : 'badge-warn'}">${isOn ? '● Live' : '○ Idle'}</span></td>
                              <td>${esc(p.podId || '—')}</td>
                              <td>${p.stage1Done ? `<span class="badge badge-ok">✓ ${p.stage1Score || 100}%</span>` : '<span class="badge badge-info">Working</span>'}</td>
                              <td>${p.stage2Done ? '<span class="badge badge-ok">✓ Verified</span>' : '<span class="badge badge-info">Pending</span>'}</td>
                              <td>${p.stage3Done ? '<span class="badge badge-ok">✓ Submitted</span>' : '<span class="badge badge-info">Pending</span>'}</td>
                            </tr>`;
                          })
                          .join('')}
                      </tbody>
                    </table>`
              }
              ${
                delivs.length > 0
                  ? `<div style="margin-top:12px;">
                      <div class="kicker" style="margin-bottom:6px;">LIVE SUBMITTED WORK TICKETS (${delivs.length})</div>
                      <div class="grid-2">
                        ${delivs
                          .slice(0, 8)
                          .map(
                            (d) => `
                          <div class="mini-card" style="background:#fff;">
                            <div style="display:flex;justify-content:space-between;">
                              <strong>👤 ${esc(d.displayName)}</strong>
                              <span class="badge badge-ok">${esc(d.selectedOption || 'Ticket')}</span>
                            </div>
                            <p style="margin:5px 0 0;font-size:0.86rem;">"${esc(d.ticketText || d.rationale || '')}"</p>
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
 * PHASE 1: Shift Briefing, Audio, Video, Offline Arabic, 4 Concept Cards & Hands-On Stage 1 Lab
 */
export function renderPhase1BriefingHtml(state, ses) {
  const sc = ses.code;
  const ar = ses.arabicGuide;
  const showAr = !!state.localUi['ar_' + sc];
  const lab = ses.stage1.lab;

  const videosHtml =
    ses.videos && ses.videos.length
      ? `
      <div class="card">
        <div class="kicker">🎬 VERIFIED CLASSROOM WATCH &amp; SPOT CLIPS (&le; 3:00 EACH)</div>
        <div class="grid-2" style="margin-top:8px;">
          ${ses.videos
            .map((v, vi) => {
              const openVid = !!state.localUi[`vid_${sc}_${vi}`];
              return `
              <div class="mini-card" style="background:#fff;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="badge badge-info">Clip #${vi + 1} &bull; Slide ${v.slide} (${esc(v.duration)})</span>
                  <div style="display:flex;gap:6px;">
                    ${
                      v.youtubeId
                        ? `<button class="btn cyan" style="padding:4px 10px;font-size:0.78rem;" onclick="window.AIS.toggleUiFlag('vid_${sc}_${vi}')">${openVid ? 'Hide Player' : '▶ Watch Here'}</button>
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

  // Render Stage 1 Interactive Lab (order | sorter | clinic | compare)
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
        <div class="kicker">STATION CHECK-IN LAB &bull; WORKFLOW PIPELINE ORDER</div>
        <h3 style="margin:4px 0 6px;">🧩 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt)}</p>
        ${perm
          .map((origIdx) => {
            const pos = picked.indexOf(origIdx);
            const clean = lab.steps[origIdx].replace(/^\d+\.\s*/, '');
            let cls = 'opt-btn';
            let tag = '<span class="badge badge-info">Tap Next</span>';
            if (pos >= 0) {
              if (done) {
                cls += pos === origIdx ? ' correct' : ' wrong';
                tag =
                  pos === origIdx
                    ? `<span class="badge badge-ok">✓ Step ${pos + 1}</span>`
                    : `<span class="badge badge-err">Picked #${pos + 1} (Is #${origIdx + 1})</span>`;
              } else {
                cls += ' selected';
                tag = `<span class="badge badge-info">Step ${pos + 1}</span>`;
              }
            }
            return `<button class="${cls}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;" onclick="window.AIS.tapLabOrder('${sc}', ${origIdx})"><span>${decorateVocab(clean)}</span>${tag}</button>`;
          })
          .join('')}
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:10px;">
          <span class="badge ${perfect ? 'badge-ok' : 'badge-info'}">${done ? (perfect ? '🎉 Perfect Sequence!' : 'Check highlighted steps & retry') : `${picked.length}/${n} steps ordered`}</span>
          <button class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.resetLab('${sc}')">↺ Reset Lab</button>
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
          <div style="font-weight:700;margin-bottom:6px;">${idx + 1}. ${decorateVocab(it.text)}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${lab.bins
              .map((b, bi) => {
                let bCls = 'btn ghost';
                if (ch === bi) bCls = bi === it.bin ? 'btn ok' : 'btn err';
                else if (ch !== undefined && bi === it.bin) bCls = 'btn ok';
                return `<button class="${bCls}" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.tapLabChoice('${k}', ${bi})">${esc(b)}</button>`;
              })
              .join('')}
          </div>
          ${ch !== undefined ? `<div style="margin-top:5px;font-size:0.85rem;color:${ch === it.bin ? 'var(--ok)' : 'var(--err)'};font-weight:600;">${esc(it.why)}</div>` : ''}
        </div>
      `;
      })
      .join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STATION CHECK-IN LAB &bull; SMART CATEGORY SORTER (${right}/${(lab.items || []).length})</div>
        <h3 style="margin:4px 0 6px;">🗂️ ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt)}</p>
        ${rows}
      </div>
    `;
  } else if (lab?.type === 'clinic') {
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STATION CHECK-IN LAB &bull; SPOT-THE-MISTAKE WORKPLACE CLINIC</div>
        <h3 style="margin:4px 0 6px;">🔍 ${esc(lab.title)}</h3>
        <p style="margin:0 0 10px;color:var(--muted);font-size:0.9rem;">${esc(lab.prompt)}</p>
        <table class="ops-table">
          <thead><tr><th style="width:20%;">Station</th><th style="width:42%;">Workplace Claim</th><th>Audit Verdict (Tap Row)</th></tr></thead>
          <tbody>
            ${(lab.rows || [])
              .map((r, idx) => {
                const k = `clin_${sc}_${idx}`;
                const tapped = !!state.labState[k];
                return `<tr style="cursor:pointer;background:${tapped ? (r.isError ? '#ECFDF5' : '#F8FAFC') : '#fff'};" onclick="window.AIS.tapLabToggle('${k}')">
                  <td><strong>${esc(r.label)}</strong></td>
                  <td>${decorateVocab(r.text)}</td>
                  <td>${tapped ? (r.isError ? `<strong style="color:var(--ok);">🚩 FIXED:</strong> ${esc(r.fix)}` : `<strong style="color:var(--cyan);">✓ SAFE:</strong> ${esc(r.fix)}`) : '<span style="color:var(--cyan);font-weight:700;">Tap to Audit →</span>'}</td>
                </tr>`;
              })
              .join('')}
          </tbody>
        </table>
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
          <div style="font-weight:700;margin-bottom:6px;">${idx + 1}. "${decorateVocab(c.claim)}"</div>
          <div style="display:flex;gap:8px;">
            <button class="btn ${ch === 0 ? (target === 0 ? 'ok' : 'err') : 'ghost'}" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.tapLabChoice('${k}', 0)">❌ MYTH / TRAP</button>
            <button class="btn ${ch === 1 ? (target === 1 ? 'ok' : 'err') : 'ghost'}" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.tapLabChoice('${k}', 1)">✅ FACT</button>
          </div>
          ${ch !== undefined ? `<div style="margin-top:5px;font-size:0.85rem;font-weight:600;color:${ch === target ? 'var(--ok)' : 'var(--err)'};">${esc(c.why)}</div>` : ''}
        </div>
      `;
      })
      .join('');
    labHtml = `
      <div class="card accent-cyan">
        <div class="kicker">STATION CHECK-IN LAB &bull; EXAM TRAP BUSTER (${right}/${cards.length})</div>
        <h3 style="margin:4px 0 6px;">⚡ ${esc(lab.title)}</h3>
        ${htmlCards}
      </div>
    `;
  }

  return `
    ${
      ar
        ? `<div class="card arabic-box">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div>
                <span class="badge badge-ok">🌐 OFFLINE ARABIC BRIEFING SUPPORT</span>
                <strong style="margin-left:8px;">ملخص الدرس بالعربية (${esc(sc)})</strong>
              </div>
              <button class="btn ok" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.toggleUiFlag('ar_${sc}')">
                ${showAr ? 'إخفاء الشرح ▲' : 'عرض الشرح بالعربية ▼'}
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

    <div class="card" style="background:#0F172A;color:#fff;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker" style="color:#38BDF8;">🔊 SHIFT AUDIO BRIEFING &bull; ${esc(ses.corridorHub)}</div>
          <div style="font-weight:800;font-size:1.05rem;margin-top:2px;">Listen: ${esc(ses.title)} (Real Saudi Workplace Briefing)</div>
        </div>
        <span class="badge badge-info">${esc(ses.eraTitle)}</span>
      </div>
      <audio controls preload="none" style="width:100%;margin-top:10px;" src="${esc(ses.audioFile)}"></audio>
    </div>

    ${videosHtml}

    <div class="card">
      <div class="kicker">4-PILLAR OPERATIONS CONCEPT MAP &bull; ${esc(ses.unitRef)}</div>
      <h2 style="margin:4px 0 12px;">${esc(ses.stage1.blueprintTitle)}</h2>
      <div class="grid-4">
        ${(ses.stage1.pillars || [])
          .map(
            (p, idx) => `
          <div class="mini-card" style="background:#fff;border-top:3px solid var(--cyan);">
            <div class="kicker">CONCEPT ${idx + 1}</div>
            <div style="font-weight:800;margin:3px 0 6px;">${esc(p.title)}</div>
            <p style="margin:0;font-size:0.89rem;color:var(--muted);">${decorateVocab(p.body)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    </div>

    ${labHtml}

    <div style="text-align:right;margin-bottom:16px;">
      ${
        !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 2
          ? '<span class="badge badge-warn" style="padding:8px 14px;font-size:0.86rem;">🔒 Stage 2 unlocks when your instructor advances the shift</span>'
          : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'SIMULATOR\')">Next: Launch 100-Shipment AI Stress Simulator →</button>'
      }
    </div>
  `;
}

/**
 * PHASE 2: Revolutionary "AI Today vs. AI Next" 100-Shipment Stress Simulator
 */
export function renderPhase2SimulatorHtml(state, ses) {
  const sc = ses.code;
  const sim = ses.aiSim;
  const picks = state.simChoices[sc] || [0, 0, 0];
  const res = state.simResults[sc] || null;

  return `
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker">REVOLUTIONARY AI SANDBOX &bull; ${esc(ses.eraTitle)}</div>
          <h2 style="margin:4px 0 4px;">🚀 ${esc(sim.title)}</h2>
          <p style="margin:0;color:var(--muted);font-size:0.92rem;">${decorateVocab(sim.brief)}</p>
        </div>
        <span class="badge badge-warn">Baseline: ${esc(sim.baselineLabel)}</span>
      </div>

      <div class="grid-3" style="margin-top:14px;">
        ${sim.controls
          .map(
            (ctrl, ci) => `
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <div style="font-weight:800;margin-bottom:8px;font-size:0.92rem;">${esc(ctrl.label)}</div>
            ${ctrl.opts
              .map(
                (opt, oi) => `
              <button class="opt-btn ${picks[ci] === oi ? 'selected' : ''}" style="font-size:0.86rem;padding:8px 10px;" onclick="window.AIS.pickSimControl('${sc}', ${ci}, ${oi})">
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

      <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <button class="btn ok lg" onclick="window.AIS.run100ShipmentSim('${sc}')">
          ▶ Run 100 Saudi Shipments (3-Second Live Stress Test)
        </button>
        ${
          res
            ? `<span class="badge ${res.slaPct >= 88 ? 'badge-ok' : 'badge-warn'}" style="font-size:0.9rem;padding:6px 12px;">
                ${res.slaPct >= 88 ? '✅ STATION CALIBRATED & LOGGED TO SHIFT BOARD!' : '⚠️ Sub-Optimal Setup — Tune switches to hit ≥90% SLA!'}
              </span>`
            : '<span style="font-size:0.85rem;color:var(--muted);">Configure all 3 switches above, then run the 100-shipment corridor wave!</span>'
        }
      </div>

      ${
        res
          ? `<div style="margin-top:16px;">
              <div class="sim-track">
                <div class="sim-fill" style="width:${res.slaPct}%;background:${res.slaPct >= 88 ? 'linear-gradient(90deg,#0284C7,#10B981)' : 'linear-gradient(90deg,#D97706,#DC2626)'};">
                  100/100 Shipments • ${res.slaPct}% Corridor SLA
                </div>
              </div>

              <div class="grid-3" style="margin-bottom:12px;">
                <div class="mini-card">
                  <div class="kicker">MANUAL CLERK BASELINE</div>
                  <div style="font-weight:800;margin-top:4px;color:var(--muted);">${esc(sim.baselineLabel)}</div>
                </div>
                <div class="mini-card" style="border-color:${res.slaPct >= 88 ? '#6EE7B7' : '#FDE68A'};background:${res.slaPct >= 88 ? '#ECFDF5' : '#FFFBEB'};">
                  <div class="kicker" style="color:${res.slaPct >= 88 ? 'var(--ok)' : 'var(--warn)'};">YOUR CONFIGURED SYSTEM</div>
                  <div style="font-weight:900;font-size:1.1rem;margin-top:3px;">
                    ${res.slaPct}% On-Time &bull; ${res.errPct}% Error Rate &bull; +${res.sarSaved.toLocaleString()} SAR
                  </div>
                </div>
                <div class="mini-card">
                  <div class="kicker" style="color:var(--err);">AI TRAP LESSON</div>
                  <div style="font-size:0.84rem;margin-top:3px;">${esc(sim.trapNote)}</div>
                </div>
              </div>

              <div class="sim-log">
                ${res.logs.map((l) => `<div>${esc(l)}</div>`).join('')}
              </div>
            </div>`
          : ''
      }
    </div>

    <div style="text-align:right;margin-bottom:16px;">
      ${
        !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 3
          ? '<span class="badge badge-warn" style="padding:8px 14px;font-size:0.86rem;">🔒 Stage 3 (Dynamic Jigsaw) unlocks when your instructor deals pods</span>'
          : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'JIGSAW\')">Next: Dynamic Live Jigsaw Ops Pods →</button>'
      }
    </div>
  `;
}

/**
 * PHASE 3: Dynamic Online-Only Partial Info-Gap / Jigsaw Pods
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
            <div class="kicker" style="color:var(--purple);">DYNAMIC N-ONLINE JIGSAW ORCHESTRATOR</div>
            <h2 style="margin:2px 0;">🤝 ${onlineCount} Trainees Active Online Right Now</h2>
            <p style="margin:0;font-size:0.88rem;color:var(--muted);">
              Deals asymmetric partial intel strictly to the <strong>${onlineCount}</strong> currently active trainees (${room.ramadanMode ? 'Ramadan 2–3 pairs/triads' : 'balanced 3–4 person pods'}, auto-merging packets so 100% of clues exist in every pod!).
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn purple" onclick="window.AIS.generateLiveJigsawPods()">
              ⚡ Deal Dynamic Pods (${onlineCount} Online)
            </button>
            <button class="btn cyan" onclick="window.AIS.slotUnassignedStudents()">
              + Slot Late Joiners
            </button>
            <button class="btn ${room.eyesUpLocked ? 'ok' : 'ghost'}" onclick="window.AIS.toggleEyesUpLock()">
              ${room.eyesUpLocked ? '🔓 Unlock Screens (Eyes-Up ON)' : '👀 Eyes-Up Talk Lock'}
            </button>
            <button class="btn warn" onclick="window.AIS.broadcastWorkplaceTwist()">
              ${room.activeTwist ? '🔕 Clear Twist' : '⚡ Fire Live Workplace Twist'}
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
                          ${pod.solved ? '✓ Dispatched' : `${loggedM}/${totalM} Verified`}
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
                              <strong>Pod Plan:</strong> ${esc(jg.decisions[pod.podDecision.choiceIdx] || '')}
                            </div>`
                          : ''
                      }
                      ${
                        !ready
                          ? `<button class="btn ghost" style="margin-top:6px;padding:4px 9px;font-size:0.76rem;width:100%;" onclick="window.AIS.healPod('${esc(pod.podId)}')">
                              🩹 1-Click Heal / Merge Stalled Seat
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
        <div style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;">URGENT LIVE CONTROL TOWER UPDATE</div>
        <div style="font-size:1rem;margin-top:2px;">${esc(room.activeTwist.text)}</div>
      </div>`
    : '';

  // Student Assigned Live Pod View
  const myPod = state.myPod;
  if (myPod && state.user) {
    const uid = state.user.uid;
    const myPacket = (myPod.assignments || {})[uid] || mergeFallbackPacket(jg.roles);
    const loggedUids = myPod.loggedUids || [];
    const iLogged = loggedUids.includes(uid);
    const allLogged = myPod.unlockOverride || (myPod.memberUids || []).every((id) => loggedUids.includes(id));
    const showArHint = !!state.localUi['jgar_' + ses.code];
    const showStretch = !!state.localUi['jgst_' + ses.code];

    if (room?.eyesUpLocked && !isTeacher) {
      return `
        ${twistBannerHtml}
        <div class="eyes-up-banner">
          <div class="kicker" style="color:#FDE68A;">👀 EYES-UP FACE-TO-FACE TEAMWORK ACTIVE</div>
          <h1 style="margin:8px 0;">Look Up &amp; Speak With ${esc(myPod.podName)}!</h1>
          <p style="font-size:1.08rem;max-width:640px;margin:0 auto 14px;color:#E0F2FE;">
            <strong>Your Role:</strong> ${esc(myPacket.title)}<br>
            <strong>Say Aloud to Your Pod:</strong> <em>"${esc(myPacket.spokenStarter)}"</em>
          </p>
          <div style="font-size:0.9rem;color:#BAE6FD;"><strong>Shared Paper Goal:</strong> ${esc(jg.paperGoal)}</div>
        </div>
      `;
    }

    return `
      ${teacherJigsawHtml}
      ${twistBannerHtml}

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
          <div>
            <div class="kicker">${esc(myPod.hubBadge)} &bull; ${esc(myPod.podName)} (${(myPod.memberUids || []).length} ONLINE PODMATES)</div>
            <h2 style="margin:3px 0;">🤝 ${esc(jg.title)}</h2>
          </div>
          <span class="badge ${myPod.solved ? 'badge-ok' : allLogged ? 'badge-info' : 'badge-warn'}">
            ${myPod.solved ? '✅ Pod Mission Complete!' : allLogged ? '🔓 Consensus Unlocked!' : `⏳ ${loggedUids.length}/${(myPod.memberUids || []).length} Stations Verified`}
          </span>
        </div>

        <div style="padding:10px 14px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:8px;margin-bottom:14px;font-size:0.9rem;">
          <div><strong>🎯 Shared Pod Mission:</strong> ${esc(jg.mission)}</div>
          <div style="margin-top:3px;"><strong>📝 Together on Blank A4 Paper:</strong> ${esc(jg.paperGoal)}</div>
        </div>

        <div class="grid-2">
          <!-- Student's Private Asymmetric Intel Card -->
          <div class="mini-card" style="background:#fff;border-top:5px solid ${esc(myPacket.color || '#0284C7')};">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <span class="badge badge-info">${esc(myPacket.badge)}</span>
              ${
                myPacket.arHint
                  ? `<button class="btn ghost" style="padding:3px 8px;font-size:0.75rem;" onclick="window.AIS.toggleUiFlag('jgar_${ses.code}')">🌐 تلميح بالعربية</button>`
                  : ''
              }
            </div>
            <h3 style="margin:6px 0 8px;">👤 Your Private Station: ${esc(myPacket.title)}</h3>
            <ul style="margin:0 0 10px;padding-left:18px;line-height:1.55;">
              ${(myPacket.facts || []).map((f) => `<li style="margin-bottom:5px;">${decorateVocab(f)}</li>`).join('')}
              ${(myPod.mergedFacts || []).map((mf) => `<li style="margin-bottom:5px;color:var(--warn);font-weight:700;">${esc(mf)}</li>`).join('')}
            </ul>
            ${
              showArHint && myPacket.arHint
                ? `<div class="ar-rtl" style="background:#ECFDF5;padding:8px 10px;border-radius:8px;border:1px solid #A7F3D0;font-size:0.86rem;margin-bottom:8px;">${esc(myPacket.arHint)}</div>`
                : ''
            }
            <div style="padding:8px 10px;background:#F8FAFC;border-radius:8px;border:1px dashed var(--bdr);font-size:0.88rem;">
              <strong>💬 Say Aloud to Podmates:</strong><br>
              <em>"${esc(myPacket.spokenStarter)}"</em>
            </div>

            <!-- Pull-Your-Weight Station Verification Gate -->
            <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--bdr);">
              <div style="font-weight:800;font-size:0.86rem;margin-bottom:6px;">
                ${iLogged ? '✅ Your Station Intel Is Verified & Logged!' : `🔒 Step 1 (Pull Your Weight): ${esc(myPacket.verifyPrompt)}`}
              </div>
              ${(myPacket.verifyOptions || [])
                .map(
                  (vo, vi) => `
                <button class="opt-btn ${iLogged && vi === myPacket.verifyAns ? 'correct' : ''}" style="font-size:0.84rem;padding:7px 10px;" ${iLogged ? 'disabled' : ''} onclick="window.AIS.verifyMyJigsawStation(${vi})">
                  ${esc(vo)}
                </button>
              `
                )
                .join('')}
            </div>

            ${
              myPacket.stretchTrap
                ? `<div style="margin-top:10px;">
                    <button class="btn ghost" style="width:100%;font-size:0.8rem;padding:6px;" onclick="window.AIS.toggleUiFlag('jgst_${ses.code}')">
                      🔍 Fast-Finisher Bonus: Audit the Hidden AI Trap ${showStretch ? '▲' : '▼'}
                    </button>
                    ${
                      showStretch
                        ? `<div style="margin-top:6px;padding:9px 11px;background:#FFFBEB;border:1px solid #FDE68A;border-radius:8px;font-size:0.85rem;">
                            <strong>Question:</strong> ${esc(myPacket.stretchTrap)}<br>
                            <button class="btn warn" style="margin-top:6px;padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.toggleUiFlag('jgst_ans_${ses.code}')">Check Guardrail Key</button>
                            ${state.localUi['jgst_ans_' + ses.code] ? `<div style="margin-top:5px;color:#065F46;font-weight:700;">✓ ${esc(myPacket.stretchAns)}</div>` : ''}
                          </div>`
                        : ''
                    }
                  </div>`
                : ''
            }
          </div>

          <!-- Pod Teammate Live Check-Ins & Joint Corridor Dispatch Decision -->
          <div class="mini-card" style="background:#fff;border-top:5px solid var(--ok);">
            <div class="kicker" style="color:var(--ok);">POD TEAMWORK &amp; JOINT DISPATCH TICKET</div>
            <h3 style="margin:6px 0 8px;">Podmates Live Status (Everyone Pulls Weight)</h3>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
              ${(myPod.members || [])
                .map((m) => {
                  const ok = loggedUids.includes(m.uid);
                  return `<span class="badge ${ok ? 'badge-ok' : 'badge-warn'}">${ok ? '✓' : '⏳'} ${esc(m.displayName)} (${esc(m.roleTitle.slice(0, 20))})</span>`;
                })
                .join('')}
            </div>

            ${
              !allLogged
                ? `<div style="padding:16px;background:#FFFBEB;border:1px dashed #F59E0B;border-radius:10px;text-align:center;font-size:0.9rem;color:#92400E;">
                    <strong>🔒 Waiting for All Active Podmates to Verify Station Intel</strong><br>
                    Talk face-to-face! Once every podmate verifies their clue card on their own screen, your Joint Pod Dispatch Decision unlocks here.
                  </div>`
                : `<div>
                    <div style="font-weight:800;font-size:0.9rem;margin-bottom:8px;">
                      🔓 Step 2 (Talk Together): Choose Your Pod's Joint Corridor Dispatch Plan:
                    </div>
                    ${jg.decisions
                      .map((d, di) => {
                        const chosenIdx = myPod.podDecision?.choiceIdx;
                        let cls = 'opt-btn';
                        if (chosenIdx !== undefined) {
                          if (di === jg.bestDecision) cls += ' correct';
                          else if (di === chosenIdx) cls += ' wrong';
                        }
                        return `<button class="${cls}" style="font-size:0.86rem;" onclick="window.AIS.submitPodConsensus(${di})"><strong>Plan ${di + 1}:</strong> ${esc(d)}</button>`;
                      })
                      .join('')}
                    ${
                      myPod.podDecision
                        ? `<div style="margin-top:10px;padding:10px 12px;border-radius:9px;background:#ECFDF5;border:1px solid #6EE7B7;font-size:0.88rem;">
                            <strong>Submitted by ${esc(myPod.decisionByName || 'Pod')}:</strong>
                            ${myPod.podDecision.choiceIdx === jg.bestDecision ? '🎉 Optimal Corridor Plan! Every station clue connected cleanly.' : '⚠️ Review the green optimal plan above and check which station constraint was missed!'}
                          </div>`
                        : ''
                    }
                  </div>`
            }
          </div>
        </div>
      </div>

      <div style="text-align:right;margin-bottom:16px;">
        ${
          !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 4
            ? '<span class="badge badge-warn" style="padding:8px 14px;font-size:0.86rem;">🔒 Stage 4 (Work Ticket) unlocks when your instructor advances the shift</span>'
            : '<button class="btn cyan lg" onclick="window.AIS.goPhase(\'DELIVERABLE\')">Next: Individual Ops Decision Ticket →</button>'
        }
      </div>
    `;
  }

  // Fallback / Self-Paced / Smartboard Preview (All 4 Role Cards Open Side-by-Side)
  return `
    ${teacherJigsawHtml}
    ${twistBannerHtml}
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <div>
          <div class="kicker">4-ROLE PARTIAL INFO-GAP MISSION &bull; ${room ? 'WAITING FOR TEACHER POD DEAL' : 'OPEN SIDE-BY-SIDE MODE'}</div>
          <h2 style="margin:2px 0;">🤝 ${esc(jg.title)}</h2>
        </div>
        <button class="btn ghost" onclick="window.AIS.toggleUiFlag('jg_rev_${ses.code}')">
          ${state.localUi['jg_rev_' + ses.code] ? '🙈 Hide Debrief Key' : '🔓 Show Debrief Key'}
        </button>
      </div>
      <div style="padding:10px 14px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:8px;margin-bottom:12px;font-size:0.9rem;">
        <strong>🎯 Shared Mission:</strong> ${esc(jg.mission)}<br>
        <strong>📝 Blank Paper Goal:</strong> ${esc(jg.paperGoal)}
      </div>
      <div class="grid-2">
        ${jg.roles
          .map(
            (r) => `
          <div class="mini-card" style="background:#fff;border-top:4px solid ${esc(r.color)};">
            <span class="badge badge-info">${esc(r.badge)}</span>
            <h3 style="margin:6px 0;">${esc(r.title)}</h3>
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
              <strong>✓ Debrief Key:</strong> ${esc(jg.gapSummary)}
              <ul style="margin:6px 0 0;padding-left:20px;">${jg.resolutionPoints.map((rp) => `<li>${esc(rp)}</li>`).join('')}</ul>
            </div>`
          : ''
      }
    </div>
  `;
}

function mergeFallbackPacket(roles) {
  return roles[0];
}

/**
 * PHASE 4: Individual Ops Work Ticket + Project Milestone Touchpoint + Blank-Paper Check
 */
export function renderPhase4DeliverableHtml(state, ses) {
  const sc = ses.code;
  const bp = ses.deliverable;
  const draft = state.ticketDrafts[sc] || '';
  const pickedRule = state.ticketRulePick[sc] || ses.liveJigsaw.decisions[0];
  const wc = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const low = draft.toLowerCase();
  const submitted = !!state.ticketSubmitted[sc];

  const milestoneBanner = ses.projectMilestone
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">🏆 20-MARK INTEGRATED COURSE PROJECT &bull; ${esc(ses.projectMilestone.tag)}</div>
            <h2 style="margin:3px 0;">${esc(ses.projectMilestone.title)}</h2>
            <p style="margin:0;font-size:0.9rem;color:var(--muted);">${esc(ses.projectMilestone.instructions)}</p>
          </div>
          <button class="btn purple lg" onclick="window.AIS.switchMainTab('PROJECT')">
            🏗️ Open Squad Project Studio →
          </button>
        </div>
      </div>
    `
    : '';

  return `
    ${milestoneBanner}

    <div class="card accent-ok">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker" style="color:var(--ok);">INDIVIDUAL ACCOUNTABILITY WORK TICKET &bull; ${esc(sc)}</div>
          <h2 style="margin:4px 0;">✍️ ${esc(bp.title)}</h2>
        </div>
        ${submitted ? '<span class="badge badge-ok" style="font-size:0.86rem;padding:5px 11px;">✅ Logged to Shift Board (+50 XP)</span>' : ''}
      </div>

      <p style="margin:4px 0 8px;"><strong>Operational Prompt:</strong> ${decorateVocab(bp.prompt)}</p>
      <div style="padding:9px 12px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:8px;font-size:0.88rem;margin-bottom:12px;">
        <strong>📝 Classroom Rule (Low Screen Fatigue):</strong> Sketch your 4-step box diagram on <strong>blank A4 paper</strong> first, then log your crisp 15–40 word Shift Decision Summary below so your station clears!
      </div>

      <div class="grid-3" style="margin-bottom:12px;">
        ${(bp.checkpoints || [])
          .map((cp, idx) => {
            const grp = (bp.matchers || [])[idx] || '';
            const hit = grp && draft && grp.split('|').some((kw) => kw.trim() && low.includes(kw.trim().toLowerCase()));
            return `
            <div class="mini-card" style="background:#fff;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>Check #${idx + 1}</strong>
                <span class="badge ${hit ? 'badge-ok' : 'badge-info'}">${hit ? '✓ Covered' : 'Target'}</span>
              </div>
              <div style="font-size:0.84rem;color:var(--muted);margin-top:4px;">${esc(cp)}</div>
            </div>
          `;
          })
          .join('')}
      </div>

      <label class="field-label">1. Primary Safeguard / Strategy Selected</label>
      <select class="select" style="margin-bottom:10px;" onchange="window.AIS.pickTicketRule('${sc}', this.value)">
        ${ses.liveJigsaw.decisions
          .map((d) => `<option value="${esc(d)}" ${pickedRule === d ? 'selected' : ''}>${esc(d)}</option>`)
          .join('')}
      </select>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <label class="field-label" style="margin:0;">2. Your Plain-English Shift Handover Note (Helpful terms: ${esc(bp.keywords)})</label>
        <span class="badge ${wc >= 15 && wc <= 45 ? 'badge-ok' : 'badge-warn'}">${wc} words</span>
      </div>
      <textarea class="textarea" placeholder="Write 1–3 direct active sentences explaining the right tool and human safety check..." oninput="window.AIS.inputTicketText('${sc}', this.value)">${esc(draft)}</textarea>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
        <button class="btn ok lg" onclick="window.AIS.submitWorkTicket('${sc}')">
          ✅ Submit Shift Work Ticket
        </button>
        ${
          state.isTeacher || submitted
            ? `<button class="btn ghost" onclick="window.AIS.toggleUiFlag('bp_mod_${sc}')">
                ${state.localUi['bp_mod_' + sc] ? 'Hide Benchmark Answer' : '👁️ Compare Benchmark Model Answer'}
              </button>`
            : ''
        }
      </div>

      ${
        state.localUi['bp_mod_' + sc]
          ? `<div style="margin-top:12px;padding:12px 14px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:10px;font-size:0.9rem;">
              <strong>Full-Mark Benchmark Answer:</strong><br>"${esc(bp.modelAnswer)}"<br>
              <span style="font-size:0.84rem;color:var(--muted);"><strong>Why it works:</strong> ${esc(bp.whyWorks)}</span>
            </div>`
          : ''
      }
    </div>

    <div style="text-align:right;margin-bottom:16px;">
      ${
        !state.isTeacher && state.roomDoc && state.roomDoc.strictLock !== false && Number(state.roomDoc.maxUnlockedPhase || 1) < 5
          ? '<span class="badge badge-warn" style="padding:8px 14px;font-size:0.86rem;">🔒 Stage 5 (Live Multiplayer Arena) unlocks when your instructor launches the showdown</span>'
          : '<button class="btn purple lg" onclick="window.AIS.goPhase(\'ARENA\')">Next: Whole-Class Live Multiplayer Showdown →</button>'
      }
    </div>
  `;
}

/**
 * PHASE 5: Once-a-Lesson Synchronous Whole-Class Multiplayer Game Show Arena
 */
export function renderPhase5ArenaHtml(state, ses) {
  const room = state.roomDoc;
  const arena = room?.arena || null;
  const isTeacher = state.isTeacher;

  // Teacher Multiplayer Host Bar
  const selectedMode = arena?.mode || ses.recommendedArena || 'BLITZ';
  const modeMeta = ARENA_MODES[selectedMode] || ARENA_MODES.BLITZ;

  const teacherControlsHtml = isTeacher && room
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">LIVE MULTIPLAYER GAME SHOW HOST (${esc(ses.code)})</div>
            <h2 style="margin:2px 0;">🎮 Whole-Class Synchronous Arena Controls</h2>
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
                  🚀 Launch ${esc(modeMeta.title)} (${room.ramadanMode ? '5 Rounds • Ramadan' : '8 Rounds'})
                </button>`
              : ''
          }
          ${
            arena?.status === 'QUESTION'
              ? `<button class="btn warn lg" onclick="window.AIS.revealArenaRound()">
                  📊 Close Timer &amp; Reveal Round ${(arena.qIndex || 0) + 1} (${state.currentRoundAnswerCount || 0} Locked In)
                </button>`
              : ''
          }
          ${
            arena?.status === 'REVEAL'
              ? `<button class="btn cyan lg" onclick="window.AIS.nextArenaRound()">
                  ${arena.qIndex + 1 >= arena.totalQ ? '🏆 Show Final Podium!' : `▶ Launch Round ${arena.qIndex + 2} of ${arena.totalQ} →`}
                </button>`
              : ''
          }
        </div>
      </div>
    `
    : '';

  // If no live room is active, let the student play Solo Practice Showdown of this lesson's Arena!
  if (!room || !arena || arena.status === 'LOBBY') {
    const solo = state.soloArena;
    if (solo && solo.sessionCode === ses.code) {
      return renderSoloArenaPracticeHtml(solo, ses);
    }
    return `
      ${teacherControlsHtml}
      <div class="arena-stage" style="text-align:center;">
        <div class="kicker" style="color:#38BDF8;">ONCE-A-LESSON LIVE SYNCHRONOUS SHOWDOWN</div>
        <h1 style="margin:8px 0;font-size:1.75rem;">${modeMeta.icon} ${esc(modeMeta.title)} — ${esc(ses.code)}</h1>
        <p style="color:#CBD5E1;max-width:640px;margin:0 auto 18px;font-size:1rem;">
          ${esc(modeMeta.subtitle)}
        </p>
        ${
          room
            ? `<div style="padding:14px;background:rgba(255,255,255,0.09);border-radius:12px;display:inline-block;margin-bottom:12px;">
                📡 Connected to Live Room <strong>${esc(room.roomCode)}</strong> — Eyes on the Smartboard! Game starts as soon as the instructor launches Round 1.
              </div>`
            : `<button class="btn ok lg" onclick="window.AIS.startSoloArena('${ses.code}', '${selectedMode}')">
                🎮 Practice ${esc(modeMeta.title)} Solo Now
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
        <div class="kicker" style="color:#FDE68A;">🏁 ${esc(ses.code)} LIVE SHOWDOWN COMPLETE &bull; CORRIDOR SLA: ${arena.raidSla || 96}%</div>
        <h1 style="margin:6px 0 18px;font-size:1.9rem;">🏆 Winning Hub Pods &amp; Top Corridor Operators!</h1>

        <div class="grid-2" style="text-align:left;">
          <div style="background:rgba(255,255,255,0.09);border-radius:14px;padding:16px;">
            <div class="kicker" style="color:#34D399;">🥇 WINNING SAUDI HUB PODS (TEAM AVERAGE)</div>
            ${
              topPods.length === 0
                ? '<p style="color:#CBD5E1;">Great shift effort across the room!</p>'
                : topPods
                    .map(
                      (p, idx) => `
                    <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;margin-top:8px;background:rgba(255,255,255,${idx === 0 ? '0.18' : '0.07'});border-radius:10px;">
                      <strong>${idx === 0 ? '🏆' : `#${idx + 1}`} ${esc(p.hubBadge)} ${esc(p.podName)}</strong>
                      <span class="badge badge-ok">${p.avgScore} avg pts</span>
                    </div>
                  `
                    )
                    .join('')
            }
          </div>

          <div style="background:rgba(255,255,255,0.09);border-radius:14px;padding:16px;">
            <div class="kicker" style="color:#38BDF8;">⚡ TOP-5 INDIVIDUAL GOVERNORS</div>
            ${
              topPlayers.length === 0
                ? '<p style="color:#CBD5E1;">No scored taps recorded.</p>'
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
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <span class="badge badge-info" style="font-size:0.85rem;padding:5px 12px;">
          ${modeMeta.icon} ${esc(modeMeta.title)} &bull; ROUND ${qIdx + 1} OF ${arena.totalQ || 8}
        </span>
        <div style="display:flex;gap:10px;align-items:center;">
          ${
            arena.mode === 'RAID'
              ? `<span class="badge ${(arena.raidSla || 80) >= 90 ? 'badge-ok' : 'badge-warn'}" style="font-size:0.85rem;padding:5px 12px;">🏗️ Corridor Raid SLA: ${arena.raidSla || 80}%</span>`
              : ''
          }
          <span class="badge badge-warn" style="font-size:0.9rem;padding:5px 12px;" id="arenaCountdownPill">
            ${arena.roundOpen ? `⏱️ LIVE: ${state.arenaSecondsLeft ?? 18}s` : '🔒 Round Closed'}
          </span>
        </div>
      </div>

      <div style="background:#fff;color:var(--navy);border-radius:14px;padding:20px 22px;margin-bottom:14px;">
        <div class="kicker">${esc(qPrompt.tag || 'LIVE CORRIDOR CHALLENGE')}</div>
        <h2 style="margin:6px 0 0;font-size:1.32rem;line-height:1.35;">${esc(qPrompt.stem || '')}</h2>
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
              ✅ Answer Locked In! Watch the Smartboard for the live reveal...
            </div>`
          : ''
      }

      ${
        rev
          ? `<div style="margin-top:16px;padding:14px 16px;border-radius:12px;background:rgba(16,185,129,0.18);border:1px solid #34D399;">
              <div style="font-weight:800;color:#A7F3D0;margin-bottom:4px;">
                ${myTap !== undefined ? (myTap === rev.ans ? '🎉 YOU NAILED IT!' : '⚡ Check the Guardrail:') : `📊 Class Accuracy: ${rev.correctCount}/${rev.totalAns}`}
              </div>
              <div style="font-size:0.96rem;">${esc(rev.rationale)}</div>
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
        <div class="kicker" style="color:#34D399;">SOLO ARENA PRACTICE COMPLETE</div>
        <h1 style="margin:8px 0;">🏆 Score: ${solo.score} pts (${solo.correct}/${solo.deck.length} Correct)</h1>
        <button class="btn ok lg" onclick="window.AIS.startSoloArena('${ses.code}', '${solo.mode}')">↻ Play Again</button>
      </div>
    `;
  }
  const cur = solo.deck[solo.idx];
  return `
    <div class="arena-stage">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
        <span class="badge badge-info">ROUND ${solo.idx + 1} OF ${solo.deck.length}</span>
        <span class="badge badge-ok">Score: ${solo.score} (Streak ×${solo.streak})</span>
      </div>
      <div style="background:#fff;color:var(--navy);border-radius:14px;padding:18px 20px;">
        <div class="kicker">${esc(cur.tag)}</div>
        <h2 style="margin:6px 0 0;font-size:1.22rem;">${esc(cur.stem)}</h2>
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
 * Render Unwind Arcade View (3 Fast 60s Logistics Mini-Games)
 */
export function renderArcadeHtml(state) {
  const arc = state.arcade;
  let stageHtml = '';

  if (arc.active === 'belt') {
    const cur = arc.pool[arc.idx % arc.pool.length];
    stageHtml = arc.over
      ? `<div class="arena-stage" style="text-align:center;">
          <h2>🏁 Belt Rush Complete — ${arc.score} pts!</h2>
          <button class="btn ok" onclick="window.AIS.startArcade('belt')">Play Again</button>
        </div>`
      : `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-weight:800;">
            <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
            <span>⭐ ${arc.score} pts (Streak ×${arc.streak})</span>
            <span>${'❤️'.repeat(Math.max(0, arc.lives))}</span>
          </div>
          <div style="background:#fff;color:var(--navy);padding:18px;border-radius:12px;text-align:center;font-weight:800;font-size:1.12rem;margin-bottom:14px;">
            📦 ${esc(cur.text)}
          </div>
          <div class="grid-3">
            <button class="btn cyan lg" onclick="window.AIS.tapArcadeBelt(0)">📡 Lane 1: IoT &amp; Data</button>
            <button class="btn purple lg" onclick="window.AIS.tapArcadeBelt(1)">🧠 Lane 2: AI &amp; Prompts</button>
            <button class="btn ok lg" onclick="window.AIS.tapArcadeBelt(2)">⚙️ Lane 3: RPA &amp; Workflows</button>
          </div>
          <div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg || '')}</div>
        </div>`;
  } else if (arc.active === 'blitz') {
    const cur = arc.pool[arc.idx % arc.pool.length];
    stageHtml = arc.over
      ? `<div class="arena-stage" style="text-align:center;">
          <h2>⚡ Myth-Buster Blitz Complete — ${arc.score} pts!</h2>
          <button class="btn ok" onclick="window.AIS.startArcade('blitz')">Play Again</button>
        </div>`
      : `<div class="arena-stage">
          <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-weight:800;">
            <span>⏱️ <span id="arcTimerSpan">${arc.time}s</span></span>
            <span>⭐ ${arc.score} pts (Streak ×${arc.streak})</span>
          </div>
          <div style="background:#fff;color:var(--navy);padding:18px;border-radius:12px;text-align:center;font-weight:800;font-size:1.12rem;margin-bottom:14px;">
            "${esc(cur.stmt)}"
          </div>
          <div class="grid-2">
            <button class="btn ok lg" onclick="window.AIS.tapArcadeBlitz(true)">✅ TRUE</button>
            <button class="btn err lg" onclick="window.AIS.tapArcadeBlitz(false)">❌ FALSE / TRAP</button>
          </div>
          <div style="margin-top:10px;color:#FDE68A;font-weight:700;">${esc(arc.msg || '')}</div>
        </div>`;
  } else if (arc.active === 'rescue') {
    const cur = arc.pool[arc.idx];
    stageHtml = arc.over
      ? `<div class="arena-stage" style="text-align:center;">
          <h2>🏆 Hubs Rescued: ${arc.score} / ${arc.pool.length}!</h2>
          <button class="btn ok" onclick="window.AIS.startArcade('rescue')">New Mission</button>
        </div>`
      : `<div class="arena-stage">
          <div class="kicker" style="color:#38BDF8;">GATE ${arc.idx + 1} OF ${arc.pool.length} &bull; ${esc(cur.hub)}</div>
          <h2 style="margin:6px 0 12px;">🚨 ${esc(cur.crisis)}</h2>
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
      <div class="kicker">FAST-FINISHER &amp; REVISION MINI-GAMES</div>
      <h1 style="margin:6px 0;">🎮 AIS215 Smart Logistics Unwind Arcade</h1>
      <p style="margin:0;color:#CBD5E1;">Sharpen your instincts between shifts with 60-second logistics challenges.</p>
    </div>
    <div class="grid-3" style="margin-bottom:16px;">
      <div class="card accent-cyan">
        <h3 style="margin-top:0;">📦 Belt Rush (60s)</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Route incoming Saudi parcels into IoT/Data, AI/Prompts, or RPA/Workflows before the conveyor overflows!</p>
        <button class="btn cyan" onclick="window.AIS.startArcade('belt')">Play Belt Rush</button>
      </div>
      <div class="card accent-ok">
        <h3 style="margin-top:0;">🚨 Saudi Hub Rescue</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Save Jeddah, Riyadh, Dammam &amp; Yanbu terminals from real operational emergencies!</p>
        <button class="btn ok" onclick="window.AIS.startArcade('rescue')">Launch Rescue</button>
      </div>
      <div class="card accent-warn">
        <h3 style="margin-top:0;">⚡ Myth-Buster Blitz (45s)</h3>
        <p style="font-size:0.88rem;color:var(--muted);">Rapid-fire True/False duel busting common AIS215 exam traps!</p>
        <button class="btn warn" onclick="window.AIS.startArcade('blitz')">Start Blitz</button>
      </div>
    </div>
    ${stageHtml}
  `;
}
