import { getCurriculum, getTeacherPocket } from './course-loader.js?v=59';
import { ARENA_MODES, TILE_SHAPES } from './arena-engine.js';
import { renderExtraTimePanelHtml, renderExtraTimeBoardCardHtml } from './views-extra-time.js?v=59';
import { esc, getShiftPhases, getStageSlideRange } from './views-shift.js?v=59';
import { renderTeacherCollabRemoteCardHtml, renderProjectorCollabStageHtml } from './views-collab.js?v=59';

function getVideoYtId(v) {
  return String(v?.youtubeId || v?.id || '').trim();
}

function truncateAtWord(str, maxLen) {
  const s = String(str || '').trim();
  if (s.length <= maxLen) return s;
  const cut = s.lastIndexOf(' ', maxLen - 1);
  if (cut > maxLen * 0.45) return `${s.slice(0, cut).replace(/[,;&–—\-]+$/, '').trim()}…`;
  return `${s.slice(0, maxLen - 1).trim()}…`;
}

function renderStudentScreenPreviewBox({ badge, objective, bodyHtml }) {
  return `
    <div style="border:3px solid #0F172A;border-radius:16px;background:#FFFFFF;overflow:hidden;margin:10px 0 12px;box-shadow:0 4px 12px rgba(15,23,42,0.12);">
      <div style="background:#0F172A;color:#FFFFFF;padding:7px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span style="font-size:0.74rem;font-weight:900;letter-spacing:0.05em;">📱 STUDENT SCREEN RIGHT NOW</span>
        ${badge ? `<span style="font-size:0.68rem;font-weight:800;padding:2px 8px;border-radius:999px;background:#38BDF8;color:#0F172A;">${esc(badge)}</span>` : ''}
      </div>
      ${
        objective
          ? `<div style="padding:8px 12px;background:#F0F9FF;border-bottom:1.5px solid #BAE6FD;font-size:0.82rem;color:#0C4A6E;">
               <strong>🎯 Student Goal:</strong> ${esc(objective)}
             </div>`
          : ''
      }
      <div style="padding:11px 12px;font-size:0.83rem;color:#0F172A;">
        ${bodyHtml}
      </div>
    </div>
  `;
}

/**
 * SMARTPHONE TEACHER REMOTE & WHOLE-LESSON POCKET COCKPIT
 * Designed for 1-hand walking facilitation while synced live to the Smartboard & all student devices!
 */
export function renderMobileRemoteHtml(state, ses) {
  const CURRICULUM = getCurriculum();
  const isAis = (CURRICULUM?.courseCode || 'AIS215') === 'AIS215';
  const TEACHER_POCKET = getTeacherPocket();
  const SHIFT_PHASES = getShiftPhases();
  const room = state.roomDoc;
  const pocket = TEACHER_POCKET[ses.code] || {};
  const tab = state.remoteTab || 'REMOTE'; // 'REMOTE' | 'PROGRESS' | 'LESSON' | 'SOCRATIC'
  const onlineList = state.onlineStudents || [];
  const allPresence = state.presenceList || [];
  const pods = state.allPods || [];
  const delivs = state.deliverablesList || [];
  const openRooms = state.openTeacherRooms || [];

  const simDone = onlineList.filter((p) => p.stage1Done).length;
  const jigDone = onlineList.filter((p) => p.stage2Done).length;
  const tktDone = onlineList.filter((p) => p.stage3Done).length;
  const totalOn = onlineList.length;

  // Top compact status bar on Smartphone
  const statusHeader = `
    <div class="remote-header">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div>
          <div style="font-size:0.72rem;font-weight:800;letter-spacing:0.06em;color:#38BDF8;text-transform:uppercase;">
            📱 PHONE CONTROL &bull; ${esc(ses.code)} (${room?.ramadanMode ? '60 min' : '90 min'})
          </div>
          <div style="font-weight:800;font-size:1.02rem;line-height:1.25;margin-top:2px;">
            ${esc(ses.title)}
          </div>
        </div>
        ${
          room
            ? `<span class="badge badge-ok" style="font-size:0.86rem;padding:4px 10px;">● LIVE &bull; ${esc(room.cohortName || state.activeCourse || 'Class')} (${totalOn})</span>`
            : `<span class="badge badge-warn" style="font-size:0.8rem;">Free Study</span>`
        }
      </div>

      <div style="display:flex;gap:6px;align-items:center;margin-top:10px;">
        <select class="select" style="padding:7px 10px;font-size:0.86rem;font-weight:700;" onchange="window.AIS.selectSession(Number(this.value))">
          ${CURRICULUM.sessions
            .map(
              (s, idx) =>
                `<option value="${idx}" ${idx === state.sessionIdx ? 'selected' : ''}>${esc(s.code)} • ${esc(s.weekShort)} — ${esc(truncateAtWord(s.title, 34))}</option>`
            )
            .join('')}
        </select>
        <button class="btn ghost" style="padding:7px 10px;font-size:0.78rem;white-space:nowrap;" onclick="window.AIS.switchMainTab('PAPER')">📋 Sheets</button>
        <button class="btn ghost" style="padding:7px 10px;font-size:0.78rem;white-space:nowrap;" onclick="window.AIS.setTeacherViewMode('PROJECTOR')">🖥️ Smartboard</button>
      </div>
      ${
        room
          ? `<div style="margin-top:8px;padding:6px 10px;border-radius:8px;background:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.35);font-size:0.8rem;font-weight:800;color:#E0F2FE;">
              📊 Smartboard Now: ${esc(getStageSlideRange(ses, room.phase || 'BRIEFING'))}
            </div>`
          : ''
      }
    </div>
  `;

  const activeCohortObj = (state.cohortsList || []).find((c) => c.cohortId === state.activeCohortId) || null;
  const unlockClock = room?.autoUnlockAt
    ? (() => {
        const ms = Date.parse(room.autoUnlockAt);
        if (!Number.isFinite(ms)) return '';
        const d = new Date(ms + 3 * 3600 * 1000);
        return `${String(d.getUTCHours()).padStart(2, '0')}:${String(d.getUTCMinutes()).padStart(2, '0')}`;
      })()
    : '';
  const isTempRoom = !!(room && (room.isTempRoom || !room.cohortId));
  const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://slaksa.web.app';
  const tempJoinUrl = isTempRoom ? `${origin}/?room=${encodeURIComponent(room.roomCode)}` : `${origin}/`;

  const roomConnectCard = !room
    ? `
      <div class="card accent-cyan" style="margin-bottom:12px;padding:14px;">
        <div class="kicker">START LIVE CLASS (AUTO-UNLOCKS ON TIMETABLE)</div>
        ${
          (state.cohortsList || []).length
            ? `<div style="margin-top:8px;">
                <select class="select" style="width:100%;padding:8px 10px;font-size:0.86rem;font-weight:700;" onchange="window.AIS.selectTeacherCohort(this.value)">
                  <option value="">-- Choose a cohort (or use Temp Classroom) --</option>
                  ${(state.cohortsList || [])
                    .map(
                      (c) => `<option value="${esc(c.cohortId)}" ${c.cohortId === state.activeCohortId ? 'selected' : ''}>${esc(c.cohortName)} (${c.studentCount || 0} students)</option>`
                    )
                    .join('')}
                </select>
              </div>`
            : ''
        }
        <div style="display:grid;grid-template-columns:${activeCohortObj ? '1fr 1fr' : '1fr'};gap:8px;margin-top:8px;">
          ${
            activeCohortObj
              ? `<button class="btn ok" style="padding:11px 10px;" onclick="window.AIS.createLiveRoom(false)">▶ Lock ${esc(activeCohortObj.cohortName)}</button>`
              : ''
          }
          <button class="btn cyan" style="padding:11px 10px;" onclick="window.AIS.createLiveRoom(true)">🌐 Temp Class (Any Student)</button>
        </div>
        <div style="margin-top:7px;font-size:0.78rem;color:var(--muted);">
          Timetable auto-unlock: <strong>10:05</strong> (P1) &bull; <strong>12:05</strong> (P2) &bull; <strong>14:35</strong> (P3) Riyadh time.
        </div>
      </div>
    `
    : '';

  let bodyHtml = '';

  // TAB 1: DYNAMIC STEP-AWARE REMOTE CONTROL
  if (tab === 'REMOTE') {
    const curPhase = room?.phase || 'BRIEFING';
    const lk = pocket.liveKey || {};
    const arena = room?.arena || null;
    const selectedMode = arena?.mode || ses.recommendedArena || 'BLITZ';
    const modeMeta = ARENA_MODES[selectedMode] || ARENA_MODES.BLITZ;
    const mixerOpen = !!room?.liveMixer?.active || !!state.localUi?.remoteMixerOpen;

    // Step-specific live control panel that genuinely changes whenever the teacher taps Step 1..5!
    let activeStepPanelHtml = '';
    if (room) {
      if (curPhase === 'BRIEFING') {
        const pillars = ses.stage1?.pillars || [];
        const focusedPoint = room.focusPointIdx != null ? pillars[room.focusPointIdx] : null;
        const previewBody = focusedPoint
          ? `
            <div style="font-weight:900;font-size:0.9rem;color:#0369A1;margin-bottom:4px;">${esc(focusedPoint.title)}</div>
            <div style="font-size:0.82rem;color:#334155;margin-bottom:6px;">${esc(truncateAtWord(focusedPoint.body || '', 160))}</div>
            <div style="font-size:0.78rem;color:#065F46;font-weight:700;">✓ 4-question practice drill on this 1 point only.</div>
          `
          : `
            <div style="font-weight:800;font-size:0.82rem;margin-bottom:4px;">All ${pillars.length} Key Points + Warm-Up Lab:</div>
            <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">
              ${pillars.map((p, i) => `<span style="padding:2px 8px;border-radius:999px;background:#F1F5F9;border:1px solid #CBD5E1;font-size:0.75rem;font-weight:700;">${i + 1}. ${esc(truncateAtWord(p.title, 28))}</span>`).join('')}
            </div>
            ${ses.stage1?.lab?.title ? `<div style="font-size:0.79rem;color:#334155;"><strong>Warm-Up Activity:</strong> ${esc(ses.stage1.lab.title)} — ${esc(truncateAtWord(ses.stage1.lab.prompt || '', 110))}</div>` : ''}
          `;
        activeStepPanelHtml = `
          <div class="card accent-cyan" style="padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="kicker" style="color:#0369A1;">STEP 1 CONTROLS (${esc(getStageSlideRange(ses, 'BRIEFING'))})</span>
              <button class="btn ${room.focusPointIdx == null ? 'cyan' : 'ghost'}" style="padding:4px 9px;font-size:0.74rem;" onclick="window.AIS.setRoomFocusPoint(null)">All Points</button>
            </div>
            ${
              pillars.length
                ? `<div style="font-size:0.8rem;color:var(--muted);margin-bottom:6px;font-weight:700;">🎯 Push 1 single point to all student phones:</div>
                   <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;">
                     ${pillars
                       .map((p, idx) => {
                         const active = room.focusPointIdx === idx;
                         const shortPt = truncateAtWord(p.title, 26);
                         return `<button class="btn ${active ? 'cyan' : 'ghost'}" style="padding:9px 8px;font-size:0.78rem;text-align:left;justify-content:flex-start;" onclick="window.AIS.setRoomFocusPoint(${idx})">${idx + 1}. ${esc(shortPt)}</button>`;
                       })
                       .join('')}
                   </div>`
                : ''
            }

            ${renderStudentScreenPreviewBox({
              badge: focusedPoint ? `Focus Point ${room.focusPointIdx + 1}` : 'All Points',
              objective: focusedPoint
                ? `Learn "${focusedPoint.title}" and pass its 4-question check.`
                : `Read the ${pillars.length} lesson ideas and finish the Step 1 warm-up activity.`,
              bodyHtml: previewBody
            })}

            ${
              ses.audioFile && String(ses.audioFile).trim()
                ? `<div style="margin-bottom:8px;">
                     <div style="font-size:0.76rem;font-weight:800;color:var(--navy);margin-bottom:4px;">🔊 Lesson Audio (Teacher Play):</div>
                     <audio controls preload="metadata" style="width:100%;" src="${esc(ses.audioFile)}"></audio>
                   </div>`
                : ''
            }
            ${
              pocket.trapFix
                ? `<div style="padding:8px 10px;background:#FEF2F2;border-left:4px solid #DC2626;border-radius:6px;font-size:0.82rem;color:#7F1D1D;">
                     <strong>🔒 Teacher Note — #1 Trap:</strong> ${esc(pocket.trapFix)}
                   </div>`
                : ''
            }
          </div>
        `;
      } else if (curPhase === 'SIMULATOR') {
        const simPct = totalOn > 0 ? Math.round((simDone / totalOn) * 100) : 0;
        const simControls = ses.aiSim?.controls || [];
        const step2Title = String(CURRICULUM.simTabLabel || 'LAB').replace(/^\d+\.\s*/, '').toUpperCase();
        const studentQList = simControls
          .map((ctrl, idx) => `<div style="padding:5px 8px;background:#F8FAFC;border-radius:6px;margin-bottom:4px;font-size:0.8rem;"><strong>${idx + 1}.</strong> ${esc(String(ctrl.label || '').replace(/^\d+\.\s*/, ''))}</div>`)
          .join('');
        const fullKeyList = simControls.length
          ? simControls.map((ctrl, idx) => {
              const stem = String(ctrl.label || `Q${idx + 1}`).replace(/^\d+\.\s*/, '');
              const win = ctrl.opts?.[ctrl.best] || '';
              return `<div style="margin-bottom:4px;"><strong>${idx + 1}.</strong> ${esc(stem)}<br><span style="color:#065F46;font-weight:800;">→ ✅ ${esc(win)}</span></div>`;
            }).join('')
          : (lk.simWinningSwitches || []).map((sw) => `• ${esc(String(sw).replace(/^(\d+\.\s+)\1+/, '$1'))}`).join('<br>') || 'Check Lesson tab for full key.';

        activeStepPanelHtml = `
          <div class="card accent-cyan" style="padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="kicker" style="color:var(--cyan);">STEP 2 CONTROLS &bull; ${esc(step2Title)} (${esc(getStageSlideRange(ses, 'SIMULATOR'))})</span>
              <span style="font-size:0.82rem;font-weight:900;color:var(--ok);">${simDone}/${totalOn} Done (${simPct}%)</span>
            </div>
            <div class="sim-track" style="height:10px;margin-bottom:8px;">
              <div class="sim-fill" style="width:${Math.max(6, simPct)}%;"></div>
            </div>

            ${renderStudentScreenPreviewBox({
              badge: `${simControls.length || 3} Choices`,
              objective: isAis
                ? 'Choose the 3 right switches and run the 100-Truck Test to save time and cost.'
                : `Pick the best answer for all ${simControls.length || 3} checks and score 3/3.`,
              bodyHtml: `
                <div style="font-weight:800;font-size:0.88rem;margin-bottom:6px;">${esc(ses.aiSim?.title || '')}</div>
                ${studentQList || `<div>${esc(ses.aiSim?.brief || 'Pick 1 best answer in each box.')}</div>`}
              `
            })}

            <div class="mini-card" style="background:#ECFDF5;border-left:4px solid #10B981;font-size:0.82rem;">
              <strong>🔒 Teacher Answer Key (Hidden from Students):</strong>
              <div style="margin-top:5px;">${fullKeyList}</div>
            </div>
            ${
              lk.simTrapDebrief
                ? `<div style="margin-top:8px;padding:7px 10px;background:#FFFBEB;border-left:4px solid #D97706;border-radius:6px;font-size:0.82rem;color:#78350F;">
                     <strong>🔒 Coaching Tip:</strong> ${esc(lk.simTrapDebrief)}
                   </div>`
                : ''
            }
          </div>
        `;
      } else if (curPhase === 'JIGSAW') {
        const solvedPods = pods.filter((p) => p.solved).length;
        const jgRoles = ses.liveJigsaw?.roles || [];
        const studentPreviewBody = room.eyesUpLocked
          ? `<div style="text-align:center;padding:8px 6px;background:#FEF3C7;border-radius:10px;border:1.5px solid #F59E0B;">
               <div style="font-weight:900;font-size:0.95rem;color:#92400E;">👀 EYES UP ON THE SMARTBOARD</div>
               <div style="font-size:0.8rem;color:#78350F;margin-top:3px;">Students only see their talking starter &amp; group mission.</div>
             </div>`
          : `
             <div style="font-weight:800;font-size:0.86rem;margin-bottom:5px;">${esc(ses.liveJigsaw?.title || 'Team Card Activity')}</div>
             <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">
               ${jgRoles.map((r) => `<span style="padding:2px 8px;border-radius:999px;background:#F5F3FF;border:1px solid #DDD6FE;color:#5B21B6;font-size:0.74rem;font-weight:700;">${esc(r.badge || '')} ${esc(truncateAtWord(r.title || '', 26))}</span>`).join('')}
             </div>
             ${room.activeTwist ? `<div style="padding:5px 8px;border-radius:6px;background:#FEF3C7;border:1px solid #FCD34D;color:#92400E;font-size:0.78rem;font-weight:700;">⚡ Live Twist Shown: ${esc(room.activeTwist.text)}</div>` : `<div style="font-size:0.78rem;color:#475569;">Each student sees ONLY their private role facts + "Say:" starter.</div>`}
           `;
        activeStepPanelHtml = `
          <div class="card accent-purple" style="padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="kicker" style="color:var(--purple);">STEP 3 CONTROLS &bull; TEAM CARDS (${esc(getStageSlideRange(ses, 'JIGSAW'))})</span>
              <span class="badge badge-purple">${solvedPods}/${pods.length} Solved</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:6px;">
              <button class="btn purple" style="padding:11px 10px;" onclick="window.AIS.generateLiveJigsawPods()">
                ⚡ Deal Pods (${totalOn} Live)
              </button>
              <button class="btn cyan" style="padding:11px 10px;" onclick="window.AIS.slotUnassignedStudents()">
                + Slot Late Joiners
              </button>
              <button class="btn ${room.eyesUpLocked ? 'ok' : 'ghost'}" style="padding:11px 10px;" onclick="window.AIS.toggleEyesUpLock()">
                ${room.eyesUpLocked ? '🔓 Unlock Screens' : '👀 Eyes-Up Lock'}
              </button>
              <button class="btn ${room.activeTwist ? 'err' : 'warn'}" style="padding:11px 10px;" onclick="window.AIS.broadcastWorkplaceTwist()">
                ${room.activeTwist ? '🔕 Clear Twist' : '⚡ Fire Live Twist'}
              </button>
            </div>

            ${renderStudentScreenPreviewBox({
              badge: room.eyesUpLocked ? 'Locked' : `${pods.length} Pods`,
              objective: 'Share your private role facts aloud, listen to your team, and agree on 1 plan.',
              bodyHtml: studentPreviewBody
            })}

            ${
              lk.jigsawWinningPlan
                ? `<div class="mini-card" style="background:#ECFDF5;border-left:4px solid #10B981;font-size:0.82rem;">
                     <strong>🔒 Teacher Winning Plan (Hidden from Students):</strong> ${esc(lk.jigsawWinningPlan)}
                   </div>`
                : ''
            }
          </div>
        `;
      } else if (curPhase === 'DELIVERABLE') {
        const tktPct = totalOn > 0 ? Math.round((tktDone / totalOn) * 100) : 0;
        const kws = String(ses.deliverable?.keywords || '').split(',').map((k) => k.trim()).filter(Boolean);
        activeStepPanelHtml = `
          <div class="card accent-ok" style="padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:6px;">
              <span class="kicker" style="color:var(--ok);">STEP 4 CONTROLS &bull; EXIT CHECK (${esc(getStageSlideRange(ses, 'DELIVERABLE'))})</span>
              <span class="badge badge-ok">${tktDone}/${totalOn} Done (${tktPct}%)</span>
            </div>

            ${renderStudentScreenPreviewBox({
              badge: '30–40 Words',
              objective: 'Write a short 30–40 word answer on blank paper, then tick all 3 self-checks.',
              bodyHtml: `
                <div style="font-weight:800;font-size:0.84rem;margin-bottom:4px;">${esc(ses.deliverable?.title || 'Exit Check')}</div>
                <div style="font-size:0.81rem;color:#334155;margin-bottom:6px;">${esc(ses.deliverable?.prompt || '')}</div>
                ${kws.length ? `<div style="display:flex;gap:4px;flex-wrap:wrap;">${kws.map((kw) => `<span style="padding:2px 7px;border-radius:999px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:0.72rem;font-weight:700;">${esc(kw)}</span>`).join('')}</div>` : ''}
              `
            })}

            ${
              delivs.length
                ? `<div style="margin-bottom:8px;">
                     <div style="font-size:0.74rem;font-weight:800;color:var(--muted);margin-bottom:4px;">LATEST SUBMITTED (${delivs.length}):</div>
                     ${delivs.slice(0, 3).map((d) => `<div style="font-size:0.82rem;padding:5px 8px;background:#F8FAFC;border-radius:6px;margin-bottom:4px;"><strong>${esc(d.displayName)}:</strong> ${esc(truncateAtWord(d.ticketText || d.selectedOption || 'Submitted', 85))}</div>`).join('')}
                   </div>`
                : `<div style="font-size:0.82rem;color:var(--muted);margin-bottom:8px;">Waiting for students to submit their Exit Check…</div>`
            }
            ${
              ses.deliverable?.modelAnswer
                ? `<div class="mini-card" style="background:#ECFDF5;border-left:4px solid #10B981;font-size:0.82rem;">
                     <strong>🔒 Teacher Model Answer (Hidden from Students):</strong> ${esc(ses.deliverable.modelAnswer)}
                   </div>`
                : ''
            }
          </div>
        `;
      } else {
        const arenaPreviewBody = !arena || arena.status === 'LOBBY' || arena.status === 'PODIUM'
          ? `<div style="text-align:center;padding:8px;font-size:0.84rem;color:#334155;">
               <strong>${arena?.status === 'PODIUM' ? '🏆 Podium / Final Scores Shown!' : `🎮 Waiting Lobby — ${esc(modeMeta.title)}`}</strong><br>
               <span style="font-size:0.78rem;color:#64748B;">Students see a "Get Ready!" screen until you tap Start.</span>
             </div>`
          : arena.status === 'QUESTION'
          ? `<div style="font-weight:800;font-size:0.84rem;margin-bottom:6px;">R${(arena.qIndex || 0) + 1}/${arena.totalQ}: ${esc(arena.questionPrompt?.stem || '')}</div>
             <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;">
               ${(arena.questionPrompt?.options || []).map((o, i) => `<div style="padding:5px 7px;border-radius:6px;background:#F1F5F9;border:1px solid #CBD5E1;font-size:0.76rem;font-weight:700;">${String.fromCharCode(65 + i)}) ${esc(truncateAtWord(o, 40))}</div>`).join('')}
             </div>`
          : `<div style="padding:6px 8px;border-radius:8px;background:#ECFDF5;border:1px solid #6EE7B7;color:#065F46;font-size:0.82rem;font-weight:800;">
               ✅ Answer Revealed: ${arena.revealAnswer?.correctCount || 0}/${arena.revealAnswer?.totalAns || 0} right &bull; ${esc(arena.revealAnswer?.rationale || '')}
             </div>`;
        activeStepPanelHtml = `
          <div class="card accent-warn" style="padding:14px;">
            <div class="kicker" style="color:var(--warn);margin-bottom:8px;">STEP 5 CONTROLS &bull; ${room.ramadanMode ? '8' : '10'}-ROUND GAME (${esc(getStageSlideRange(ses, 'ARENA'))})</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              ${Object.values(ARENA_MODES)
                .map(
                  (m) => `
                <button class="btn ${selectedMode === m.id ? 'purple' : 'ghost'}" style="padding:5px 9px;font-size:0.78rem;flex:1;" onclick="window.AIS.selectArenaMode('${m.id}')">
                  ${m.icon} ${esc(m.id === 'ROGUE_AI' ? 'Spot Mistake' : m.id === 'RAID' ? 'Route Rescue' : 'Speed Quiz')}
                </button>
              `
                )
                .join('')}
            </div>

            ${renderStudentScreenPreviewBox({
              badge: arena?.status || 'LOBBY',
              objective: 'Read each short question fast and tap the best answer (A–D) before time runs out.',
              bodyHtml: arenaPreviewBody
            })}

            ${
              !arena || arena.status === 'LOBBY' || arena.status === 'PODIUM'
                ? `<button class="btn ok lg" style="width:100%;" onclick="window.AIS.startArenaShowdown('${selectedMode}')">
                    🚀 Start ${esc(modeMeta.title)} (${room.ramadanMode ? '8' : '10'} Rounds)
                  </button>`
                : ''
            }
            ${
              arena?.status === 'QUESTION'
                ? `<button class="btn warn lg" style="width:100%;" onclick="window.AIS.revealArenaRound()">
                    📊 Close Timer &amp; Reveal Answer (${state.currentRoundAnswerCount || 0}/${totalOn} In)
                  </button>`
                : ''
            }
            ${
              arena?.status === 'REVEAL'
                ? `<button class="btn cyan lg" style="width:100%;" onclick="window.AIS.nextArenaRound()">
                    ${arena.qIndex + 1 >= arena.totalQ ? '🏆 Show Final Podium on Smartboard!' : `▶ Launch Round ${arena.qIndex + 2} of ${arena.totalQ} →`}
                  </button>`
                : ''
            }
          </div>
        `;
      }
    }

    bodyHtml = `
      ${roomConnectCard}

      ${
        room
          ? `
        <div class="card" style="padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="kicker">TAP A STEP TO BROADCAST &amp; SWITCH CONTROLS</span>
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              <button class="btn ${room.strictLock !== false ? 'ok' : 'ghost'}" style="padding:4px 8px;font-size:0.74rem;" onclick="window.AIS.toggleRoomStrictLock()">
                ${room.strictLock !== false ? '🔒 Lock ON' : '🔓 Free Pace'}
              </button>
              <button class="btn warn" style="padding:4px 8px;font-size:0.74rem;" onclick="window.AIS.resetLiveClassActivities()">
                ↺ Reset Class
              </button>
              <button class="btn ${room.ramadanMode ? 'warn' : 'ghost'}" style="padding:4px 8px;font-size:0.74rem;" title="Toggle 60 min vs 90 min class timing" onclick="window.AIS.toggleRoomRamadan()">
                ${room.ramadanMode ? '⏱️ 60 min' : '⏱️ 90 min'}
              </button>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;padding:6px 9px;background:#F8FAFC;border:1px solid var(--bdr);border-radius:8px;font-size:0.78rem;">
            <div>
              ${
                isTempRoom
                  ? `<strong style="color:#0369A1;">🌐 TEMP CODE: ${esc(room.roomCode)}</strong>`
                  : `<strong style="color:#065F46;">👥 Cohort: ${esc(room.cohortName || room.cohortId)}</strong>`
              }
              ${unlockClock ? ` &bull; <span style="color:var(--muted);font-weight:700;">🔓 Auto-unlocks ${esc(unlockClock)}</span>` : ''}
            </div>
            <div style="display:flex;gap:4px;">
              ${isTempRoom ? `<button class="btn ghost" style="padding:3px 7px;font-size:0.72rem;" onclick="window.AIS.toggleUiFlag('remoteTempQr')">QR</button>` : ''}
              <button class="btn ghost" style="padding:3px 7px;font-size:0.72rem;" onclick="window.AIS.extendLiveRoomAutoUnlock(15)">+15m</button>
            </div>
          </div>

          ${
            isTempRoom && state.localUi?.remoteTempQr
              ? `<div style="text-align:center;margin-bottom:8px;padding:10px;background:#fff;border:1.5px solid #BAE6FD;border-radius:10px;">
                   <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(tempJoinUrl)}" alt="Temp room QR" width="120" height="120" style="border-radius:8px;">
                   <div style="font-size:0.8rem;font-weight:800;margin-top:4px;">Temp Room: ${esc(room.roomCode)}</div>
                 </div>`
              : ''
          }

          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="btn ${room.eyesUpLocked ? 'warn' : 'ghost'}" style="flex:1 1 140px;padding:7px 9px;font-size:0.78rem;" onclick="window.AIS.toggleGlobalEyesUp()">
              ${room.eyesUpLocked ? '👀 Look at Board: ON' : '👀 Look at Board: OFF'}
            </button>
            ${
              ses.googleSlidesId
                ? `<button type="button" class="btn ${room.showSlidesOnStudentPhones ? 'ok' : 'ghost'}" style="flex:1 1 140px;padding:7px 9px;font-size:0.78rem;" onclick="window.AIS.toggleStudentSlides()">
                     ${room.showSlidesOnStudentPhones ? '📽️ Phone Slides: ON' : '📽️ Phone Slides: OFF'}
                   </button>`
                : ''
            }
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px;">
            ${(() => {
              const remoteBoardMode = getActiveBoardMode(state, ses);
              const hasSlidesRemote = !!ses.googleSlidesId;
              return `
                ${hasSlidesRemote ? `<button type="button" class="btn ${remoteBoardMode === 'SLIDES' ? 'ok' : 'ghost'}" style="flex:1 1 auto;padding:6px 8px;font-size:0.75rem;" onclick="window.AIS.setBoardMode('SLIDES')">📽️ Slides</button>` : ''}
                ${getVideoYtId(ses.videos?.[0]) ? `<button type="button" class="btn ${remoteBoardMode === 'VIDEO_0' ? 'cyan' : 'ghost'}" style="flex:1 1 auto;padding:6px 8px;font-size:0.75rem;" onclick="window.AIS.setBoardMode('VIDEO_0')">▶ Vid 1</button>` : ''}
                ${getVideoYtId(ses.videos?.[1]) ? `<button type="button" class="btn ${remoteBoardMode === 'VIDEO_1' ? 'cyan' : 'ghost'}" style="flex:1 1 auto;padding:6px 8px;font-size:0.75rem;" onclick="window.AIS.setBoardMode('VIDEO_1')">▶ Vid 2</button>` : ''}
                ${ses.audioFile ? `<button type="button" class="btn ${isBoardAudioOpen(state, ses) ? 'cyan' : 'ghost'}" style="flex:1 1 auto;padding:6px 8px;font-size:0.75rem;" onclick="window.AIS.toggleBoardAudio()">${isBoardAudioOpen(state, ses) ? '🔊 Audio: ON' : '🔊 Audio'}</button>` : ''}
                <button type="button" class="btn ${remoteBoardMode === 'STAGE' ? 'cyan' : 'ghost'}" style="flex:1 1 auto;padding:6px 8px;font-size:0.75rem;" onclick="window.AIS.setBoardMode('STAGE')">⚡ Activity</button>
              `;
            })()}
          </div>

          <div class="remote-phase-grid">
            ${SHIFT_PHASES.map(
              (ph) => `
              <button class="remote-tile ${curPhase === ph.id ? 'active' : ''}" onclick="window.AIS.setRoomPhase('${ph.id}')">
                <span style="font-size:0.72rem;opacity:0.85;">STEP ${ph.num} &middot; ${esc(getStageSlideRange(ses, ph.id))}</span>
                <strong>${esc(ph.label.replace(/^\d+\.\s*/, ''))}</strong>
              </button>
            `
            ).join('')}
          </div>
        </div>

        ${activeStepPanelHtml}

        ${renderTeacherCollabRemoteCardHtml(state, ses)}

        <div class="card accent-ok" style="padding:12px 14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span class="kicker" style="color:var(--ok);">🎲 PAIRS &amp; WORD BOMB (ANYTIME)</span>
            <div style="display:flex;gap:5px;">
              ${room.liveMixer?.active ? `<button class="btn err" style="padding:4px 9px;font-size:0.74rem;" onclick="window.AIS.stopLiveMixer()">⏹ Stop</button>` : ''}
              <button class="btn ghost" style="padding:4px 9px;font-size:0.74rem;" onclick="window.AIS.toggleUiFlag('remoteMixerOpen')">${mixerOpen ? 'Hide ▲' : 'Open ▼'}</button>
            </div>
          </div>
          ${
            mixerOpen
              ? `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
                   <button class="btn ok" style="padding:10px 8px;font-size:0.82rem;" onclick="window.AIS.startLiveMixer('SPEED_PAIRS')">🔀 Random Pairs</button>
                   <button class="btn cyan" style="padding:10px 8px;font-size:0.82rem;" onclick="window.AIS.startLiveMixer('HALF_MATCH')">🧩 Half-Match</button>
                   <button class="btn purple" style="padding:10px 8px;font-size:0.82rem;" onclick="window.AIS.startLiveMixer('BINGO')">🕵️ Find Someone</button>
                   <button class="btn warn" style="padding:10px 8px;font-size:0.82rem;" onclick="window.AIS.startLiveMixer('WORD_BOMB')">🔥 Word Bomb</button>
                 </div>`
              : ''
          }
          ${
            room.liveMixer?.active
              ? renderStudentScreenPreviewBox({
                  badge: `Mixer Round ${room.liveMixer.round || 1}`,
                  objective: room.liveMixer.mode === 'SPEED_PAIRS'
                    ? 'Find your matched partner in the room and talk for 60 seconds.'
                    : room.liveMixer.mode === 'HALF_MATCH'
                    ? 'Walk around to find the classmate with your matching half.'
                    : room.liveMixer.mode === 'BINGO'
                    ? 'Ask classmates questions to tick all 4 boxes on your 2×2 card.'
                    : 'Say a word from today’s lesson fast before the timer buzzes!',
                  bodyHtml: `<div style="font-weight:800;color:#065F46;">Active Mixer: ${esc(room.liveMixer.mode)}</div>`
                })
              : ''
          }
        </div>

        <div style="display:flex;gap:8px;margin-bottom:14px;">
          <button class="btn ghost" style="flex:1;" onclick="window.AIS.refreshOpenRooms()">↻ Refresh Sync</button>
          <button class="btn err" style="flex:1;" onclick="window.AIS.closeLiveRoom()">✕ End Live Room</button>
        </div>
      `
          : `
        <div class="card" style="text-align:center;color:var(--muted);">
          Pick a cohort above to lock only that group (auto-unlocks on timetable), or start a <strong>Temp Class</strong> for mixed students.
        </div>
      `
      }
    `;
  }

  // TAB 2: LIVE SYNCED STUDENT & POD PROGRESS
  else if (tab === 'PROGRESS') {
    const pf = state.remoteProgressFilter || 'ALL';
    const filteredStudents = allPresence.filter((p) => {
      if (pf === 'HELP') return !p.stage1Done || !p.stage2Done;
      if (pf === 'DONE') return p.stage1Done && p.stage3Done;
      return true;
    });

    const pct = (n) => (totalOn > 0 ? Math.round((n / totalOn) * 100) : 0);

    bodyHtml = `
      ${roomConnectCard}
      <div class="card" style="padding:14px;">
        <div class="kicker">LIVE CLASSROOM PULSE (${totalOn} ONLINE RIGHT NOW)</div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:8px;">
          <div class="mini-card" style="padding:9px;text-align:center;">
            <div style="font-size:0.72rem;color:var(--muted);font-weight:700;">${isAis ? '100-SHIP SIM' : 'STEP 2 CHECK'}</div>
            <div style="font-size:1.15rem;font-weight:900;color:var(--cyan);">${simDone}/${totalOn}</div>
            <div style="font-size:0.72rem;color:var(--ok);font-weight:700;">${pct(simDone)}%</div>
          </div>
          <div class="mini-card" style="padding:9px;text-align:center;">
            <div style="font-size:0.72rem;color:var(--muted);font-weight:700;">JIGSAW CLUE</div>
            <div style="font-size:1.15rem;font-weight:900;color:var(--purple);">${jigDone}/${totalOn}</div>
            <div style="font-size:0.72rem;color:var(--ok);font-weight:700;">${pct(jigDone)}%</div>
          </div>
          <div class="mini-card" style="padding:9px;text-align:center;">
            <div style="font-size:0.72rem;color:var(--muted);font-weight:700;">WORK TICKET</div>
            <div style="font-size:1.15rem;font-weight:900;color:var(--ok);">${tktDone}/${totalOn}</div>
            <div style="font-size:0.72rem;color:var(--ok);font-weight:700;">${pct(tktDone)}%</div>
          </div>
        </div>

        <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:10px;">
          ${[
            ['ALL', `All (${allPresence.length})`],
            ['HELP', '⏳ Needs Coaching'],
            ['PODS', `🤝 Pods (${pods.length})`],
            ['TICKETS', `📝 Tickets (${delivs.length})`]
          ]
            .map(
              ([k, lbl]) => `
            <button class="btn ${pf === k ? 'cyan' : 'ghost'}" style="padding:5px 9px;font-size:0.78rem;" onclick="window.AIS.setRemoteProgressFilter('${k}')">${lbl}</button>
          `
            )
            .join('')}
        </div>
      </div>

      ${
        pf === 'PODS'
          ? pods.length === 0
            ? '<div class="card">No pods dealt yet. Switch to Remote tab and tap <strong>Deal Pods</strong>.</div>'
            : pods
                .map((pod) => {
                  const totalM = (pod.memberUids || []).length;
                  const loggedM = (pod.loggedUids || []).length;
                  const ready = pod.unlockOverride || loggedM >= totalM;
                  return `
                  <div class="card ${pod.solved ? 'accent-ok' : 'accent-cyan'}" style="padding:13px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <strong>${esc(pod.hubBadge)} ${esc(pod.podName)}</strong>
                      <span class="badge ${pod.solved ? 'badge-ok' : 'badge-warn'}">${pod.solved ? '✓ Solved' : `${loggedM}/${totalM} Verified`}</span>
                    </div>
                    <div style="margin-top:6px;font-size:0.84rem;">
                      ${(pod.members || [])
                        .map((m) => {
                          const ok = (pod.loggedUids || []).includes(m.uid);
                          return `<div>${ok ? '✅' : '⏳'} <strong>${esc(m.displayName)}</strong> — ${esc(m.roleTitle)}</div>`;
                        })
                        .join('')}
                    </div>
                    ${
                      !ready
                        ? `<button class="btn warn" style="width:100%;margin-top:8px;padding:7px;font-size:0.8rem;" onclick="window.AIS.healPod('${esc(pod.podId)}')">🩹 1-Tap Heal / Merge Stalled Seat</button>`
                        : ''
                    }
                  </div>
                `;
                })
                .join('')
          : pf === 'TICKETS'
            ? delivs.length === 0
              ? '<div class="card">No Work Tickets submitted yet.</div>'
              : delivs
                  .map(
                    (d) => `
                  <div class="card accent-ok" style="padding:13px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <strong>👤 ${esc(d.displayName)}</strong>
                      <span class="badge badge-ok">${esc(d.sessionCode)}</span>
                    </div>
                    <div style="font-size:0.82rem;color:var(--cyan);font-weight:700;margin-top:4px;">${esc(d.selectedOption || '')}</div>
                    <p style="margin:5px 0 0;font-size:0.88rem;">"${esc(d.ticketText || '')}"</p>
                  </div>
                `
                  )
                  .join('')
            : filteredStudents.length === 0
              ? '<div class="card">Waiting for trainees to join your Live Room...</div>'
              : filteredStudents
                  .map((p) => {
                    const isOn = onlineList.some((o) => o.uid === p.uid);
                    return `
                    <div class="card" style="padding:11px 13px;margin-bottom:8px;">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <div>
                          <strong>${esc(p.displayName)}</strong>
                          <span style="font-size:0.78rem;color:var(--muted);">(${esc(p.traineeId || '')})</span>
                        </div>
                        <span class="badge ${isOn ? 'badge-ok' : 'badge-warn'}">${isOn ? '● Live' : '○ Idle'}</span>
                      </div>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                        <span class="badge ${p.stage1Done ? 'badge-ok' : 'badge-info'}">Sim: ${p.stage1Done ? (p.stage1Score || 98) + '%' : '…'}</span>
                        <span class="badge ${p.stage2Done ? 'badge-ok' : 'badge-info'}">Jigsaw: ${p.stage2Done ? '✓' : '…'}</span>
                        <span class="badge ${p.stage3Done ? 'badge-ok' : 'badge-info'}">Ticket: ${p.stage3Done ? '✓' : '…'}</span>
                        ${p.podId ? `<span class="badge badge-purple">${esc(p.podId)}</span>` : ''}
                      </div>
                    </div>
                  `;
                  })
                  .join('')
      }
    `;
  }

  // TAB 3: WHOLE LESSON DISPLAYED ON YOUR SMARTPHONE
  else if (tab === 'LESSON') {
    const lk = pocket.liveKey || {};
    bodyHtml = `
      <div class="card accent-cyan" style="padding:14px;">
        <div class="kicker">🔊 AUDIO BRIEFING &amp; TIMELINE (${esc(ses.code)})</div>
        ${
          ses.audioFile && String(ses.audioFile).trim()
            ? `<audio controls preload="metadata" style="width:100%;margin:8px 0;" src="${esc(ses.audioFile)}"></audio>`
            : ''
        }
        ${
          Array.isArray(ses.audioMeta?.turns) && ses.audioMeta.turns.length
            ? `<details style="margin:6px 0 8px;padding:8px 10px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:8px;font-size:0.84rem;line-height:1.5;">
                <summary style="cursor:pointer;font-weight:800;color:#0369A1;">📄 Show Audio Script (${ses.audioMeta.turns.length} lines)</summary>
                <div style="margin-top:6px;">
                  ${ses.audioMeta.turns.map((t) => `<div style="margin-bottom:4px;"><strong>${esc(t.speaker || t.s || '')}:</strong> ${esc(t.text || t.t || '')}</div>`).join('')}
                </div>
              </details>`
            : ''
        }
        <div style="font-size:0.84rem;color:var(--muted);"><strong>Shift Flow:</strong> ${esc(pocket.timeline || '')}</div>
      </div>

      <div class="card" style="padding:14px;">
        <div class="kicker">${isAis ? '1. EXECUTIVE STORY &amp; 2027–2032 AI TRAJECTORY' : '1. LESSON OVERVIEW &amp; BIG IDEA'}</div>
        <p style="font-size:0.9rem;margin:6px 0;">${esc(pocket.briefing || '')}</p>
        <div style="padding:9px 11px;background:#ECFDF5;border-left:4px solid var(--ok);border-radius:6px;font-size:0.86rem;color:#065F46;font-weight:600;">
          ${esc(pocket.futureLens || '')}
        </div>
        <div style="margin-top:8px;font-size:0.86rem;">
          <strong>💡 Analogy:</strong> ${esc(pocket.analogy || '')}<br>
          <strong style="color:var(--err);">⚠️ #1 Trap:</strong> ${esc(pocket.trapFix || '')}
        </div>
      </div>

      <div class="card accent-purple" style="padding:14px;">
        <div class="kicker" style="color:var(--purple);">${isAis ? '2. LIVE PLATFORM ANSWER KEYS (SIM + JIGSAW + ROGUE AI)' : '2. LIVE ANSWER KEYS (STEP 2 + TEAM CARDS + GAME)'}</div>
        <div style="font-size:0.86rem;margin-top:6px;">
          <strong>${isAis ? '🚀 100-Ship Sim Winning Switches:' : '✅ Step 2 Answer Key:'}</strong><br>
          ${(lk.simWinningSwitches || []).map((sw) => `• ${esc(String(sw).replace(/^(\d+\.\s+)\1+/, '$1'))}`).join('<br>')}
          <div style="color:var(--err);margin-top:4px;"><strong>${isAis ? 'Naive AI Trap:' : 'Common Trap:'}</strong> ${esc(lk.simTrapDebrief || '')}</div>
        </div>
        <hr style="border:none;border-top:1px dashed var(--bdr);margin:10px 0;">
        <div style="font-size:0.86rem;">
          <strong>🤝 4 Jigsaw Desks:</strong><br>
          ${(lk.jigsawRoles || []).map((r) => `• ${esc(r)}`).join('<br>')}
          <div style="color:var(--warn);margin-top:4px;"><strong>⚡ Live Twist:</strong> ${esc(lk.jigsawTwist || '')}</div>
          <div style="color:var(--ok);margin-top:4px;"><strong>✓ Winning Pod Plan:</strong> ${esc(lk.jigsawWinningPlan || '')}</div>
        </div>
        <hr style="border:none;border-top:1px dashed var(--bdr);margin:10px 0;">
        <div style="font-size:0.86rem;">
          <strong>${isAis ? '🚨 Rogue AI Verdicts' : '🎮 Game Answer Keys'} (${esc(lk.recommendedArenaMode || 'BLITZ')}):</strong><br>
          ${(lk.rogueAiChecks || [])
            .map((rc, i) => `• <strong>#${i + 1}:</strong> ${esc(rc.winningTap)} — <em>${esc(rc.why)}</em>`)
            .join('<br>')}
        </div>
      </div>

      <div class="card" style="padding:14px;">
        <div class="kicker">3. VIDEO PAUSE TIMESTAMPS &amp; TEACHING POINTS</div>
        <ul style="padding-left:18px;font-size:0.85rem;margin:6px 0 10px;">
          ${(pocket.videoTips || []).map((vt) => `<li style="margin-bottom:4px;">${esc(vt)}</li>`).join('')}
        </ul>
        ${(pocket.points || [])
          .map(
            (pt, pi) => `
          <div class="mini-card" style="margin-bottom:8px;background:#fff;">
            <strong style="color:var(--cyan);">Point ${pi + 1}: ${esc(pt.title)}</strong>
            <div style="font-size:0.85rem;margin-top:3px;">${esc(pt.rule)}</div>
            <div style="font-size:0.8rem;color:var(--err);margin-top:4px;"><strong>Board Script:</strong> ${esc(pt.trap)}</div>
          </div>
        `
          )
          .join('')}
        <div class="mini-card" style="background:#ECFDF5;border-color:#A7F3D0;font-size:0.84rem;">
          <strong>📝 Work Ticket Benchmark:</strong> ${esc(pocket.outputCheck || '')}
        </div>
      </div>
    `;
  }

  // TAB 4: SOCRATIC QUESTIONS & TOUGH STUDENT Q&As IN YOUR POCKET
  else if (tab === 'SOCRATIC') {
    bodyHtml = `
      <div class="card accent-ok" style="padding:14px;">
        <div class="kicker" style="color:var(--ok);">5-TIER SOCRATIC INFERENCE PROMPTS (ASK ALOUD &amp; WAIT 5s)</div>
        ${(pocket.socratic || [])
          .map((sq, idx) => {
            const k = `msoc_${ses.code}_${idx}`;
            const open = !!state.localUi[k];
            return `
            <div class="mini-card" style="margin-top:8px;background:#fff;">
              <div style="font-size:0.74rem;font-weight:800;color:var(--cyan);text-transform:uppercase;">Q${idx + 1} • ${esc(sq.tier)}</div>
              <div style="font-weight:800;font-size:0.92rem;margin:4px 0;">"${esc(sq.ask)}"</div>
              <button class="btn ghost" style="padding:4px 9px;font-size:0.76rem;" onclick="window.AIS.toggleUiFlag('${k}')">${open ? 'Hide Target' : 'Reveal Target & Hint'}</button>
              ${
                open
                  ? `<div style="margin-top:6px;font-size:0.84rem;">
                      <div style="color:var(--ok);font-weight:600;">✓ ${esc(sq.target)}</div>
                      <div style="color:var(--err);margin-top:4px;">${esc(sq.wrongAndRedirect)}</div>
                    </div>`
                  : ''
              }
            </div>
          `;
          })
          .join('')}
      </div>

      <div class="card accent-cyan" style="padding:14px;">
        <div class="kicker">3 TOUGH STUDENT Q&amp;As (SOUND LIKE AN EXPERT)</div>
        ${(pocket.qas || [])
          .map(
            (qa, qi) => `
          <div class="mini-card" style="margin-top:8px;background:#fff;">
            <div style="font-weight:800;font-size:0.9rem;">Q${qi + 1}: "${esc(qa.question)}"</div>
            <div style="font-size:0.85rem;margin-top:4px;">${esc(qa.answer)}</div>
            <div style="font-size:0.82rem;color:var(--ok);font-weight:700;margin-top:4px;">${esc(qa.ruleOfThumb)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  // TAB 5: SMALL-CLASS / EXTRA TIME TOOLKIT (1-3 STUDENTS)
  else {
    bodyHtml = renderExtraTimePanelHtml(state, ses, { compact: true });
  }

  return `
    <div class="mobile-remote-shell">
      ${statusHeader}
      <div style="padding-bottom:78px;">${bodyHtml}</div>
      <nav class="remote-bottom-nav">
        <button class="rb-btn ${tab === 'REMOTE' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('REMOTE')"><span>🎛️</span><span>Control</span></button>
        <button class="rb-btn ${tab === 'PROGRESS' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('PROGRESS')"><span>📊</span><span>Progress</span></button>
        <button class="rb-btn ${tab === 'LESSON' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('LESSON')"><span>📖</span><span>Lesson</span></button>
        <button class="rb-btn ${tab === 'SOCRATIC' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('SOCRATIC')"><span>❓</span><span>Questions</span></button>
        <button class="rb-btn ${tab === 'EXTRA' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('EXTRA')"><span>☕</span><span>Bonus</span></button>
      </nav>
    </div>
  `;
}

/**
 * CLEAN SMARTBOARD PROJECTOR DISPLAY VIEW
 * Zero teacher answer-key clutter! Driven remotely in real time from the Instructor's Smartphone!
 */
export function isBoardAudioOpen(state, ses) {
  if (!ses?.audioFile) return false;
  const room = state.roomDoc;
  return room ? !!(room.boardAudioOpen || room.boardMode === 'AUDIO') : !!state.localBoardAudioOpen;
}

export function renderProjectorAudioDockHtml(state, ses) {
  if (!isBoardAudioOpen(state, ses)) return '';
  const spd = Number(state.smartboardAudioSpeed || 1.0);
  const turns = Array.isArray(ses.audioMeta?.turns) ? ses.audioMeta.turns : [];
  const showScript = !!state.smartboardAudioScriptOpen;
  return `
    <div class="board-audio-dock">
      <div class="board-audio-dock-row">
        <strong style="font-size:0.82rem;color:#38BDF8;white-space:nowrap;">🔊 ${esc(ses.code)} Audio</strong>
        <audio id="smartboardAudioEl" controls autoplay preload="metadata" src="${esc(ses.audioFile)}" style="flex:1;min-width:220px;max-width:540px;height:34px;"></audio>
        <div style="display:inline-flex;gap:5px;align-items:center;flex-wrap:wrap;">
          <button type="button" id="sbAudioSpd085" class="board-dock-btn ${spd < 1 ? 'is-active' : ''}" onclick="window.AIS.setSmartboardAudioSpeed(0.85)">0.85x</button>
          <button type="button" id="sbAudioSpd100" class="board-dock-btn ${spd >= 1 ? 'is-active' : ''}" onclick="window.AIS.setSmartboardAudioSpeed(1.0)">1.0x</button>
          ${turns.length ? `<button type="button" id="sbAudioScriptBtn" class="board-dock-btn ${showScript ? 'is-active' : ''}" onclick="window.AIS.toggleBoardAudioScript()">${showScript ? '📄 Hide Script' : '📄 Script'}</button>` : ''}
          <button type="button" class="board-dock-btn is-close" onclick="window.AIS.toggleBoardAudio(false)">✕ Hide</button>
        </div>
      </div>
      ${
        turns.length
          ? `<div id="smartboardAudioScriptBox" class="board-audio-script" style="display:${showScript ? 'block' : 'none'};">
              <div style="font-weight:800;font-size:0.82rem;color:#38BDF8;margin-bottom:6px;">💬 ${esc(ses.audioMeta?.title || ses.code + ' Audio Script')}</div>
              ${turns.map((t) => `<div style="margin-bottom:4px;"><strong style="color:#38BDF8;">${esc(t.speaker || t.s || '')}:</strong> ${esc(t.text || t.t || '')}</div>`).join('')}
            </div>`
          : ''
      }
    </div>
  `;
}

function getActiveBoardMode(state, ses) {
  const room = state.roomDoc;
  const hasSlides = !!ses.googleSlidesId;
  const fallback = hasSlides ? 'SLIDES' : 'STAGE';
  const raw = room ? (room.boardMode || fallback) : (state.localBoardMode || fallback);
  if (raw === 'VIDEO_0' && getVideoYtId(ses.videos?.[0])) return 'VIDEO_0';
  if (raw === 'VIDEO_1' && getVideoYtId(ses.videos?.[1])) return 'VIDEO_1';
  if (raw === 'STAGE') return 'STAGE';
  return hasSlides ? 'SLIDES' : 'STAGE';
}

export function renderProjectorBarHtml(state, ses) {
  const CURRICULUM = getCurriculum() || {};
  const sessions = Array.isArray(CURRICULUM.sessions) ? CURRICULUM.sessions : [];
  const room = state.roomDoc;
  const onlineList = state.onlineStudents || [];
  const curCourse = String(CURRICULUM.courseCode || state.activeCourse || '').toUpperCase();
  const matchingCourseRooms = (state.openTeacherRooms || []).filter(
    (r) => String(r.courseCode || '').toUpperCase() === curCourse
  );
  const rejoinRoom = state.activeCohortId
    ? matchingCourseRooms.find((r) => r.cohortId === state.activeCohortId) || null
    : null;
  const hasSlides = !!ses.googleSlidesId;
  const activeMode = getActiveBoardMode(state, ses);
  const showQr = !!state.localUi?.showBoardQr;
  const hasVid1 = !!getVideoYtId(ses.videos?.[0]);
  const hasVid2 = !!getVideoYtId(ses.videos?.[1]);
  const hasAudio = !!ses.audioFile;

  const lessonOptionsHtml = sessions
    .map(
      (s, i) =>
        `<option value="${i}" ${i === state.sessionIdx ? 'selected' : ''}>${esc(s.code)}: ${esc(s.title)}</option>`
    )
    .join('');

  return `
    <div class="board-bar">
      <div class="board-bar-group">
        <select class="board-lesson-select" aria-label="Select lesson" onchange="window.AIS.selectSession(Number(this.value))">
          ${lessonOptionsHtml || `<option value="${state.sessionIdx}">${esc(ses.code)}: ${esc(ses.title)}</option>`}
        </select>
        ${
          !room
            ? rejoinRoom
              ? `<button class="btn cyan" style="padding:5px 11px;font-size:0.8rem;" onclick="window.AIS.joinLiveRoomByCode('${esc(rejoinRoom.roomCode)}')">📡 Rejoin ${esc(rejoinRoom.cohortName || curCourse)}</button>`
              : `<button class="btn ok" style="padding:5px 11px;font-size:0.8rem;" onclick="window.AIS.createLiveRoom()">▶ Start Class</button>`
            : `<span class="badge badge-ok" style="font-size:0.78rem;padding:4px 9px;">● ${onlineList.length} Online</span>
               <button class="btn ${room.eyesUpLocked ? 'err' : 'ghost'}" style="padding:5px 9px;font-size:0.78rem;" onclick="window.AIS.toggleGlobalEyesUp()">${room.eyesUpLocked ? '👀 Look at Board: ON' : '👀 Look at Board'}</button>
               <button class="btn ${showQr ? 'cyan' : 'ghost'}" style="padding:5px 9px;font-size:0.78rem;" onclick="window.AIS.toggleUiFlag('showBoardQr')">📱 QR</button>
               <button class="btn ghost" style="padding:5px 9px;font-size:0.78rem;color:#DC2626;border-color:#FCA5A5;" onclick="window.AIS.closeLiveRoom()">End</button>`
        }
      </div>
      <div class="board-bar-group">
        ${hasSlides ? `<button class="btn ${activeMode === 'SLIDES' ? 'ok' : 'ghost'}" style="padding:5px 8px;font-size:0.78rem;" onclick="window.AIS.setBoardMode('SLIDES')">📽️ Slides</button>` : ''}
        ${hasVid1 ? `<button class="btn ${activeMode === 'VIDEO_0' ? 'cyan' : 'ghost'}" style="padding:5px 8px;font-size:0.78rem;" onclick="window.AIS.setBoardMode('VIDEO_0')">▶ Vid 1</button>` : ''}
        ${hasVid2 ? `<button class="btn ${activeMode === 'VIDEO_1' ? 'cyan' : 'ghost'}" style="padding:5px 8px;font-size:0.78rem;" onclick="window.AIS.setBoardMode('VIDEO_1')">▶ Vid 2</button>` : ''}
        ${hasAudio ? `<button class="btn ${isBoardAudioOpen(state, ses) ? 'cyan' : 'ghost'}" style="padding:5px 8px;font-size:0.78rem;" onclick="window.AIS.toggleBoardAudio()">${isBoardAudioOpen(state, ses) ? '🔊 Audio: ON' : '🔊 Audio'}</button>` : ''}
        ${room ? `<button class="btn ${activeMode === 'STAGE' ? 'cyan' : 'ghost'}" style="padding:5px 8px;font-size:0.78rem;" onclick="window.AIS.setBoardMode('STAGE')">⚡ Activity</button>` : ''}
        <button class="btn ghost" style="padding:5px 9px;font-size:0.78rem;" onclick="window.AIS.toggleSmartboardFullscreen()">⛶ Full Screen</button>
      </div>
    </div>
  `;
}

export function renderProjectorOverlayHtml(state, ses) {
  const CURRICULUM = getCurriculum() || {};
  const room = state.roomDoc;
  const onlineList = state.onlineStudents || [];
  const pods = state.allPods || [];
  const hasSlides = !!ses.googleSlidesId;
  const activeMode = getActiveBoardMode(state, ses);
  const showQr = !!state.localUi?.showBoardQr;

  if (room && showQr) {
    const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : 'https://slaksa.web.app';
    const host = typeof window !== 'undefined' && window.location?.host ? window.location.host : 'slaksa.web.app';
    const isTempProj = !!(room.isTempRoom || !room.cohortId);
    const joinUrl = isTempProj ? `${origin}/?room=${encodeURIComponent(room.roomCode)}` : `${origin}/`;
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(joinUrl)}`;
    return `
      <div class="board-overlay">
        <div class="board-overlay-bar">
          <strong>📱 Scan to Join &bull; ${esc(room.sessionCode || ses.code)}</strong>
          <button class="btn ghost" style="padding:5px 10px;font-size:0.8rem;color:#fff;border-color:#64748B;" onclick="window.AIS.toggleUiFlag('showBoardQr')">✕ Close QR</button>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center;">
          <img src="${qrSrc}" alt="Scan to sign in at ${esc(host)}" width="240" height="240" style="border-radius:16px;border:6px solid #fff;background:#fff;margin-bottom:16px;" onerror="this.style.display='none'">
          <div style="font-size:2rem;font-weight:900;color:#fff;">${esc(host)}</div>
          <div style="margin-top:8px;font-size:1.1rem;color:#BAE6FD;font-weight:700;">
            ${isTempProj ? `Temp Room Code: ${esc(room.roomCode)}` : esc(room.cohortName || CURRICULUM.courseCode || 'Live Class')}
          </div>
        </div>
      </div>
    `;
  }

  if (activeMode === 'VIDEO_0' || activeMode === 'VIDEO_1') {
    const vIdx = activeMode === 'VIDEO_1' ? 1 : 0;
    const vid = ses.videos?.[vIdx];
    const ytId = getVideoYtId(vid);
    if (ytId) {
      return `
        <div class="board-overlay">
          <div class="board-overlay-bar">
            <strong>▶ Video ${vIdx + 1}: ${esc(vid.title || ses.title)}</strong>
            ${hasSlides ? `<button class="btn ok" style="padding:5px 12px;font-size:0.82rem;" onclick="window.AIS.setBoardMode('SLIDES')">✕ Back to Slides</button>` : ''}
          </div>
          <iframe class="board-video-frame" src="https://www.youtube-nocookie.com/embed/${esc(ytId)}?autoplay=1&amp;rel=0" title="${esc(vid.title || `Video ${vIdx + 1}`)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen="true"></iframe>
        </div>
      `;
    }
  }

  if (activeMode !== 'STAGE') {
    return '';
  }

  if (!room) {
    const pillars = Array.isArray(ses.stage1?.pillars) ? ses.stage1.pillars : [];
    return `
      <div class="board-overlay">
        <div class="board-overlay-bar">
          <strong>${esc(ses.code)}: ${esc(ses.title)}</strong>
          ${hasSlides ? `<button class="btn ok" style="padding:5px 12px;font-size:0.82rem;" onclick="window.AIS.setBoardMode('SLIDES')">✕ Back to Slides</button>` : ''}
        </div>
        <div style="padding:20px;">
          <div class="card" style="background:#1E293B;color:#fff;border:1px solid #334155;padding:20px;">
            <p style="margin:0;color:#CBD5E1;">${hasSlides ? 'Click <strong>▶ Start Class</strong> above to run live activities with your students, or return to Slides.' : 'Google Slides deck is not linked yet for this lesson. Click <strong>▶ Start Class</strong> above to run live activities with your students.'}</p>
          </div>
          <div class="grid-4">
            ${pillars
              .map(
                (p, idx) => `<div class="card accent-cyan" style="padding:16px;color:#0F172A;">
                  <div class="kicker">POINT ${idx + 1}</div>
                  <h3 style="margin:4px 0 6px;font-size:1.08rem;">${esc(p.title)}</h3>
                  <p style="margin:0;font-size:0.95rem;color:var(--muted);">${esc(p.body)}</p>
                </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  const isAis = String(CURRICULUM.courseCode || state.activeCourse || 'AIS215').toUpperCase() === 'AIS215';
  const step2Title = isAis ? '100-Truck Test' : String(CURRICULUM.simTabLabel || 'Scenario Lab').replace(/^\d+\.\s*/, '');
  const simDone = onlineList.filter((p) => p.stage1Done).length;
  const tktDone = onlineList.filter((p) => p.stage3Done).length;
  const phase = room.phase || 'BRIEFING';
  const arena = room.arena || null;

  let stageBody = '';

  if (phase === 'BRIEFING') {
    const pillars = Array.isArray(ses.stage1?.pillars) ? ses.stage1.pillars : [];
    const focusedIdx =
      typeof room.focusPointIdx === 'number' &&
      Number.isInteger(room.focusPointIdx) &&
      room.focusPointIdx >= 0 &&
      room.focusPointIdx < pillars.length
        ? room.focusPointIdx
        : null;
    if (focusedIdx !== null) {
      const fp = pillars[focusedIdx];
      const others = pillars.filter((_, i) => i !== focusedIdx).map((o) => o.title);
      stageBody = `
        <div class="card" style="background:#0F172A;color:#fff;padding:20px 26px;">
          <div class="kicker" style="color:#38BDF8;">STEP 1 &bull; 🎯 FOCUS POINT ${focusedIdx + 1} OF ${pillars.length}</div>
          <h1 style="margin:6px 0 0;font-size:1.95rem;">${esc(fp.title)}</h1>
        </div>
        <div class="card accent-cyan" style="padding:28px 32px;border:2px solid #0284C7;">
          <div class="kicker" style="color:#0369A1;">KEY IDEA &bull; ${esc(ses.code)}</div>
          <p style="margin:10px 0 0;font-size:1.5rem;line-height:1.45;font-weight:700;color:#0F172A;">${esc(fp.body)}</p>
          ${
            others.length
              ? `<div style="margin-top:18px;padding-top:12px;border-top:1px dashed #CBD5E1;font-size:0.95rem;color:#475569;"><strong>Other lesson points:</strong> ${others.map((t) => esc(t)).join(' &bull; ')}</div>`
              : ''
          }
        </div>
      `;
    } else {
      stageBody = `
        <div class="card" style="background:#0F172A;color:#fff;padding:22px;">
          <div class="kicker" style="color:#38BDF8;">STEP 1 &bull; LESSON BRIEFING &amp; KEY POINTS</div>
          <h2 style="margin:6px 0 10px;font-size:1.6rem;">🔊 ${esc(ses.title)}</h2>
          ${
            ses.audioFile && String(ses.audioFile).trim()
              ? `<audio controls preload="metadata" style="width:100%;" src="${esc(ses.audioFile)}"></audio>`
              : Array.isArray(ses.audioMeta?.hunt) && ses.audioMeta.hunt.length
                ? `<div style="font-size:1.05rem;color:#E0F2FE;"><strong>🎯 Listen &amp; Spot:</strong> 1) ${esc(ses.audioMeta.hunt[0])} &nbsp;&bull;&nbsp; 2) ${esc(ses.audioMeta.hunt[1] || '')}</div>`
                : ''
          }
        </div>
        <div class="grid-4">
          ${pillars
            .map(
              (p, idx) => `
            <div class="card accent-cyan" style="padding:18px;">
              <div class="kicker">POINT ${idx + 1}</div>
              <h3 style="margin:4px 0 8px;font-size:1.18rem;">${esc(p.title)}</h3>
              <p style="margin:0;font-size:1.02rem;color:var(--muted);">${esc(p.body)}</p>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    }
  } else if (phase === 'SIMULATOR') {
    stageBody = `
      <div class="card hero" style="padding:30px;text-align:center;">
        <div class="kicker">STEP 2 &bull; ${esc(step2Title.toUpperCase())}</div>
        <h1 style="font-size:2rem;margin:8px 0;">🚀 ${esc(ses.aiSim.title)}</h1>
        <p style="font-size:1.15rem;color:#E2E8F0;max-width:780px;margin:0 auto 22px;">${esc(ses.aiSim.brief)}</p>
        <div style="font-size:2.4rem;font-weight:900;color:#34D399;">${simDone} / ${onlineList.length} ${isAis ? 'Stations Calibrated (&ge;95% SLA)' : 'Students Done'}</div>
        <div class="sim-track" style="max-width:720px;margin:16px auto;">
          <div class="sim-fill" style="width:${onlineList.length ? Math.max(8, Math.round((simDone / onlineList.length) * 100)) : 8}%;">
            ${onlineList.length ? Math.round((simDone / onlineList.length) * 100) : 0}% Class Ready
          </div>
        </div>
      </div>
    `;
  } else if (phase === 'JIGSAW') {
    stageBody = `
      ${
        room.activeTwist
          ? `<div class="twist-alert" style="font-size:1.25rem;padding:18px 22px;">
              ⚡ URGENT LIVE CORRIDOR UPDATE: ${esc(room.activeTwist.text)}
            </div>`
          : ''
      }
      ${
        room.eyesUpLocked
          ? `<div class="eyes-up-banner" style="padding:34px;">
              <h1 style="font-size:2.3rem;margin:0 0 8px;">👀 EYES UP — SPEAK WITH YOUR POD NOW!</h1>
              <p style="font-size:1.2rem;margin:0;color:#E0F2FE;">Shared Blank-Paper Goal: <strong>${esc(ses.liveJigsaw.paperGoal)}</strong></p>
            </div>`
          : ''
      }
      <div class="card">
        <div class="kicker">PHASE 3 &bull; LIVE DYNAMIC SAUDI HUB PODS (${pods.length} PODS ACTIVE)</div>
        <h2 style="font-size:1.55rem;margin:4px 0 12px;">🤝 ${esc(ses.liveJigsaw.title)}</h2>
        <div class="grid-3">
          ${pods
            .map((pod) => {
              const tot = (pod.memberUids || []).length;
              const log = (pod.loggedUids || []).length;
              return `
              <div class="mini-card" style="background:#fff;border-top:5px solid ${pod.solved ? 'var(--ok)' : 'var(--cyan)'};padding:16px;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:1.08rem;">${esc(pod.hubBadge)} ${esc(pod.podName)}</strong>
                  <span class="badge ${pod.solved ? 'badge-ok' : 'badge-warn'}">${pod.solved ? '✓ DISPATCHED' : `${log}/${tot} Verified`}</span>
                </div>
                <div style="margin-top:8px;font-size:0.95rem;">
                  ${(pod.members || [])
                    .map((m) => `<span style="margin-right:8px;">${(pod.loggedUids || []).includes(m.uid) ? '✅' : '⏳'} ${esc(m.displayName)}</span>`)
                    .join('')}
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      </div>
    `;
  } else if (phase === 'DELIVERABLE') {
    stageBody = `
      <div class="card accent-ok" style="padding:28px;">
        <div class="kicker" style="color:var(--ok);">PHASE 4 &bull; BLANK-PAPER SKETCH &amp; OPS WORK TICKET</div>
        <h1 style="font-size:1.85rem;margin:6px 0 10px;">✍️ ${esc(ses.deliverable.title)}</h1>
        <p style="font-size:1.18rem;margin:0 0 16px;">${esc(ses.deliverable.prompt)}</p>
        <div style="font-size:1.8rem;font-weight:900;color:var(--ok);">✅ ${tktDone} / ${onlineList.length} Work Tickets Logged (+50 XP)</div>
      </div>
    `;
  } else {
    // PHASE 5 ARENA CINEMATIC SMARTBOARD STAGE
    const modeMeta = ARENA_MODES[arena?.mode || ses.recommendedArena || 'BLITZ'];
    if (!arena || arena.status === 'LOBBY') {
      stageBody = `
        <div class="arena-stage" style="text-align:center;padding:42px;">
          <div class="kicker" style="color:#38BDF8;font-size:1rem;">GET YOUR DEVICES READY!</div>
          <h1 style="font-size:2.6rem;margin:10px 0;">${modeMeta.icon} ${esc(modeMeta.title)}</h1>
          <p style="font-size:1.2rem;color:#CBD5E1;">${esc(modeMeta.subtitle)}</p>
        </div>
      `;
    } else if (arena.status === 'PODIUM') {
      const topPods = arena.podLeaderboard || [];
      const topPlayers = arena.leaderboardTop || [];
      stageBody = `
        <div class="arena-stage" style="text-align:center;padding:32px;">
          <h1 style="font-size:2.4rem;margin:0 0 20px;">🏆 Winning Teams &amp; Top 5 Players!</h1>
          <div class="grid-2" style="text-align:left;">
            <div style="background:rgba(255,255,255,0.1);padding:18px;border-radius:14px;">
              <div class="kicker" style="color:#34D399;">🥇 TOP TEAMS</div>
              ${topPods.map((p, i) => `<div style="font-size:1.2rem;font-weight:800;margin-top:10px;">${i === 0 ? '🏆' : `#${i + 1}`} ${esc(p.hubBadge)} ${esc(p.podName)} — ${p.avgScore} pts</div>`).join('')}
            </div>
            <div style="background:rgba(255,255,255,0.1);padding:18px;border-radius:14px;">
              <div class="kicker" style="color:#38BDF8;">⚡ TOP 5 PLAYERS</div>
              ${topPlayers.map((p, i) => `<div style="font-size:1.2rem;font-weight:800;margin-top:10px;">${['🥇', '🥈', '🥉', '⭐', '⭐'][i]} ${esc(p.displayName)} — ${p.score} pts</div>`).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      const qP = arena.questionPrompt || {};
      const rev = arena.status === 'REVEAL' ? arena.revealAnswer : null;
      stageBody = `
        <div class="arena-stage" style="padding:28px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <span class="badge badge-info" style="font-size:1rem;padding:6px 14px;">${modeMeta.icon} ROUND ${(arena.qIndex || 0) + 1} OF ${arena.totalQ}</span>
            <span class="badge badge-ok" style="font-size:1rem;padding:6px 14px;">Locked In: ${state.currentRoundAnswerCount || 0} / ${onlineList.length}</span>
            <span class="badge badge-warn" style="font-size:1.1rem;padding:6px 14px;" id="arenaCountdownPill">${arena.roundOpen ? `⏱️ ${state.arenaSecondsLeft}s` : '🔒 CLOSED'}</span>
          </div>
          <div style="background:#fff;color:var(--navy);border-radius:16px;padding:26px;margin-bottom:18px;">
            <div class="kicker" style="font-size:0.9rem;">${esc(qP.tag || '')}</div>
            <h1 style="margin:6px 0 0;font-size:1.85rem;line-height:1.3;">${esc(qP.stem || '')}</h1>
          </div>
          <div class="arena-grid">
            ${(qP.options || [])
              .map((opt, oi) => {
                const st = rev ? (oi === rev.ans ? 'outline:5px solid #34D399;opacity:1;' : 'opacity:0.32;') : '';
                const cnt = rev && rev.optionCounts ? `<span style="margin-left:auto;background:rgba(0,0,0,0.4);padding:4px 12px;border-radius:999px;">${rev.optionCounts[oi] || 0}</span>` : '';
                return `<div class="arena-tile tile-${oi}" style="cursor:default;font-size:1.25rem;${st}"><span class="tile-shape">${TILE_SHAPES[oi]}</span><span>${esc(opt)}</span>${cnt}</div>`;
              })
              .join('')}
          </div>
          ${
            rev
              ? `<div style="margin-top:16px;padding:16px;border-radius:12px;background:rgba(16,185,129,0.2);border:2px solid #34D399;font-size:1.15rem;font-weight:700;">
                  ✓ ${esc(rev.rationale)}
                </div>`
              : ''
          }
        </div>
      `;
    }
  }

  const renderProjectorMixerStageHtml = (mixer) => {
    if (!mixer?.active) return '';
    const mLabels = {
      SPEED_PAIRS: { icon: '🔀', title: 'Random Pairs' },
      HALF_MATCH: { icon: '🧩', title: 'Half-Match' },
      BINGO: { icon: '🕵️', title: 'Find Someone Who' },
      WORD_BOMB: { icon: '🔥', title: 'Word Bomb' }
    };
    const meta = mLabels[mixer.mode] || { icon: '🎲', title: mixer.mode || 'Class Mixer' };
    const doneCnt =
      mixer.mode === 'HALF_MATCH'
        ? (mixer.matchedUids || []).length
        : mixer.mode === 'BINGO'
          ? (mixer.bingoUids || []).length
          : (mixer.doneUids || []).length;
    return `
      <div class="card hero" style="padding:32px;text-align:center;">
        <div class="kicker" style="color:#38BDF8;font-size:1rem;">QUICK CLASS MIXER &bull; ROUND ${esc(mixer.round || 1)}</div>
        <h1 style="font-size:2.4rem;margin:10px 0;">${meta.icon} ${esc(meta.title)}</h1>
        ${mixer.prompt ? `<p style="font-size:1.5rem;font-weight:800;color:#FDE68A;max-width:800px;margin:14px auto;">"${esc(mixer.prompt)}"</p>` : ''}
        <p style="font-size:1.15rem;color:#E2E8F0;max-width:740px;margin:10px auto 18px;">
          Look at your phone to see your match or card.
        </p>
        ${mixer.mode !== 'WORD_BOMB' ? `<div style="font-size:1.9rem;font-weight:900;color:#34D399;">${doneCnt} / ${onlineList.length} Done</div>` : ''}
      </div>
    `;
  };

  return `
    <div class="board-overlay">
      <div class="board-overlay-bar">
        <strong>⚡ Live Activity &bull; ${esc(room.sessionCode || ses.code)}</strong>
        ${hasSlides ? `<button class="btn ok" style="padding:5px 12px;font-size:0.82rem;" onclick="window.AIS.setBoardMode('SLIDES')">✕ Back to Slides</button>` : ''}
      </div>
      <div style="padding:16px;color:#0F172A;">
        ${room.extraTimeBoard?.active ? renderExtraTimeBoardCardHtml(room.extraTimeBoard, true) : room.liveCollab?.active ? renderProjectorCollabStageHtml(state) : room.liveMixer?.active ? renderProjectorMixerStageHtml(room.liveMixer) : stageBody}
      </div>
    </div>
  `;
}

export function renderProjectorViewHtml(state, ses) {
  const hasSlides = !!ses.googleSlidesId;
  const audioKey = isBoardAudioOpen(state, ses) ? String(ses.audioFile || '') : '';
  return `
    <div id="smartboardStage" data-slides-id="${esc(ses.googleSlidesId || '')}">
      <div id="smartboardBarMount">${renderProjectorBarHtml(state, ses)}</div>
      <div id="smartboardAudioDock" data-audio-key="${esc(audioKey)}">${renderProjectorAudioDockHtml(state, ses)}</div>
      <div class="board-stage-viewport">
        ${hasSlides ? `<iframe id="smartboardSlidesIframe" class="board-slides-frame" src="https://docs.google.com/presentation/d/${esc(ses.googleSlidesId)}/embed?start=false&amp;loop=false&amp;delayms=3000" title="${esc(ses.code)} Google Slides" allowfullscreen="true" mozallowfullscreen="true" webkitallowfullscreen="true"></iframe>` : ''}
        <div id="smartboardOverlayMount">${renderProjectorOverlayHtml(state, ses)}</div>
      </div>
    </div>
  `;
}
