import { CURRICULUM } from '../data/curriculum.js';
import { STUDY_UNITS, OFFLINE_UNIT_AR, PRACTICE_150Q } from '../data/study_hub.js';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export const AIS215_TOOLS = [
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

/**
 * Compute realistic simulated ROI & Risk metrics from a squad's 4-Part Project Blueprint
 */
export function computeProjectRoi(projectDoc) {
  const scen =
    CURRICULUM.projectScenarios.find((s) => s.id === projectDoc?.scenarioId) ||
    CURRICULUM.projectScenarios[0];
  const base = scen.baseline;

  const p1 = projectDoc?.part1 || {};
  const p2 = projectDoc?.part2 || {};
  const p3 = projectDoc?.part3 || {};

  const steps = Array.isArray(p2.steps) ? p2.steps : [];
  const filledSteps = steps.filter((st) => st && st.tool && (st.action || '').trim().length >= 6).length;
  const distinctTools = new Set(steps.map((st) => st?.tool).filter(Boolean)).size;
  const hasPrompt =
    (p3.role || '').trim().length >= 4 &&
    (p3.context || '').trim().length >= 8 &&
    (p3.format || '').trim().length >= 5;
  const hasHitl = (p3.hitlRule || '').trim().length >= 10;
  const hasRisk = (p1.privacyRisk || '').trim().length >= 8;

  const readinessScore = Math.min(
    100,
    filledSteps * 15 +
      Math.min(3, distinctTools) * 5 +
      (hasPrompt ? 12 : 0) +
      (hasHitl ? 8 : 0) +
      (hasRisk ? 5 : 0)
  );

  const speedFactor = 0.12 + 0.76 * (readinessScore / 100);
  const newMins = Math.max(1.2, +(base.minsPerCase * (1 - speedFactor)).toFixed(1));
  const newErr = Math.max(0.6, +(base.errorPct * (1 - speedFactor * 0.92)).toFixed(1));
  const hrsSavedMonth = Math.max(
    0,
    Math.round(((base.minsPerCase - newMins) * base.weeklyCases * 4.3) / 60)
  );
  const sarProtectedMonth = Math.round(base.monthlySarRisk * (readinessScore / 100) * 0.84);

  return {
    scen,
    readinessScore,
    baseMins: base.minsPerCase,
    newMins,
    baseErr: base.errorPct,
    newErr,
    hrsSavedMonth,
    sarProtectedMonth,
    hasPrompt,
    hasHitl,
    filledSteps
  };
}

/**
 * Render Day-1 Unlocked Midterm & Final Study Hub (Study Guide PDF + Unit Blueprints + 150Q Practice + Bilingual Vocab)
 */
export function renderStudyHubHtml(state) {
  const f = state.studyFilter;
  const stats = state.userProfile?.practiceStats || {};

  let totalAnswered = 0;
  let totalRight = 0;
  let midtermRight = 0;
  let finalRight = 0;

  PRACTICE_150Q.forEach((q) => {
    const rec = stats[q.id];
    if (rec !== undefined) {
      totalAnswered++;
      const ok = rec === true || rec?.ok === true;
      if (ok) {
        totalRight++;
        if (q.exam === 'Midterm') midtermRight++;
        else finalRight++;
      }
    }
  });

  const filteredUnits = STUDY_UNITS.filter((u) => f.exam === 'ALL' || u.exam === f.exam);

  const filteredQs = PRACTICE_150Q.filter((q) => {
    if (f.exam !== 'ALL' && q.exam !== f.exam) return false;
    if (f.unit !== 'ALL' && q.unit !== f.unit) return false;
    if (f.qType === 'MCQ' && q.type !== 'MCQ') return false;
    if (f.qType === 'WRITTEN' && q.type === 'MCQ') return false;
    const rec = stats[q.id];
    const isOk = rec === true || rec?.ok === true;
    if (f.status === 'TODO' && rec !== undefined) return false;
    if (f.status === 'RETRY' && (rec === undefined || isOk)) return false;
    if (f.search) {
      const s = f.search.toLowerCase();
      if (!q.stem.toLowerCase().includes(s) && !q.unit.toLowerCase().includes(s)) return false;
    }
    return true;
  });

  const visibleQs = filteredQs.slice(0, f.limit || 25);

  const unitCardsHtml = filteredUnits
    .map((u) => {
      const ar = OFFLINE_UNIT_AR[u.unit] || '';
      return `
      <div class="mini-card" style="background:#fff;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="badge ${u.exam === 'Midterm' ? 'badge-info' : 'badge-purple'}">${esc(u.exam)} &bull; ${esc(u.unit)} (${esc(u.sessions)})</span>
          <button class="btn ghost" style="padding:3px 9px;font-size:0.76rem;" onclick="window.AIS.filterStudyUnit('${esc(u.unit)}')">Practice ${esc(u.unit)} →</button>
        </div>
        <h3 style="margin:6px 0 5px;font-size:1rem;">${esc(u.title)}</h3>
        <p style="margin:0 0 8px;font-size:0.88rem;color:var(--muted);">${esc(u.summary)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:${f.showArabic && ar ? '8px' : '0'};">
          ${u.keyTerms
            .map(
              (t) =>
                `<button class="badge badge-ok" style="cursor:pointer;" onclick="window.AIS.openTerm('${esc(t)}')">📘 ${esc(t)}</button>`
            )
            .join('')}
        </div>
        ${
          f.showArabic && ar
            ? `<div class="ar-rtl" style="font-size:0.86rem;background:#ECFDF5;padding:8px 10px;border-radius:8px;border:1px solid #A7F3D0;color:#064E3B;">${esc(ar)}</div>`
            : ''
        }
      </div>
    `;
    })
    .join('');

  const questionsHtml = visibleQs
    .map((q) => {
      const rec = stats[q.id];
      const draftVal = state.writtenPracticeDrafts[q.id] || (typeof rec?.text === 'string' ? rec.text : '');
      const letters = ['A', 'B', 'C', 'D'];

      if (q.type === 'MCQ') {
        const picked = typeof rec === 'object' ? rec.choice : undefined;
        const isDone = picked !== undefined;
        return `
          <div class="card ${isDone ? (picked === q.answer ? 'accent-ok' : 'accent-err') : 'accent-cyan'}">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="kicker">${esc(q.id)} &bull; ${esc(q.exam)} &bull; ${esc(q.unit)} (${esc(q.page || '')}) &bull; ${q.marks} Mark</span>
              ${
                isDone
                  ? `<span class="badge ${picked === q.answer ? 'badge-ok' : 'badge-err'}">${picked === q.answer ? '✓ Mastered' : '✗ Retry Needed'}</span>`
                  : '<span class="badge badge-info">MCQ</span>'
              }
            </div>
            <h3 style="margin:4px 0 10px;font-size:1.02rem;">${esc(q.stem)}</h3>
            ${q.options
              .map((opt, oi) => {
                let cls = 'opt-btn';
                if (isDone) {
                  if (oi === q.answer) cls += ' correct';
                  else if (oi === picked) cls += ' wrong';
                }
                return `<button class="${cls}" onclick="window.AIS.answerStudyMcq('${esc(q.id)}', ${oi})"><strong>${letters[oi]})</strong> ${esc(opt)}</button>`;
              })
              .join('')}
            ${
              isDone
                ? `<div style="margin-top:8px;padding:10px 12px;border-radius:9px;background:#ECFDF5;border:1px solid #A7F3D0;font-size:0.89rem;">
                    <strong>Why:</strong> ${esc(q.coaching)}
                    <button class="btn ghost" style="padding:3px 8px;font-size:0.76rem;margin-left:8px;" onclick="window.AIS.resetStudyItem('${esc(q.id)}')">↺ Retry</button>
                  </div>`
                : ''
            }
          </div>
        `;
      }

      // Written SAQ / LAQ Practice Trainer
      const wc = draftVal.trim() ? draftVal.trim().split(/\s+/).length : 0;
      const kws = q.keywords || [];
      const hits = kws.filter((kw) => draftVal.toLowerCase().includes(kw.toLowerCase()));
      const showModel = !!state.studyReveal[q.id];
      return `
        <div class="card accent-purple">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <span class="kicker" style="color:var(--purple);">${esc(q.id)} &bull; ${esc(q.exam)} WRITTEN (${esc(q.type)}) &bull; ${esc(q.unit)} &bull; ${q.marks} Marks</span>
            <span class="badge ${wc >= (q.minWords || 15) && hits.length >= Math.min(2, kws.length) ? 'badge-ok' : 'badge-warn'}">${wc} words &bull; ${hits.length}/${kws.length} key concepts</span>
          </div>
          <h3 style="margin:4px 0 8px;font-size:1.02rem;">${esc(q.stem)}</h3>
          <div style="font-size:0.84rem;color:var(--muted);margin-bottom:8px;">
            <strong>Target Length:</strong> ${esc(q.targetRange || '20–40 words')} &nbsp;|&nbsp;
            <strong>Concepts to Cover:</strong> ${kws.map((k) => `<span class="badge ${draftVal.toLowerCase().includes(k.toLowerCase()) ? 'badge-ok' : 'badge-info'}" style="margin-right:4px;">${esc(k)}</span>`).join('')}
          </div>
          <textarea class="textarea" placeholder="Draft your plain-English exam answer here..." oninput="window.AIS.inputStudyWritten('${esc(q.id)}', this.value)">${esc(draftVal)}</textarea>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <button class="btn ok" onclick="window.AIS.saveStudyWritten('${esc(q.id)}')">💾 Save &amp; Check Mastery</button>
            <button class="btn ghost" onclick="window.AIS.toggleStudyModel('${esc(q.id)}')">${showModel ? 'Hide Model Answer' : '👁️ Compare Full-Mark Model Answer'}</button>
          </div>
          ${
            showModel
              ? `<div style="margin-top:10px;padding:11px 14px;border-radius:10px;background:#F3E8FF;border:1px solid #DDD6FE;font-size:0.9rem;">
                  <strong>Full-Mark Plain-English Model Answer:</strong><br>"${esc(q.modelAnswer)}"
                </div>`
              : ''
          }
        </div>
      `;
    })
    .join('');

  return `
    <div class="card hero">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:14px;">
        <div>
          <div class="kicker">DAY-1 OPEN ACCESS &bull; MIDTERM (UNITS 1–6) &amp; FINAL (UNITS 7–12)</div>
          <h1 style="margin:6px 0;font-size:1.55rem;">📚 AIS215 Exam Study Guide &amp; 150-Question Mastery Hub</h1>
          <p style="margin:0;color:#CBD5E1;font-size:0.92rem;max-width:760px;">
            Available from Day 1 so you can study ahead anytime. Your progress saves automatically to your personal SLA Trainee account.
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn ok lg" href="assets/docs/AIS215_Student_Study_Guide.pdf" target="_blank" rel="noopener" style="text-decoration:none;">
            📄 Open Official Study Guide (.PDF)
          </a>
          <button class="btn ghost" onclick="window.AIS.openGlossaryModal()">🌐 55-Term Bilingual Glossary</button>
        </div>
      </div>

      <div class="grid-4" style="margin-top:16px;">
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">OVERALL MASTERY</div>
          <div style="font-size:1.35rem;font-weight:900;">${totalRight} / 150 <span style="font-size:0.85rem;color:#34D399;">(${Math.round((totalRight / 150) * 100)}%)</span></div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">MIDTERM PREP (UNITS 1–6)</div>
          <div style="font-size:1.35rem;font-weight:900;">${midtermRight} / 75</div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">FINAL PREP (UNITS 7–12)</div>
          <div style="font-size:1.35rem;font-weight:900;">${finalRight} / 75</div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">ATTEMPTED</div>
          <div style="font-size:1.35rem;font-weight:900;">${totalAnswered} items</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div>
          <div class="kicker">UNIT-BY-UNIT STUDY BLUEPRINTS (UNITS 1–12)</div>
          <h2 style="margin:2px 0 0;">Core Rules &amp; Locked Exam Vocabulary</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn ${f.showUnits ? 'cyan' : 'ghost'}" onclick="window.AIS.setStudyFilter('showUnits', ${!f.showUnits})">${f.showUnits ? '▾ Hide Unit Cards' : '▸ Show 12 Unit Cards'}</button>
          <button class="btn ${f.showArabic ? 'ok' : 'ghost'}" onclick="window.AIS.setStudyFilter('showArabic', ${!f.showArabic})">🌐 شرح بالعربية ${f.showArabic ? 'ON' : 'OFF'}</button>
        </div>
      </div>
      ${f.showUnits ? `<div class="grid-3">${unitCardsHtml}</div>` : ''}
    </div>

    <div class="card">
      <div class="kicker">FILTER 150 PRACTICE QUESTIONS (${filteredQs.length} MATCHING)</div>
      <div class="grid-4" style="margin-top:8px;">
        <div>
          <label class="field-label">Exam Scope</label>
          <select class="select" onchange="window.AIS.setStudyFilter('exam', this.value)">
            <option value="ALL" ${f.exam === 'ALL' ? 'selected' : ''}>All 150 (Midterm + Final)</option>
            <option value="Midterm" ${f.exam === 'Midterm' ? 'selected' : ''}>Midterm Only (Units 1–6)</option>
            <option value="Final" ${f.exam === 'Final' ? 'selected' : ''}>Final Only (Units 7–12)</option>
          </select>
        </div>
        <div>
          <label class="field-label">Unit</label>
          <select class="select" onchange="window.AIS.setStudyFilter('unit', this.value)">
            <option value="ALL">All Units</option>
            ${STUDY_UNITS.map((u) => `<option value="${esc(u.unit)}" ${f.unit === u.unit ? 'selected' : ''}>${esc(u.unit)}: ${esc(u.title.slice(0, 26))}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">Question Type</label>
          <select class="select" onchange="window.AIS.setStudyFilter('qType', this.value)">
            <option value="ALL" ${f.qType === 'ALL' ? 'selected' : ''}>MCQs + Written Tasks</option>
            <option value="MCQ" ${f.qType === 'MCQ' ? 'selected' : ''}>Multiple Choice (MCQ)</option>
            <option value="WRITTEN" ${f.qType === 'WRITTEN' ? 'selected' : ''}>Short &amp; Long Written</option>
          </select>
        </div>
        <div>
          <label class="field-label">Mastery Filter</label>
          <select class="select" onchange="window.AIS.setStudyFilter('status', this.value)">
            <option value="ALL" ${f.status === 'ALL' ? 'selected' : ''}>Show All</option>
            <option value="TODO" ${f.status === 'TODO' ? 'selected' : ''}>Unanswered Only</option>
            <option value="RETRY" ${f.status === 'RETRY' ? 'selected' : ''}>Mistake Radar (Retry)</option>
          </select>
        </div>
      </div>
      <div style="margin-top:10px;">
        <input class="input" type="text" placeholder="Search topic or keyword (e.g., Digital Twin, Median, Few-Shot, RPA, ETL)..." value="${esc(f.search || '')}" oninput="window.AIS.setStudyFilter('search', this.value)">
      </div>
    </div>

    ${questionsHtml}

    ${
      filteredQs.length > visibleQs.length
        ? `<div style="text-align:center;margin:14px 0;">
            <button class="btn cyan lg" onclick="window.AIS.setStudyFilter('limit', ${(f.limit || 25) + 30})">Load More Practice Questions (${visibleQs.length} of ${filteredQs.length} shown) →</button>
          </div>`
        : ''
    }
  `;
}

/**
 * Render the Integrated 20-Mark Practical Project Studio (0T / 20P — 100% Practical)
 */
export function renderProjectStudioHtml(state) {
  const proj = state.activeProject;
  const isTeacher = state.isTeacher;

  // Teacher Cohort Squads Overview Table
  const teacherOverviewHtml = isTeacher
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">INSTRUCTOR 20-MARK PRACTICAL PROJECT COMMAND</div>
            <h2 style="margin:2px 0 0;">All Cohort Consulting Squads (${state.allProjects.length})</h2>
          </div>
          <button class="btn ghost" onclick="window.AIS.refreshAllProjects()">↻ Refresh Squads</button>
        </div>
        ${
          state.allProjects.length === 0
            ? '<p style="color:var(--muted);margin:0;">No student squads created yet. Trainees can create or join a squad in 1 click below.</p>'
            : `<table class="ops-table">
                <thead><tr><th>Squad Code</th><th>Squad Name &amp; Hub Case</th><th>Members</th><th>Sim Readiness</th><th>Grade (/20)</th><th>Action</th></tr></thead>
                <tbody>
                  ${state.allProjects
                    .map((p) => {
                      const roi = computeProjectRoi(p);
                      const g = p.rubricGrade?.total;
                      return `<tr>
                        <td><strong>${esc(p.squadId)}</strong></td>
                        <td><strong>${esc(p.squadName)}</strong><br><span style="font-size:0.8rem;color:var(--muted);">${esc(roi.scen.title)}</span></td>
                        <td>${(p.memberUids || []).length} trainees</td>
                        <td><span class="badge ${roi.readinessScore >= 75 ? 'badge-ok' : 'badge-warn'}">${roi.readinessScore}% Ready</span></td>
                        <td>${g !== undefined ? `<span class="badge badge-ok">${g} / 20</span>` : '<span class="badge badge-info">Ungraded</span>'}</td>
                        <td><button class="btn cyan" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.openSquadByCode('${esc(p.squadId)}')">Inspect &amp; Grade</button></td>
                      </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>`
        }
      </div>
    `
    : '';

  if (!proj) {
    return `
      <div class="card hero">
        <div class="kicker">20% COURSE ASSESSMENT &bull; 20 MARKS (0 THEORY / 20 PRACTICAL — 100% PRACTICAL)</div>
        <h1 style="margin:6px 0;font-size:1.55rem;">🏗️ Saudi Smart Supply Chain Workflow Redesign Studio</h1>
        <p style="margin:0;color:#CBD5E1;max-width:780px;">
          Work in a real 3–4 trainee consulting squad with zero coding. Pick a slow manual Saudi logistics bottleneck, test your 4-step smart workflow on our 100-case ROI simulator, engineer a guarded AI prompt + Human-in-the-Loop rule, and pitch in Week 12!
        </p>
      </div>
      ${teacherOverviewHtml}
      <div class="grid-2">
        <div class="card accent-cyan">
          <div class="kicker">START A NEW CONSULTING SQUAD</div>
          <h2 style="margin:4px 0 8px;">Create Your Team Workspace</h2>
          <label class="field-label">Squad / Consulting Team Name</label>
          <input id="newSquadName" class="input" type="text" placeholder="e.g., Jeddah Cold-Chain Pioneers">
          <label class="field-label" style="margin-top:10px;">Choose Realistic Saudi Bottleneck Case</label>
          <select id="newSquadScenario" class="select">
            ${CURRICULUM.projectScenarios
              .map((s) => `<option value="${esc(s.id)}">${esc(s.hub)} — ${esc(s.title)}</option>`)
              .join('')}
          </select>
          <button class="btn cyan lg" style="margin-top:14px;width:100%;" onclick="window.AIS.createProjectSquad()">
            🚀 Launch Squad &amp; Get 6-Char Join Code
          </button>
        </div>

        <div class="card accent-ok">
          <div class="kicker">JOIN YOUR TEAMMATES' SQUAD</div>
          <h2 style="margin:4px 0 8px;">Enter 6-Char Squad Join Code</h2>
          <p style="color:var(--muted);font-size:0.9rem;margin-top:0;">
            One squadmate creates the workspace above and reads out the 6-character code so all 3–4 members collaborate live in real time.
          </p>
          <label class="field-label">Squad Join Code</label>
          <input id="joinSquadInput" class="input" type="text" maxlength="12" placeholder="e.g., SLA7K4" style="text-transform:uppercase;font-weight:800;letter-spacing:0.12em;">
          <button class="btn ok lg" style="margin-top:14px;width:100%;" onclick="window.AIS.joinProjectSquad()">
            🤝 Join Live Squad Workspace →
          </button>
        </div>
      </div>
    `;
  }

  const roi = computeProjectRoi(proj);
  const p1 = proj.part1 || { slowTask: '', beforeSteps: ['', '', '', ''], dataColumns: roi.scen.suggestedColumns, privacyRisk: '' };
  const p2 = proj.part2 || {
    steps: [
      { tool: AIS215_TOOLS[0], action: '' },
      { tool: AIS215_TOOLS[6], action: '' },
      { tool: AIS215_TOOLS[11], action: '' },
      { tool: AIS215_TOOLS[14], action: '' }
    ]
  };
  const p3 = proj.part3 || { role: '', context: '', format: '', fewShot: '', hitlRule: '' };
  const p4 = proj.part4 || { qaReadyNote: '' };
  const membersMap = proj.memberProfiles || {};
  const memberList = (proj.memberUids || []).map((uid, idx) => ({
    uid,
    displayName: membersMap[uid]?.displayName || `Member ${idx + 1}`,
    traineeId: membersMap[uid]?.traineeId || '',
    partRole: membersMap[uid]?.partRole || `Part ${Math.min(4, idx + 1)} Lead`
  }));

  const perSpeakerSec = Math.round(300 / Math.max(1, memberList.length));
  const grade = proj.rubricGrade || null;

  return `
    ${teacherOverviewHtml}
    <div class="card hero">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
        <div>
          <div class="kicker">SQUAD JOIN CODE: <span style="background:#fff;color:#0B1120;padding:2px 9px;border-radius:6px;margin-left:4px;">${esc(proj.squadId)}</span> &bull; 20 MARKS (100% PRACTICAL)</div>
          <h1 style="margin:8px 0 4px;font-size:1.5rem;">🏗️ ${esc(proj.squadName)}</h1>
          <div style="color:#CBD5E1;font-size:0.9rem;"><strong>Active Case:</strong> ${esc(roi.scen.hub)} — ${esc(roi.scen.title)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn ok" onclick="window.print()">🖨️ Print 12pt Blueprint</button>
          <button class="btn ghost" onclick="window.AIS.leaveSquadView()">⇄ Switch Squad</button>
        </div>
      </div>

      <div class="grid-4" style="margin-top:16px;">
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">BLUEPRINT READINESS</div>
          <div style="font-size:1.35rem;font-weight:900;color:#38BDF8;">${roi.readinessScore}%</div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">CYCLE TIME (BEFORE → AFTER)</div>
          <div style="font-size:1.35rem;font-weight:900;">${roi.baseMins}m → <span style="color:#34D399;">${roi.newMins}m</span></div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">ERROR RATE DROP</div>
          <div style="font-size:1.35rem;font-weight:900;">${roi.baseErr}% → <span style="color:#34D399;">${roi.newErr}%</span></div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">EST. MONTHLY VALUE PROTECTED</div>
          <div style="font-size:1.35rem;font-weight:900;color:#FDE68A;">${roi.sarProtectedMonth.toLocaleString()} SAR</div>
        </div>
      </div>
    </div>

    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker">EQUAL-WEIGHT SQUAD ROSTER (${memberList.length}/4 TRAINEES)</div>
          <div style="font-size:0.9rem;color:var(--muted);">Share code <strong>${esc(proj.squadId)}</strong> with your teammates so everyone owns a named section:</div>
        </div>
        <div>
          <select class="select" style="width:auto;" onchange="window.AIS.changeProjectScenario(this.value)">
            ${CURRICULUM.projectScenarios
              .map((s) => `<option value="${esc(s.id)}" ${s.id === proj.scenarioId ? 'selected' : ''}>Case: ${esc(s.title)}</option>`)
              .join('')}
          </select>
        </div>
      </div>
      <div class="grid-4" style="margin-top:10px;">
        ${memberList
          .map(
            (m, mi) => `
          <div class="mini-card">
            <span class="badge badge-info">Speaker #${mi + 1} (${perSpeakerSec}s)</span>
            <div style="font-weight:800;margin-top:5px;">👤 ${esc(m.displayName)}</div>
            <div style="font-size:0.8rem;color:var(--muted);">ID: ${esc(m.traineeId || 'SLA')} &bull; ${esc(m.partRole)}</div>
          </div>
        `
          )
          .join('')}
      </div>
      <div style="margin-top:10px;padding:10px 12px;background:#F0F9FF;border-left:4px solid var(--cyan);border-radius:8px;font-size:0.88rem;">
        <strong>Real-World Bottleneck Brief:</strong> ${esc(roi.scen.painSummary)}
      </div>
    </div>

    <!-- PART 1 (5 MARKS • MILESTONE 1 IN L08) -->
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div>
          <div class="kicker">PART 1 OF 4 &bull; 5 MARKS (CLO 1.1 • MILESTONE 1 IN WEEK 4 / L08)</div>
          <h2 style="margin:2px 0 6px;">1. Manual Bottleneck, Clean Data Table &amp; Privacy/Fairness Risk</h2>
        </div>
        ${p1.lastEditedBy ? `<span class="badge badge-ok">Last saved by ${esc(p1.lastEditedBy)}</span>` : ''}
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">Slow Manual Task &amp; Why It Hurts Operations</label>
          <textarea id="p1_slowTask" class="textarea" placeholder="Describe the slow manual Saudi warehouse/port job in 2–3 clear sentences...">${esc(p1.slowTask || '')}</textarea>
          <label class="field-label" style="margin-top:10px;">Clean Structured Data Columns Needed</label>
          <input id="p1_columns" class="input" type="text" value="${esc(p1.dataColumns || roi.scen.suggestedColumns)}">
          <label class="field-label" style="margin-top:10px;">One Data Privacy, Poisoning, or Fairness Risk + Fix</label>
          <input id="p1_risk" class="input" type="text" placeholder="e.g., Encrypt ZATCA IDs & never paste private IBANs in public bots" value="${esc(p1.privacyRisk || '')}">
        </div>
        <div>
          <label class="field-label">4 'Before' Manual Steps (How Staff Do It Slowly Today)</label>
          ${[0, 1, 2, 3]
            .map(
              (idx) => `
            <input id="p1_bstep_${idx}" class="input" style="margin-bottom:8px;" type="text" placeholder="Manual Before Step ${idx + 1}..." value="${esc((p1.beforeSteps || [])[idx] || '')}">
          `
            )
            .join('')}
          <div style="font-size:0.82rem;color:var(--muted);">💡 Tip: Hint risk idea: <em>${esc(roi.scen.suggestedRisk)}</em></div>
        </div>
      </div>
      <button class="btn cyan" style="margin-top:10px;" onclick="window.AIS.saveProjectPart1()">💾 Save Part 1 to Cloud Squad</button>
    </div>

    <!-- PART 2 (6 MARKS • MILESTONE 2 IN L13) -->
    <div class="card accent-ok">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div>
          <div class="kicker" style="color:var(--ok);">PART 2 OF 4 &bull; 6 MARKS (CLO 2.2 • MILESTONE 2 IN WEEK 9 / L13)</div>
          <h2 style="margin:2px 0 6px;">2. Smart 4-Step 'After' Workflow Builder (Zero Coding)</h2>
        </div>
        ${p2.lastEditedBy ? `<span class="badge badge-ok">Last saved by ${esc(p2.lastEditedBy)}</span>` : ''}
      </div>
      <p style="margin-top:0;font-size:0.9rem;color:var(--muted);">
        Eliminate wasted manual steps first, then match the exact AIS215 tool to each of your 4 'After' steps:
      </p>
      <div class="grid-2">
        ${[0, 1, 2, 3]
          .map((idx) => {
            const st = (p2.steps || [])[idx] || { tool: AIS215_TOOLS[idx * 3], action: '' };
            return `
            <div class="mini-card" style="background:#fff;">
              <div style="font-weight:800;color:var(--ok);margin-bottom:6px;">⚡ Smart Step ${idx + 1}</div>
              <label class="field-label">Matched AIS215 Tool</label>
              <select id="p2_tool_${idx}" class="select" style="margin-bottom:8px;">
                ${AIS215_TOOLS.map((t) => `<option value="${esc(t)}" ${st.tool === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
              </select>
              <label class="field-label">What Happens Automatically (Plain English)</label>
              <input id="p2_act_${idx}" class="input" type="text" placeholder="e.g., Sensor reads >4°C and roaming eSIM pushes live alert..." value="${esc(st.action || '')}">
            </div>
          `;
          })
          .join('')}
      </div>
      <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <button class="btn ok" onclick="window.AIS.saveProjectPart2()">💾 Save Part 2 &amp; Run 100-Case ROI Sim</button>
        <span style="font-size:0.88rem;font-weight:700;color:var(--navy-2);">
          Simulated Impact: <strong>${roi.hrsSavedMonth} staff hrs/month freed</strong> &bull; <strong>${roi.sarProtectedMonth.toLocaleString()} SAR/month risk protected</strong>
        </span>
      </div>
    </div>

    <!-- PART 3 (5 MARKS • MILESTONE 2/3 IN L13 & L15) -->
    <div class="card accent-warn">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div>
          <div class="kicker" style="color:var(--warn);">PART 3 OF 4 &bull; 5 MARKS (CLO 2.1 • MILESTONES 2 &amp; 3 IN L13–L15)</div>
          <h2 style="margin:2px 0 6px;">3. Structured AI Prompt Copilot &amp; Human-in-the-Loop Safety Gate</h2>
        </div>
        ${p3.lastEditedBy ? `<span class="badge badge-ok">Last saved by ${esc(p3.lastEditedBy)}</span>` : ''}
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">AI Role Persona (Who the AI acts as)</label>
          <input id="p3_role" class="input" type="text" placeholder="e.g., Act as a Senior Riyadh Dry Port Customs & Delay Analyst" value="${esc(p3.role || '')}">
          <label class="field-label" style="margin-top:8px;">Specific Safe Supply Chain Context (Zero private IDs!)</label>
          <textarea id="p3_context" class="textarea" style="min-height:68px;" placeholder="e.g., Reefer #JED-204 hit 6.2°C near Taif; driver switched backup cooling; ETA 19:30...">${esc(p3.context || '')}</textarea>
          <label class="field-label" style="margin-top:8px;">Output Format Rule (+ Optional Few-Shot Example)</label>
          <input id="p3_format" class="input" type="text" placeholder="e.g., Output a 3-bullet action alert under 50 words with [URGENCY] tag" value="${esc(p3.format || '')}">
        </div>
        <div>
          <label class="field-label">🛡️ Mandatory Human-in-the-Loop (HITL) Manager Check Rule</label>
          <textarea id="p3_hitl" class="textarea" style="min-height:92px;" placeholder="e.g., IF invoice amount > 25,000 SAR OR cold-chain > 6°C for 20 mins → Pause bot and require Duty Supervisor approval before action.">${esc(p3.hitlRule || '')}</textarea>
          <div class="mini-card" style="margin-top:10px;background:#FFFBEB;border-color:#FDE68A;">
            <div style="font-size:0.8rem;font-weight:800;color:#92400E;">LIVE PROMPT &amp; SAFETY PREVIEW</div>
            <div style="font-size:0.85rem;margin-top:4px;">
              ${roi.hasPrompt ? '✅ Role + Context + Format complete!' : '⚠️ Fill Role, Context, and Format to earn full prompt marks.'}<br>
              ${roi.hasHitl ? '✅ Clear Human-in-the-Loop threshold active!' : '⚠️ Add a specific IF threshold → Human Manager Check.'}
            </div>
          </div>
        </div>
      </div>
      <button class="btn warn" style="margin-top:10px;" onclick="window.AIS.saveProjectPart3()">💾 Save Part 3 Prompt &amp; Safety Gate</button>
    </div>

    <!-- PART 4 (4 MARKS • WEEK 12 SHOWCASE IN R03) -->
    <div class="card accent-purple">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker" style="color:var(--purple);">PART 4 OF 4 &bull; 4 MARKS (CLO 3.1 • WEEK 12 LIVE SHOWCASE IN R03)</div>
          <h2 style="margin:2px 0 4px;">4. Equal-Voice 5-Minute Live Showcase &amp; Q&amp;A Readiness</h2>
        </div>
        <button class="btn purple" onclick="window.AIS.startShowcaseTimer(${memberList.length})">
          🎙️ Start 05:00 Equal-Voice Pitch Timer (${perSpeakerSec}s / speaker)
        </button>
      </div>
      <div id="showcaseTimerBanner" style="display:none;margin:10px 0;padding:14px;border-radius:12px;background:#0F172A;color:#fff;font-weight:800;text-align:center;font-size:1.15rem;"></div>
      <label class="field-label">Squad Speaker Plan &amp; Tough Q&amp;A Defense Notes</label>
      <textarea id="p4_notes" class="textarea" placeholder="List who presents Part 1, Part 2, Part 3, and ROI wrap-up (~75s each) + how your workflow handles an internet/API outage...">${esc(p4.qaReadyNote || '')}</textarea>
      <button class="btn purple" style="margin-top:8px;" onclick="window.AIS.saveProjectPart4()">💾 Save Part 4 Showcase Plan</button>
    </div>

    ${
      grade
        ? `<div class="card accent-ok">
            <div class="kicker" style="color:var(--ok);">OFFICIAL INSTRUCTOR RUBRIC GRADE</div>
            <h2 style="margin:4px 0;">🏆 Score: ${grade.total} / 20 Practical Marks</h2>
            <p style="margin:4px 0;font-size:0.92rem;">
              Part 1 (Problem/Data/Risk): <strong>${grade.p1}/5</strong> &bull;
              Part 2 (Smart After Flow): <strong>${grade.p2}/6</strong> &bull;
              Part 3 (Prompt &amp; HITL): <strong>${grade.p3}/5</strong> &bull;
              Part 4 (Equal-Voice Talk): <strong>${grade.p4}/4</strong>
            </p>
            ${grade.feedback ? `<p style="margin:6px 0 0;"><strong>Instructor Feedback:</strong> ${esc(grade.feedback)}</p>` : ''}
          </div>`
        : ''
    }

    ${
      isTeacher
        ? `<div class="card accent-purple no-print">
            <div class="kicker" style="color:var(--purple);">TEACHER ONLY • WHOLE-NUMBER MANARAH PRACTICAL RUBRIC (0T / 20P)</div>
            <h3 style="margin:4px 0 10px;">Grade ${esc(proj.squadName)} (/20 Marks)</h3>
            <div class="grid-4">
              <div><label class="field-label">1. Problem, Data &amp; Risk (0–5)</label><input id="gr_p1" class="input" type="number" min="0" max="5" value="${grade?.p1 ?? 5}"></div>
              <div><label class="field-label">2. Smart 'After' Flow (0–6)</label><input id="gr_p2" class="input" type="number" min="0" max="6" value="${grade?.p2 ?? 6}"></div>
              <div><label class="field-label">3. Prompt &amp; HITL Check (0–5)</label><input id="gr_p3" class="input" type="number" min="0" max="5" value="${grade?.p3 ?? 5}"></div>
              <div><label class="field-label">4. Equal Talk &amp; Q&amp;A (0–4)</label><input id="gr_p4" class="input" type="number" min="0" max="4" value="${grade?.p4 ?? 4}"></div>
            </div>
            <label class="field-label" style="margin-top:8px;">Instructor Coaching Feedback</label>
            <input id="gr_fb" class="input" type="text" placeholder="Clear workflow tool matching and strong >25k SAR human safety gate!" value="${esc(grade?.feedback || '')}">
            <button class="btn ok" style="margin-top:10px;" onclick="window.AIS.submitTeacherProjectGrade()">✅ Publish Official 20-Mark Grade</button>
          </div>`
        : ''
    }
  `;
}
