import { CURRICULUM } from '../data/curriculum.js';
import { TEACHER_POCKET } from '../data/teacher_pocket.js';
import { ARENA_MODES, TILE_SHAPES } from './arena-engine.js';
import { esc, SHIFT_PHASES } from './views-shift.js';

/**
 * SMARTPHONE TEACHER REMOTE & WHOLE-LESSON POCKET COCKPIT
 * Designed for 1-hand walking facilitation while synced live to the Smartboard & all student devices!
 */
export function renderMobileRemoteHtml(state, ses) {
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
            📱 TEACHER SMARTPHONE REMOTE &bull; ${esc(ses.code)} (${room?.ramadanMode ? '60m Ramadan' : '90m'})
          </div>
          <div style="font-weight:800;font-size:1.02rem;line-height:1.25;margin-top:2px;">
            ${esc(ses.title)}
          </div>
        </div>
        ${
          room
            ? `<span class="badge badge-ok" style="font-size:0.86rem;padding:4px 10px;">● ROOM ${esc(room.roomCode)} (${totalOn})</span>`
            : `<span class="badge badge-warn" style="font-size:0.8rem;">No Active Room</span>`
        }
      </div>

      <div style="display:flex;gap:6px;align-items:center;margin-top:10px;">
        <select class="select" style="padding:7px 10px;font-size:0.86rem;font-weight:700;" onchange="window.AIS.selectSession(Number(this.value))">
          ${CURRICULUM.sessions
            .map(
              (s, idx) =>
                `<option value="${idx}" ${idx === state.sessionIdx ? 'selected' : ''}>${esc(s.code)} • ${esc(s.weekShort)} — ${esc(s.title.slice(0, 34))}</option>`
            )
            .join('')}
        </select>
        <button class="btn ghost" style="padding:7px 10px;font-size:0.78rem;white-space:nowrap;" onclick="window.AIS.setTeacherViewMode('FULL')">💻 Full</button>
        <button class="btn ghost" style="padding:7px 10px;font-size:0.78rem;white-space:nowrap;" onclick="window.AIS.setTeacherViewMode('PROJECTOR')">🖥️ Proj</button>
      </div>
    </div>
  `;

  // Auto-discover open Smartboard rooms banner if phone is not yet connected
  const roomConnectCard = !room
    ? `
      <div class="card accent-cyan" style="margin-bottom:12px;">
        <div class="kicker">SYNC YOUR SMARTPHONE WITH THE CLASSROOM</div>
        ${
          openRooms.length > 0
            ? `<div style="margin:8px 0;">
                <div style="font-size:0.86rem;font-weight:700;margin-bottom:6px;color:var(--ok);">📡 Active Smartboard Room Detected — Tap to Sync:</div>
                ${openRooms
                  .map(
                    (r) => `
                  <button class="btn ok lg" style="width:100%;margin-bottom:8px;" onclick="window.AIS.joinLiveRoomByCode('${esc(r.roomCode)}')">
                    📱 Connect Remote to Room ${esc(r.roomCode)} (${esc(r.sessionCode)}) →
                  </button>
                `
                  )
                  .join('')}
              </div>`
            : ''
        }
        <div style="display:flex;gap:8px;margin-top:6px;">
          <input id="customRoomInput" class="input" style="width:120px;text-transform:uppercase;font-weight:800;text-align:center;" maxlength="6" placeholder="Auto">
          <button class="btn cyan" style="flex:1;" onclick="window.AIS.createLiveRoom()">🚀 Open New Live Room</button>
        </div>
      </div>
    `
    : '';

  let bodyHtml = '';

  // TAB 1: REMOTE CONTROL
  if (tab === 'REMOTE') {
    const arena = room?.arena || null;
    const selectedMode = arena?.mode || ses.recommendedArena || 'BLITZ';
    const modeMeta = ARENA_MODES[selectedMode] || ARENA_MODES.BLITZ;

    bodyHtml = `
      ${roomConnectCard}

      ${
        room
          ? `
        <div class="card" style="padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="kicker">1. BROADCAST LESSON PHASE</span>
            <div style="display:flex;gap:5px;">
              <button class="btn ${room.strictLock !== false ? 'ok' : 'ghost'}" style="padding:4px 8px;font-size:0.74rem;" onclick="window.AIS.toggleRoomStrictLock()">
                ${room.strictLock !== false ? '🔒 Lock ON' : '🔓 Free Pace'}
              </button>
              <button class="btn ${room.ramadanMode ? 'warn' : 'ghost'}" style="padding:4px 8px;font-size:0.74rem;" onclick="window.AIS.toggleRoomRamadan()">
                ${room.ramadanMode ? '🌙 60m' : '⏱️ 90m'}
              </button>
            </div>
          </div>
          <div class="remote-phase-grid">
            ${SHIFT_PHASES.map(
              (ph) => `
              <button class="remote-tile ${room.phase === ph.id ? 'active' : ''}" onclick="window.AIS.setRoomPhase('${ph.id}')">
                <span style="font-size:0.75rem;opacity:0.8;">PHASE ${ph.num}</span>
                <strong>${esc(ph.label.replace(/^\d+\.\s*/, ''))}</strong>
              </button>
            `
            ).join('')}
          </div>
        </div>

        <div class="card accent-purple" style="padding:14px;">
          <div class="kicker" style="color:var(--purple);margin-bottom:8px;">2. DYNAMIC JIGSAW &amp; CLASSROOM SUPERPOWERS</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button class="btn purple" style="padding:12px 10px;" onclick="window.AIS.generateLiveJigsawPods()">
              ⚡ Deal Pods (${totalOn} Live)
            </button>
            <button class="btn cyan" style="padding:12px 10px;" onclick="window.AIS.slotUnassignedStudents()">
              + Slot Late Joiners
            </button>
            <button class="btn ${room.eyesUpLocked ? 'ok' : 'ghost'}" style="padding:12px 10px;" onclick="window.AIS.toggleEyesUpLock()">
              ${room.eyesUpLocked ? '🔓 Unlock Screens' : '👀 Eyes-Up Lock'}
            </button>
            <button class="btn ${room.activeTwist ? 'err' : 'warn'}" style="padding:12px 10px;" onclick="window.AIS.broadcastWorkplaceTwist()">
              ${room.activeTwist ? '🔕 Clear Twist' : '⚡ Fire Live Twist'}
            </button>
          </div>
          ${
            room.activeTwist
              ? `<div style="margin-top:8px;padding:8px 10px;background:#FFFBEB;border-left:4px solid #D97706;border-radius:6px;font-size:0.82rem;color:#78350F;">
                  <strong>Active Twist:</strong> ${esc(room.activeTwist.text)}
                </div>`
              : ''
          }
        </div>

        <div class="card accent-warn" style="padding:14px;">
          <div class="kicker" style="color:var(--warn);margin-bottom:8px;">3. LIVE MULTIPLAYER ARENA HOST REMOTE</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            ${Object.values(ARENA_MODES)
              .map(
                (m) => `
              <button class="btn ${selectedMode === m.id ? 'purple' : 'ghost'}" style="padding:5px 9px;font-size:0.78rem;flex:1;" onclick="window.AIS.selectArenaMode('${m.id}')">
                ${m.icon} ${esc(m.id === 'ROGUE_AI' ? 'Rogue AI' : m.id === 'RAID' ? 'Hub Raid' : 'Speed')}
              </button>
            `
              )
              .join('')}
          </div>

          ${
            !arena || arena.status === 'LOBBY' || arena.status === 'PODIUM'
              ? `<button class="btn ok lg" style="width:100%;" onclick="window.AIS.startArenaShowdown('${selectedMode}')">
                  🚀 Launch ${esc(modeMeta.title)} (${room.ramadanMode ? '5' : '8'} Rounds)
                </button>`
              : ''
          }
          ${
            arena?.status === 'QUESTION'
              ? `<div style="padding:10px;background:#0F172A;color:#fff;border-radius:10px;margin-bottom:8px;font-size:0.86rem;">
                  <div style="color:#38BDF8;font-weight:800;">ROUND ${(arena.qIndex || 0) + 1} OF ${arena.totalQ} LIVE • ${state.currentRoundAnswerCount || 0}/${totalOn} LOCKED IN</div>
                  <div style="margin-top:4px;">${esc(arena.questionPrompt?.stem || '')}</div>
                </div>
                <button class="btn warn lg" style="width:100%;" onclick="window.AIS.revealArenaRound()">
                  📊 Close Timer &amp; Reveal Answer (${state.currentRoundAnswerCount || 0} In)
                </button>`
              : ''
          }
          ${
            arena?.status === 'REVEAL'
              ? `<div style="padding:10px;background:#ECFDF5;border:1px solid #6EE7B7;border-radius:10px;margin-bottom:8px;font-size:0.84rem;color:#065F46;">
                  <strong>Revealed!</strong> ${arena.revealAnswer?.correctCount || 0}/${arena.revealAnswer?.totalAns || 0} correct &bull; ${esc(arena.revealAnswer?.rationale || '')}
                </div>
                <button class="btn cyan lg" style="width:100%;" onclick="window.AIS.nextArenaRound()">
                  ${arena.qIndex + 1 >= arena.totalQ ? '🏆 Show Final Podium on Smartboard!' : `▶ Launch Round ${arena.qIndex + 2} of ${arena.totalQ} →`}
                </button>`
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
          Open a Live Shift Room above (or sync to your Smartboard room) to broadcast phases, deal dynamic pods, and control live games from your phone!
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
            <div style="font-size:0.72rem;color:var(--muted);font-weight:700;">100-SHIP SIM</div>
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
        <audio controls preload="none" style="width:100%;margin:8px 0;" src="${esc(ses.audioFile)}"></audio>
        <div style="font-size:0.84rem;color:var(--muted);"><strong>Shift Flow:</strong> ${esc(pocket.timeline || '')}</div>
      </div>

      <div class="card" style="padding:14px;">
        <div class="kicker">1. EXECUTIVE STORY &amp; 2027–2032 AI TRAJECTORY</div>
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
        <div class="kicker" style="color:var(--purple);">2. LIVE PLATFORM ANSWER KEYS (SIM + JIGSAW + ROGUE AI)</div>
        <div style="font-size:0.86rem;margin-top:6px;">
          <strong>🚀 100-Ship Sim Winning Switches:</strong><br>
          ${(lk.simWinningSwitches || []).map((sw) => `• ${esc(sw)}`).join('<br>')}
          <div style="color:var(--err);margin-top:4px;"><strong>Naive AI Trap:</strong> ${esc(lk.simTrapDebrief || '')}</div>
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
          <strong>🚨 Rogue AI Verdicts (${esc(lk.recommendedArenaMode || 'BLITZ')}):</strong><br>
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
  else {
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

  return `
    <div class="mobile-remote-shell">
      ${statusHeader}
      <div style="padding-bottom:78px;">${bodyHtml}</div>
      <nav class="remote-bottom-nav">
        <button class="rb-btn ${tab === 'REMOTE' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('REMOTE')"><span>🎛️</span><span>Remote</span></button>
        <button class="rb-btn ${tab === 'PROGRESS' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('PROGRESS')"><span>📊</span><span>Progress (${totalOn})</span></button>
        <button class="rb-btn ${tab === 'LESSON' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('LESSON')"><span>📖</span><span>Lesson</span></button>
        <button class="rb-btn ${tab === 'SOCRATIC' ? 'active' : ''}" onclick="window.AIS.setRemoteTab('SOCRATIC')"><span>❓</span><span>Socratic</span></button>
      </nav>
    </div>
  `;
}

/**
 * CLEAN SMARTBOARD PROJECTOR DISPLAY VIEW
 * Zero teacher answer-key clutter! Driven remotely in real time from the Instructor's Smartphone!
 */
export function renderProjectorViewHtml(state, ses) {
  const room = state.roomDoc;
  const onlineList = state.onlineStudents || [];
  const pods = state.allPods || [];
  const delivs = state.deliverablesList || [];
  const openRooms = state.openTeacherRooms || [];

  if (!room) {
    return `
      <div class="card hero" style="text-align:center;padding:42px 26px;">
        <div class="kicker">CLEAN SMARTBOARD PROJECTOR MODE &bull; SYNCED TO YOUR SMARTPHONE REMOTE</div>
        <h1 style="font-size:2.2rem;margin:10px 0;">${esc(ses.code)}: ${esc(ses.title)}</h1>
        <p style="color:#CBD5E1;font-size:1.05rem;max-width:680px;margin:0 auto 20px;">
          Open a Live Shift Room from your Smartphone Remote or click below—this Smartboard will automatically project the Room QR, live pod progress, workplace twists, and multiplayer arena with zero teacher spoilers.
        </p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          ${openRooms
            .map(
              (r) =>
                `<button class="btn ok lg" onclick="window.AIS.joinLiveRoomByCode('${esc(r.roomCode)}')">📡 Connect Projector to Active Room ${esc(r.roomCode)}</button>`
            )
            .join('')}
          <button class="btn cyan lg" onclick="window.AIS.createLiveRoom()">🚀 Open Live Room Here</button>
          <button class="btn ghost lg" onclick="window.AIS.setTeacherViewMode('FULL')">← Exit Projector Mode</button>
        </div>
      </div>
    `;
  }

  const joinUrl = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(room.roomCode)}`;
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(joinUrl)}`;
  const simDone = onlineList.filter((p) => p.stage1Done).length;
  const tktDone = onlineList.filter((p) => p.stage3Done).length;
  const phase = room.phase || 'BRIEFING';
  const arena = room.arena || null;

  let stageBody = '';

  if (phase === 'BRIEFING') {
    stageBody = `
      <div class="card" style="background:#0F172A;color:#fff;padding:22px;">
        <div class="kicker" style="color:#38BDF8;">PHASE 1 &bull; SHIFT BRIEFING &amp; CONCEPT MAP</div>
        <h2 style="margin:6px 0 10px;font-size:1.6rem;">🔊 ${esc(ses.title)}</h2>
        <audio controls preload="none" style="width:100%;" src="${esc(ses.audioFile)}"></audio>
      </div>
      <div class="grid-4">
        ${(ses.stage1.pillars || [])
          .map(
            (p, idx) => `
          <div class="card accent-cyan" style="padding:18px;">
            <div class="kicker">IDEA ${idx + 1}</div>
            <h3 style="margin:4px 0 8px;font-size:1.18rem;">${esc(p.title)}</h3>
            <p style="margin:0;font-size:1.02rem;color:var(--muted);">${esc(p.body)}</p>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else if (phase === 'SIMULATOR') {
    stageBody = `
      <div class="card hero" style="padding:30px;text-align:center;">
        <div class="kicker">PHASE 2 &bull; 100-SHIPMENT AI STRESS SIMULATOR</div>
        <h1 style="font-size:2rem;margin:8px 0;">🚀 ${esc(ses.aiSim.title)}</h1>
        <p style="font-size:1.15rem;color:#E2E8F0;max-width:780px;margin:0 auto 22px;">${esc(ses.aiSim.brief)}</p>
        <div style="font-size:2.4rem;font-weight:900;color:#34D399;">${simDone} / ${onlineList.length} Stations Calibrated (&ge;95% SLA)</div>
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
          <h1 style="font-size:2.4rem;margin:0 0 20px;">🏆 Winning Hub Pods &amp; Top Corridor Governors!</h1>
          <div class="grid-2" style="text-align:left;">
            <div style="background:rgba(255,255,255,0.1);padding:18px;border-radius:14px;">
              <div class="kicker" style="color:#34D399;">🥇 TOP SAUDI HUB PODS</div>
              ${topPods.map((p, i) => `<div style="font-size:1.2rem;font-weight:800;margin-top:10px;">${i === 0 ? '🏆' : `#${i + 1}`} ${esc(p.hubBadge)} ${esc(p.podName)} — ${p.avgScore} avg pts</div>`).join('')}
            </div>
            <div style="background:rgba(255,255,255,0.1);padding:18px;border-radius:14px;">
              <div class="kicker" style="color:#38BDF8;">⚡ TOP-5 INDIVIDUAL OPERATORS</div>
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

  return `
    <div class="card" style="padding:14px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div style="display:flex;align-items:center;gap:14px;">
        <img src="${qrSrc}" alt="QR" width="76" height="76" style="border-radius:10px;border:2px solid var(--bdr);padding:3px;background:#fff;" onerror="this.style.display='none'">
        <div>
          <div class="kicker">JOIN LIVE AT AIS215JAN27.WEB.APP &bull; ${esc(room.sessionCode)}</div>
          <div style="font-size:1.9rem;font-weight:900;letter-spacing:0.08em;color:var(--navy);">
            ROOM: <span style="color:var(--cyan);background:var(--cyan-soft);padding:2px 12px;border-radius:10px;">${esc(room.roomCode)}</span>
            <span class="badge badge-ok" style="font-size:0.95rem;vertical-align:middle;margin-left:8px;">● ${onlineList.length} Live</span>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn ghost" onclick="window.AIS.setTeacherViewMode('MOBILE')">📱 Phone Remote</button>
        <button class="btn ghost" onclick="window.AIS.setTeacherViewMode('FULL')">💻 Full Console</button>
      </div>
    </div>
    ${stageBody}
  `;
}
