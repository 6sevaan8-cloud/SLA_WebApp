import { getCurriculum, getTeacherPocket } from './course-loader.js?v=29';
import { esc } from './views-shift.js?v=29';

/**
 * Small-Class / Extra Time Toolkit (1–3 students or extra minutes)
 * Keeps ALL teacher follow-up probes, Spot-the-3-Lies answer keys, and unrevealed
 * curveballs strictly private — only spoiler-free prompts are projected to Smartboard/students.
 */

export function buildExtraTimeBoardPayload(ses, extraTime, kind, idx = 0, existingBoard = null, revealTwistIdx = null) {
  const et = extraTime || {};
  const sc = ses?.code || '';
  const base = {
    active: true,
    sessionCode: sc,
    kind,
    idx,
    updatedAt: Date.now()
  };

  if (kind === 'QUESTION') {
    const q = (et.questions || [])[idx];
    if (!q) return null;
    return {
      ...base,
      badge: `DISCUSSION Q${q.num} • ${String(q.tier || 'TALK').toUpperCase()}`,
      title: `Question ${q.num} (${q.tier})`,
      body: q.ask,
      bullets: [],
      keywords: [],
      twistText: null
    };
  }

  if (kind === 'ROLEPLAY') {
    const rp = et.roleplay;
    if (!rp) return null;
    const keepTwist = revealTwistIdx === 0 || (existingBoard?.kind === 'ROLEPLAY' && existingBoard?.sessionCode === sc && existingBoard?.twistText);
    return {
      ...base,
      badge: '🎭 LIVE ROLEPLAY (10 MIN)',
      title: rp.title || 'Live Roleplay',
      body: rp.setting || '',
      bullets: rp.traineeGoal ? [`Your Goal: ${rp.traineeGoal}`] : [],
      keywords: Array.isArray(rp.keywords) ? rp.keywords.slice(0, 3) : [],
      twistText: revealTwistIdx === 0 ? rp.curveball : keepTwist ? existingBoard.twistText : null
    };
  }

  if (kind === 'SPOT_LIES') {
    const sl = et.spotLies;
    if (!sl) return null;
    return {
      ...base,
      badge: '🔍 SPOT THE 3 LIES (10 MIN)',
      title: sl.docTitle || sl.title || 'Broken Workplace Document',
      body: 'Read these 5 lines together. Hunt for the 3 lies / rule mistakes!',
      bullets: Array.isArray(sl.lines) ? sl.lines.slice(0, 5) : [],
      keywords: [],
      twistText: null
    };
  }

  if (kind === 'WYR') {
    const wyr = (et.wouldYouRather || [])[idx];
    if (!wyr) return null;
    const sameCard = existingBoard?.kind === 'WYR' && existingBoard?.idx === idx && existingBoard?.sessionCode === sc;
    return {
      ...base,
      badge: `⚖️ WOULD YOU RATHER • CHOICE ${idx + 1}/3`,
      title: wyr.title || `Choice ${idx + 1}`,
      body: 'Pick Option A or Option B — then explain WHY in 30 seconds!',
      bullets: [`A) ${wyr.optionA}`, `B) ${wyr.optionB}`],
      keywords: [],
      twistText: revealTwistIdx === 0 ? wyr.twist : sameCard ? existingBoard.twistText || null : null
    };
  }

  if (kind === 'BUILD') {
    const bc = et.buildChallenge;
    if (!bc) return null;
    const sameCard = existingBoard?.kind === 'BUILD' && existingBoard?.sessionCode === sc;
    const activeDisasters = Array.isArray(sameCard ? existingBoard.disasters : null)
      ? [...existingBoard.disasters]
      : [];
    if (typeof revealTwistIdx === 'number' && bc.disasters?.[revealTwistIdx]) {
      const dTxt = bc.disasters[revealTwistIdx];
      if (!activeDisasters.includes(dTxt)) activeDisasters.push(dTxt);
    }
    return {
      ...base,
      badge: '🗺️ BUILD IT + 2 DISASTERS (15 MIN)',
      title: bc.title || 'Mini-Design Challenge',
      body: bc.brief || '',
      bullets: Array.isArray(bc.checklist) ? bc.checklist.slice(0, 3).map((x) => `☐ ${x}`) : [],
      keywords: [],
      disasters: activeDisasters,
      twistText: activeDisasters.length ? activeDisasters[activeDisasters.length - 1] : null
    };
  }

  return null;
}

export function renderExtraTimeBoardCardHtml(board, isTeacher = false) {
  if (!board || !board.active) return '';
  const bullets = Array.isArray(board.bullets) ? board.bullets : [];
  const kws = Array.isArray(board.keywords) ? board.keywords : [];
  const disasters = Array.isArray(board.disasters) ? board.disasters : [];
  const isWyr = board.kind === 'WYR';

  return `
    <div class="card extra-time-board-card" style="background:#0F172A;color:#F8FAFC;border:3px solid #38BDF8;padding:${isTeacher ? '26px 30px' : '18px 20px'};margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <span class="badge" style="background:rgba(56,189,248,0.22);color:#7DD3FC;border:1px solid #38BDF8;font-size:${isTeacher ? '0.92rem' : '0.76rem'};padding:5px 12px;">
          ${esc(board.badge || '☕ EXTRA TIME ACTIVITY')}
        </span>
        ${
          isTeacher
            ? `<button class="btn err" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.clearExtraTimeBoard()">✕ Clear Board</button>`
            : ''
        }
      </div>

      <h2 style="margin:12px 0 8px;color:#FFFFFF;font-size:${isTeacher ? '1.85rem' : '1.22rem'};line-height:1.25;">
        ${esc(board.title || '')}
      </h2>

      ${
        board.body
          ? `<p style="margin:0 0 14px;color:#E2E8F0;font-size:${isTeacher ? '1.35rem' : '1.02rem'};line-height:1.45;font-weight:600;">${esc(board.body)}</p>`
          : ''
      }

      ${
        bullets.length
          ? isWyr
            ? `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin-top:8px;">
                ${bullets
                  .map(
                    (b, bi) => `
                  <div style="background:${bi === 0 ? 'rgba(14,165,233,0.18)' : 'rgba(16,185,129,0.18)'};border:2px solid ${bi === 0 ? '#38BDF8' : '#34D399'};border-radius:12px;padding:14px 16px;font-size:${isTeacher ? '1.22rem' : '0.98rem'};font-weight:700;color:#FFFFFF;">
                    ${esc(b)}
                  </div>
                `
                  )
                  .join('')}
              </div>`
            : `<div style="display:flex;flex-direction:column;gap:8px;margin-top:6px;">
                ${bullets
                  .map(
                    (b) => `
                  <div style="background:rgba(255,255,255,0.08);border-left:4px solid #38BDF8;border-radius:8px;padding:10px 14px;font-size:${isTeacher ? '1.18rem' : '0.95rem'};color:#F1F5F9;">
                    ${esc(b)}
                  </div>
                `
                  )
                  .join('')}
              </div>`
          : ''
      }

      ${
        kws.length
          ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
              <span style="color:#94A3B8;font-size:0.86rem;font-weight:700;align-self:center;">Use these words:</span>
              ${kws.map((k) => `<span class="badge" style="background:#1E293B;color:#38BDF8;border:1px solid #475569;font-size:${isTeacher ? '0.98rem' : '0.82rem'};padding:5px 10px;">${esc(k)}</span>`).join('')}
            </div>`
          : ''
      }

      ${
        disasters.length
          ? disasters
              .map(
                (d) => `
            <div style="margin-top:14px;padding:12px 16px;background:rgba(245,158,11,0.22);border:2px solid #FBBF24;border-radius:10px;color:#FEF3C7;font-size:${isTeacher ? '1.18rem' : '0.96rem'};font-weight:800;">
              ⚡ ${esc(d)}
            </div>
          `
              )
              .join('')
          : board.twistText
            ? `<div style="margin-top:14px;padding:12px 16px;background:rgba(245,158,11,0.22);border:2px solid #FBBF24;border-radius:10px;color:#FEF3C7;font-size:${isTeacher ? '1.18rem' : '0.96rem'};font-weight:800;">
                ⚡ ${esc(board.twistText)}
              </div>`
            : ''
      }
    </div>
  `;
}

export function renderExtraTimePanelHtml(state, ses, opts = {}) {
  const compact = !!opts.compact;
  const CURRICULUM = getCurriculum() || {};
  const TEACHER_POCKET = getTeacherPocket() || {};
  const pocket = TEACHER_POCKET[ses.code] || {};
  const et = pocket.extraTime || null;
  const sub = state.extraTimeSubTab || 'QUESTIONS'; // 'QUESTIONS' | 'ROLEPLAY' | 'SPOT_LIES' | 'WYR' | 'BUILD'
  const activeBoard = state.roomDoc?.extraTimeBoard || state.localProjectedExtraTime || null;
  const isLive = !!state.roomDoc?.isOpen;

  if (!et) {
    return `<div class="card">No Small-Class / Extra Time pack found for <strong>${esc(ses.code)}</strong>.</div>`;
  }

  const subTabs = [
    ['QUESTIONS', '💬 10 Qs'],
    ['ROLEPLAY', '🎭 Roleplay'],
    ['SPOT_LIES', '🔍 3 Lies'],
    ['WYR', '⚖️ Would You'],
    ['BUILD', '🗺️ Build +2']
  ];

  const headerCard = `
    <div class="card accent-cyan" style="padding:${compact ? '12px' : '16px 20px'};margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
        <div>
          <div class="kicker" style="color:var(--cyan);">☕ SMALL-CLASS &amp; EXTRA TIME TOOLKIT &bull; 1–3 STUDENTS</div>
          <h2 style="margin:3px 0 2px;font-size:${compact ? '1.05rem' : '1.28rem'};">${esc(CURRICULUM.courseCode || state.activeCourse || '')} &bull; ${esc(ses.code)}: ${esc(ses.title)}</h2>
          <div style="font-size:0.82rem;color:var(--muted);">
            ${isLive ? '📡 Project sends spoiler-free cards live to Smartboard &amp; online student phones.' : '🖥️ Project opens a clean full-screen spoiler-free card right here.'}
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          ${
            !compact
              ? `<select class="select" style="padding:6px 10px;font-size:0.84rem;font-weight:700;max-width:250px;" onchange="window.AIS.selectSession(Number(this.value))">
                  ${(CURRICULUM.sessions || [])
                    .map(
                      (s, idx) =>
                        `<option value="${idx}" ${idx === state.sessionIdx ? 'selected' : ''}>${esc(s.code)} — ${esc(String(s.title || '').slice(0, 32))}</option>`
                    )
                    .join('')}
                </select>`
              : ''
          }
          <button class="btn ghost" style="padding:7px 11px;font-size:0.8rem;" onclick="window.AIS.printExtraTimeLessonSheet()">🖨️ Print A4 Sheet</button>
        </div>
      </div>

      ${
        activeBoard?.active
          ? `<div style="margin-top:10px;padding:8px 12px;background:#EFF6FF;border:1.5px solid #38BDF8;border-radius:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <span style="font-size:0.84rem;font-weight:800;color:#0369A1;">📡 On Board Now: ${esc(activeBoard.badge || activeBoard.title || 'Card')}</span>
              <button class="btn err" style="padding:4px 10px;font-size:0.76rem;" onclick="window.AIS.clearExtraTimeBoard()">⏹ Clear Board</button>
            </div>`
          : ''
      }

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
        ${subTabs
          .map(
            ([k, lbl]) => `
          <button class="btn ${sub === k ? 'cyan' : 'ghost'}" style="padding:${compact ? '6px 9px' : '7px 13px'};font-size:${compact ? '0.78rem' : '0.84rem'};" onclick="window.AIS.setExtraTimeSubTab('${k}')">${lbl}</button>
        `
          )
          .join('')}
      </div>
    </div>
  `;

  let bodyHtml = '';

  if (sub === 'QUESTIONS') {
    const groups = [
      { label: '🟢 Tier 1: Easy Warm-Up (Q1–Q3)', items: (et.questions || []).filter((q) => q.tier === 'Warm-Up') },
      { label: '🔵 Tier 2: Saudi Work Dilemmas (Q4–Q7)', items: (et.questions || []).filter((q) => q.tier === 'Work Dilemma') },
      { label: '🟣 Tier 3: Mini-Debates (Q8–Q10)', items: (et.questions || []).filter((q) => q.tier === 'Mini-Debate') }
    ];
    bodyHtml = groups
      .map(
        (grp) => `
      <div class="card" style="padding:${compact ? '12px' : '15px 18px'};margin-bottom:10px;">
        <div class="kicker" style="margin-bottom:8px;">${esc(grp.label)}</div>
        ${grp.items
          .map((q) => {
            const qIdx = (et.questions || []).indexOf(q);
            const askedKey = `et_asked_${ses.code}_${qIdx}`;
            const probeKey = `et_probe_${ses.code}_${qIdx}`;
            const isAsked = !!state.localUi[askedKey];
            const showProbe = !!state.localUi[probeKey];
            const isOnBoard = activeBoard?.kind === 'QUESTION' && activeBoard?.idx === qIdx && activeBoard?.sessionCode === ses.code;
            return `
            <div class="mini-card" style="margin-bottom:8px;background:${isAsked ? '#F8FAFC' : '#FFFFFF'};opacity:${isAsked ? '0.76' : '1'};border-left:4px solid ${isOnBoard ? '#0284C7' : isAsked ? '#10B981' : '#CBD5E1'};padding:10px 12px;">
              <div style="font-weight:800;font-size:${compact ? '0.9rem' : '0.98rem'};color:#0F172A;">
                <span style="color:var(--cyan);">Q${q.num}.</span> ${esc(q.ask)}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                <button class="btn ${isAsked ? 'ok' : 'ghost'}" style="padding:4px 9px;font-size:0.75rem;" onclick="window.AIS.toggleUiFlag('${askedKey}')">${isAsked ? '☑ Asked' : '☐ Mark Asked'}</button>
                <button class="btn ghost" style="padding:4px 9px;font-size:0.75rem;" onclick="window.AIS.toggleUiFlag('${probeKey}')">${showProbe ? 'Hide Probe' : '👁 Follow-Up Probe'}</button>
                <button class="btn ${isOnBoard ? 'cyan' : 'warn'}" style="padding:4px 9px;font-size:0.75rem;" onclick="window.AIS.projectExtraTimeCard('QUESTION', ${qIdx})">${isOnBoard ? '📡 On Board' : '🖥️ Project'}</button>
              </div>
              ${
                showProbe
                  ? `<div style="margin-top:7px;padding:7px 10px;background:#F0F9FF;border-left:3px solid #0284C7;border-radius:6px;font-size:0.84rem;color:#0F172A;">
                      <strong>Private Teacher Probe:</strong> ${esc(q.probe)}
                    </div>`
                  : ''
              }
            </div>
          `;
          })
          .join('')}
      </div>
    `
      )
      .join('');
  } else if (sub === 'ROLEPLAY') {
    const rp = et.roleplay || {};
    const onBoard = activeBoard?.kind === 'ROLEPLAY' && activeBoard?.sessionCode === ses.code;
    bodyHtml = `
      <div class="card accent-purple" style="padding:${compact ? '12px' : '16px 18px'};">
        <div class="kicker" style="color:var(--purple);">🎭 RAPID BOSS-VS-TRAINEE ROLEPLAY (10 MIN)</div>
        <h3 style="margin:6px 0;">${esc(rp.title || '')}</h3>
        <div style="font-size:0.92rem;line-height:1.5;">
          <p style="margin:4px 0;"><strong>Setting (Student Sees):</strong> ${esc(rp.setting || '')}</p>
          <p style="margin:4px 0;"><strong>Trainee Goal (Student Sees):</strong> ${esc(rp.traineeGoal || '')}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0;">
            ${(rp.keywords || []).map((k) => `<span class="badge badge-info">${esc(k)}</span>`).join('')}
          </div>
          <div class="mini-card" style="background:#FFF7ED;border-left:4px solid #D97706;margin-top:8px;">
            <strong>🔒 Private Teacher Script:</strong> ${esc(rp.teacherRole || '')}
          </div>
          <div class="mini-card" style="background:#FEF2F2;border-left:4px solid #DC2626;margin-top:8px;">
            <strong>🔒 Hidden Round-2 Curveball:</strong> ${esc(rp.curveball || '')}
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn ${onBoard ? 'cyan' : 'ok'}" onclick="window.AIS.projectExtraTimeCard('ROLEPLAY', 0)">${onBoard ? '📡 Brief On Board' : '🖥️ Project Brief'}</button>
          <button class="btn warn" onclick="window.AIS.pushExtraTimeTwist('ROLEPLAY', 0, 0)">⚡ Drop Round-2 Curveball</button>
        </div>
      </div>
    `;
  } else if (sub === 'SPOT_LIES') {
    const sl = et.spotLies || {};
    const ansKey = `et_lies_ans_${ses.code}`;
    const showAns = !!state.localUi[ansKey];
    const onBoard = activeBoard?.kind === 'SPOT_LIES' && activeBoard?.sessionCode === ses.code;
    bodyHtml = `
      <div class="card accent-warn" style="padding:${compact ? '12px' : '16px 18px'};">
        <div class="kicker" style="color:var(--warn);">🔍 SPOT THE 3 LIES — BROKEN AUDIT (10 MIN)</div>
        <h3 style="margin:6px 0;">${esc(sl.docTitle || sl.title || '')}</h3>
        <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
          ${(sl.lines || [])
            .map(
              (ln) => `<div class="mini-card" style="background:#FFFFFF;font-size:0.9rem;padding:8px 12px;">${esc(ln)}</div>`
            )
            .join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn ${onBoard ? 'cyan' : 'ok'}" onclick="window.AIS.projectExtraTimeCard('SPOT_LIES', 0)">${onBoard ? '📡 5 Lines On Board' : '🖥️ Project 5 Lines (No Answers)'}</button>
          <button class="btn ghost" onclick="window.AIS.toggleUiFlag('${ansKey}')">${showAns ? 'Hide 3-Lie Key' : '👁 Reveal 3-Lie Answer Key'}</button>
        </div>
        ${
          showAns
            ? `<div class="mini-card" style="background:#FEF2F2;border-left:4px solid #DC2626;margin-top:10px;font-size:0.86rem;">
                <strong>🔒 Private 3-Lie Answer Key:</strong>
                <ul style="margin:6px 0 0;padding-left:18px;">
                  ${(sl.answers || []).map((a) => `<li style="margin-bottom:4px;">${esc(a)}</li>`).join('')}
                </ul>
              </div>`
            : ''
        }
      </div>
    `;
  } else if (sub === 'WYR') {
    bodyHtml = (et.wouldYouRather || [])
      .map((wyr, idx) => {
        const onBoard = activeBoard?.kind === 'WYR' && activeBoard?.idx === idx && activeBoard?.sessionCode === ses.code;
        return `
        <div class="card" style="padding:${compact ? '12px' : '15px 18px'};margin-bottom:10px;border-left:5px solid ${onBoard ? '#0284C7' : '#8B5CF6'};">
          <div class="kicker" style="color:var(--purple);">⚖️ TRADE-OFF ${idx + 1} OF 3</div>
          <h3 style="margin:4px 0 8px;">${esc(wyr.title || '')}</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;">
            <div class="mini-card" style="background:#F0F9FF;"><strong>Option A:</strong> ${esc(wyr.optionA || '')}</div>
            <div class="mini-card" style="background:#ECFDF5;"><strong>Option B:</strong> ${esc(wyr.optionB || '')}</div>
          </div>
          <div class="mini-card" style="background:#FFFBEB;border-left:4px solid #D97706;margin-top:8px;font-size:0.84rem;">
            <strong>🔒 Hidden Twist:</strong> ${esc(wyr.twist || '')}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn ${onBoard ? 'cyan' : 'ok'}" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.projectExtraTimeCard('WYR', ${idx})">${onBoard ? '📡 On Board' : '🖥️ Project A vs B'}</button>
            <button class="btn warn" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.pushExtraTimeTwist('WYR', ${idx}, 0)">⚡ Drop Twist to Board</button>
          </div>
        </div>
      `;
      })
      .join('');
  } else if (sub === 'BUILD') {
    const bc = et.buildChallenge || {};
    const onBoard = activeBoard?.kind === 'BUILD' && activeBoard?.sessionCode === ses.code;
    bodyHtml = `
      <div class="card accent-ok" style="padding:${compact ? '12px' : '16px 18px'};">
        <div class="kicker" style="color:var(--ok);">🗺️ WHITEBOARD / A4 BUILD IT + 2 DISASTERS (15 MIN)</div>
        <h3 style="margin:6px 0;">${esc(bc.title || '')}</h3>
        <p style="margin:4px 0 8px;font-size:0.94rem;">${esc(bc.brief || '')}</p>
        <div style="margin-bottom:8px;">
          ${(bc.checklist || []).map((c) => `<div style="font-size:0.88rem;margin:3px 0;">☐ ${esc(c)}</div>`).join('')}
        </div>
        ${(bc.disasters || [])
          .map(
            (d, di) => `
          <div class="mini-card" style="background:#FFFBEB;border-left:4px solid #D97706;margin-top:6px;font-size:0.85rem;">
            <strong>🔒 Hidden Disaster #${di + 1}:</strong> ${esc(d)}
          </div>
        `
          )
          .join('')}
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button class="btn ${onBoard ? 'cyan' : 'ok'}" onclick="window.AIS.projectExtraTimeCard('BUILD', 0)">${onBoard ? '📡 Challenge On Board' : '🖥️ Project Challenge'}</button>
          <button class="btn warn" onclick="window.AIS.pushExtraTimeTwist('BUILD', 0, 0)">⚡ Drop Disaster #1</button>
          <button class="btn err" onclick="window.AIS.pushExtraTimeTwist('BUILD', 0, 1)">⚡ Drop Disaster #2</button>
        </div>
      </div>
    `;
  }

  const footerHtml = `
    <div class="card" style="padding:12px 16px;margin-top:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;background:#F8FAFC;">
      <div style="font-size:0.85rem;color:var(--muted);font-weight:700;">Need a quick solo energy reset or English roleplay?</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn purple" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.startSoloArena('${esc(ses.code)}');window.AIS.switchMainTab('SHIFT');window.AIS.setTeacherViewMode('FULL');">⚡ Solo Arena Quiz</button>
        <button class="btn ghost" style="padding:6px 12px;font-size:0.82rem;" onclick="window.AIS.openExtraStudy()">📚 Extra Study (LogiBridge)</button>
      </div>
    </div>
  `;

  return `${headerCard}${bodyHtml}${footerHtml}`;
}

export function renderExtraTimePrintSheetHtml(ses, extraTime, courseCode) {
  const et = extraTime || {};
  const rp = et.roleplay || {};
  const sl = et.spotLies || {};
  const bc = et.buildChallenge || {};
  return `
    <div class="et-print-sheet">
      <div class="et-print-hdr">
        <div><strong>SAUDI LOGISTICS ACADEMY</strong> &bull; ${esc(courseCode)} &bull; ${esc(ses.code)}</div>
        <div>Small-Class / Extra Time Sheet (1–3 Students)</div>
      </div>
      <h1 class="et-print-h1">${esc(ses.code)}: ${esc(ses.title)}</h1>
      <h2 class="et-print-h2">Part A — Student Prompt Sheet (Show or Hand Out)</h2>
      <h3 class="et-print-h3">1. Discussion Questions (Pick 3–5)</h3>
      <ol class="et-print-list">
        ${(et.questions || []).map((q) => `<li><strong>[${esc(q.tier)}]</strong> ${esc(q.ask)}</li>`).join('')}
      </ol>
      <h3 class="et-print-h3">2. Rapid Roleplay (10 min): ${esc(rp.title || '')}</h3>
      <p><strong>Setting:</strong> ${esc(rp.setting || '')}</p>
      <p><strong>Goal:</strong> ${esc(rp.traineeGoal || '')} &bull; <strong>Keywords:</strong> ${(rp.keywords || []).map((k) => esc(k)).join(', ')}</p>
      <h3 class="et-print-h3">3. Spot the 3 Lies — ${esc(sl.docTitle || '')}</h3>
      <div class="et-print-box">${(sl.lines || []).map((l) => `<div>${esc(l)}</div>`).join('')}</div>
      <h3 class="et-print-h3">4. Would You Rather (10 min)</h3>
      ${(et.wouldYouRather || []).map((w) => `<p><strong>${esc(w.title)}:</strong> A) ${esc(w.optionA)} <strong>OR</strong> B) ${esc(w.optionB)}</p>`).join('')}
      <h3 class="et-print-h3">5. Build It Challenge (15 min)</h3>
      <p>${esc(bc.brief || '')}</p>
      <ul>${(bc.checklist || []).map((c) => `<li>☐ ${esc(c)}</li>`).join('')}</ul>

      <div class="et-print-break"></div>
      <div class="et-print-hdr">
        <div><strong>TEACHER PRIVATE KEY</strong> &bull; ${esc(courseCode)} &bull; ${esc(ses.code)}</div>
        <div>Do Not Distribute to Students</div>
      </div>
      <h2 class="et-print-h2">Part B — Private Teacher Follow-Ups, Keys &amp; Curveballs</h2>
      <h3 class="et-print-h3">1. Follow-Up Probes (Q1–Q10)</h3>
      <ol class="et-print-list">
        ${(et.questions || []).map((q) => `<li><strong>Q${q.num}:</strong> ${esc(q.probe)}</li>`).join('')}
      </ol>
      <h3 class="et-print-h3">2. Roleplay Script &amp; Round-2 Curveball</h3>
      <p>${esc(rp.teacherRole || '')}</p>
      <p class="et-print-key">${esc(rp.curveball || '')}</p>
      <h3 class="et-print-h3">3. Spot the 3 Lies — Answer Key</h3>
      <ul>${(sl.answers || []).map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      <h3 class="et-print-h3">4. Would You Rather — Twists</h3>
      <ul>${(et.wouldYouRather || []).map((w) => `<li><strong>${esc(w.title)}:</strong> ${esc(w.twist)}</li>`).join('')}</ul>
      <h3 class="et-print-h3">5. Build It — 2 Disasters</h3>
      <ul>${(bc.disasters || []).map((d) => `<li>${esc(d)}</li>`).join('')}</ul>
    </div>
  `;
}
