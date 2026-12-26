import {
  getCurriculum,
  getStudyUnits,
  getOfflineUnitAr,
  getPractice150Q,
  getProjectTools,
  getStudyGuidePdf,
  getPracticeStatKey
} from './course-loader.js?v=59';
import { renderArcadeHtml } from './views-shift.js?v=59';

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncateAtWord(str, maxLen) {
  const s = String(str || '').trim();
  if (s.length <= maxLen) return s;
  const cut = s.lastIndexOf(' ', maxLen - 1);
  if (cut > maxLen * 0.45) return `${s.slice(0, cut).replace(/[,;&–—\-]+$/, '').trim()}…`;
  return `${s.slice(0, maxLen - 1).trim()}…`;
}

export function getActiveCourseTools() {
  return getProjectTools();
}

/**
 * Compute realistic simulated ROI & Risk metrics from a squad's 4-Part Project Blueprint
 */
export function computeProjectRoi(projectDoc) {
  const cur = getCurriculum();
  const scen =
    (cur?.projectScenarios || []).find((s) => s.id === projectDoc?.scenarioId) ||
    (cur?.projectScenarios || [])[0] || {
      id: 'ZONE_A',
      title: 'Site Case',
      hub: 'Saudi Logistics Hub',
      painSummary: '',
      suggestedColumns: 'Item | Score | Control | Owner',
      suggestedRisk: ''
    };
  const base = scen.baseline || { minsPerCase: 32, errorPct: 18.0, weeklyCases: 85, monthlySarRisk: 70000 };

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
function matchesStudyUnit(qUnit, filterUnit) {
  const qu = String(qUnit || '').trim();
  const fu = String(filterUnit || '').trim();
  if (!fu || fu === 'ALL') return true;
  if (qu === fu) return true;
  const escRe = fu.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escRe}(?:[A-Z]|$)`, 'i').test(qu);
}

function renderStudySubTabBar(activeTab, state = null) {
  const locked = !!(state && !state.isTeacher && state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false);
  const tabs = [
    ['EXAM', '📚 Study &amp; 150Q'],
    ['UNLIMITED', '🎲 Unlimited Practice'],
    ['MOCK', '📝 Online Mock Exam'],
    ['GAMES', '🎮 Games'],
    ['RECORD', '📓 My Record']
  ];
  return tabs
    .map(([id, label]) => {
      const isOff = locked && id !== activeTab;
      return `<button type="button" class="btn ${activeTab === id ? 'cyan' : 'ghost'}" style="padding:6px 11px;font-size:0.82rem;${isOff ? 'opacity:0.45;cursor:not-allowed;' : ''}" ${isOff ? 'disabled title="Follows your teacher during live class"' : ''} onclick="window.AIS.setStudySubTab('${id}')">${isOff ? '🔒 ' : ''}${label}</button>`;
    })
    .join('');
}

function renderUnlimitedPracticeHtml(state, courseCode) {
  const cur = getCurriculum();
  const sessions = cur?.sessions || [];
  const set = Array.isArray(state.unlimitedSet) ? state.unlimitedSet : [];
  const picks = state.unlimitedPicks || {};
  const scopeRaw = String(state.unlimitedScope || 'COURSE').toUpperCase();
  const scope = ['LESSON', 'MIDTERM', 'FINAL', 'COURSE'].includes(scopeRaw) ? scopeRaw : 'COURSE';
  const activeSes = sessions[state.sessionIdx] || sessions[0] || null;
  const selectedLessonCode = state.unlimitedLessonCode || activeSes?.code || '';
  const selectedSes = sessions.find((s) => s.code === selectedLessonCode) || activeSes;
  const lessonPillars = Array.isArray(selectedSes?.stage1?.pillars) ? selectedSes.stage1.pillars : [];
  const selectedPointIdx =
    scope === 'LESSON' &&
    typeof state.unlimitedPointIdx === 'number' &&
    state.unlimitedPointIdx >= 0 &&
    state.unlimitedPointIdx < lessonPillars.length
      ? state.unlimitedPointIdx
      : null;
  const selectedPillar = selectedPointIdx !== null ? lessonPillars[selectedPointIdx] : null;

  let answered = 0;
  let right = 0;
  set.forEach((q, qi) => {
    if (picks[qi] !== undefined) {
      answered += 1;
      if (picks[qi] === q.answer) right += 1;
    }
  });

  const scopeButtons = [
    { id: 'LESSON', label: `📌 This Lesson${selectedSes?.code ? ` (${selectedSes.code})` : ''}` },
    { id: 'MIDTERM', label: '📘 Midterm' },
    { id: 'FINAL', label: '📙 Final' },
    { id: 'COURSE', label: '🌐 Whole Course' }
  ];

  const scopeBannerText =
    scope === 'LESSON' && selectedSes
      ? selectedPillar
        ? `📌 Focusing on: <strong>${esc(selectedSes.code)} — Point ${selectedPointIdx + 1}: ${esc(selectedPillar.title)}</strong>`
        : `📌 Focusing on: <strong>${esc(selectedSes.code)} — ${esc(selectedSes.title)}</strong> (${esc(selectedSes.unitRef || 'This Lesson')})`
      : scope === 'MIDTERM'
        ? '📘 Focusing on: <strong>Midterm Exam Units Only</strong>'
        : scope === 'FINAL'
          ? '📙 Focusing on: <strong>Final Exam Units Only</strong> (Non-Cumulative)'
          : '🌐 Focusing on: <strong>Whole Course</strong> (All Units)';

  const scopeLocked = !state.isTeacher && !!state.roomDoc?.isOpen && state.roomDoc?.strictLock !== false;
  const lessonDropdownHtml =
    scope === 'LESSON' && sessions.length
      ? `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
          <select aria-label="Choose lesson" ${scopeLocked ? 'disabled title="Set by your teacher during live class"' : ''} onchange="window.AIS.setUnlimitedLesson(this.value)" style="padding:6px 10px;border-radius:8px;border:1.5px solid #CBD5E1;font-size:0.82rem;font-weight:700;color:#0F172A;background:#fff;max-width:100%;${scopeLocked ? 'opacity:0.65;cursor:not-allowed;' : ''}">
            ${sessions
              .map((s) => {
                const title = String(s.title || '');
                const shortTitle = truncateAtWord(title, 38);
                const sel = selectedSes && s.code === selectedSes.code ? 'selected' : '';
                return `<option value="${esc(s.code)}" ${sel}>${esc(s.code)} — ${esc(shortTitle)}</option>`;
              })
              .join('')}
          </select>
          ${
            lessonPillars.length
              ? `<select aria-label="Choose focus point" ${scopeLocked ? 'disabled title="Set by your teacher during live class"' : ''} onchange="window.AIS.setUnlimitedPoint(this.value)" style="padding:6px 10px;border-radius:8px;border:1.5px solid #0EA5E9;font-size:0.82rem;font-weight:700;color:#0C4A6E;background:#fff;max-width:100%;${scopeLocked ? 'opacity:0.65;cursor:not-allowed;' : ''}">
                  <option value="" ${selectedPointIdx === null ? 'selected' : ''}>🎯 All ${lessonPillars.length} Points in Lesson</option>
                  ${lessonPillars
                    .map((p, idx) => {
                      const pt = String(p.title || '');
                      const shortPt = truncateAtWord(pt, 36);
                      return `<option value="${idx}" ${selectedPointIdx === idx ? 'selected' : ''}>Point ${idx + 1}: ${esc(shortPt)}</option>`;
                    })
                    .join('')}
                </select>`
              : ''
          }
        </div>`
      : '';

  const pillarReminderHtml = selectedPillar
    ? `<div style="margin-top:10px;padding:10px 12px;border-radius:8px;background:#FFFBEB;border-left:4px solid #F59E0B;color:#78350F;font-size:0.88rem;">
        <strong>💡 Rule Reminder — Point ${selectedPointIdx + 1}: ${esc(selectedPillar.title)}</strong>
        <div style="margin-top:3px;color:#0F172A;">${esc(selectedPillar.body)}</div>
      </div>`
    : '';

  return `
    <div class="card hero" style="padding:18px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <h1 style="margin:0;font-size:1.35rem;">🎲 Unlimited Practice (${esc(courseCode)})</h1>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">${renderStudySubTabBar('UNLIMITED', state)}</div>
      </div>
      <div style="font-size:0.86rem;color:#BAE6FD;margin-top:6px;">
        Pick a scope — even 1 single point — or Midterm, Final, or whole course. Fresh options every click, zero exam spoilers!
      </div>
    </div>

    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${scopeButtons
            .map((b) => {
              const isOff = scopeLocked && scope !== b.id;
              return `<button type="button" class="btn ${scope === b.id ? 'cyan' : 'ghost'}" style="padding:6px 12px;font-size:0.82rem;${isOff ? 'opacity:0.45;cursor:not-allowed;' : ''}" ${isOff ? 'disabled title="Follows your teacher during live class"' : ''} onclick="window.AIS.generateUnlimitedPractice('${b.id}')">${isOff ? '🔒 ' : ''}${esc(b.label)}</button>`;
            })
            .join('')}
        </div>
        <button type="button" class="btn ok" onclick="window.AIS.generateUnlimitedPractice('${esc(scope)}')">🎲 Generate 5 Fresh Questions</button>
      </div>
      <div style="margin-top:10px;padding:8px 12px;border-radius:8px;background:#F0F9FF;border:1px solid #BAE6FD;color:#0C4A6E;font-size:0.86rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <span>${scopeBannerText} ${scopeLocked ? '<span class="badge badge-info" style="background:#0284C7;color:#fff;border:none;margin-left:6px;font-size:0.74rem;">👨‍🏫 Teacher Focus</span>' : ''}</span>
        ${lessonDropdownHtml}
      </div>
      ${pillarReminderHtml}
      ${
        set.length
          ? `<div style="margin-top:10px;font-weight:800;color:var(--navy);">Score: ${right} / ${answered} answered (${set.length} in this set)</div>`
          : ''
      }
    </div>

    ${
      set.length
        ? set
            .map((q, qi) => {
              const p = picks[qi];
              return `
          <div class="card" style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="badge badge-info">${esc(q.kindLabel ? `${q.kindLabel} • ` : '')}${esc(q.unit || q.exam)} &bull; ${esc(q.variantTag || 'Practice')}</span>
              <span style="font-size:0.8rem;color:var(--muted);">Q${qi + 1} of ${set.length}</span>
            </div>
            <div style="font-weight:800;font-size:0.98rem;margin-bottom:10px;">${esc(q.stem)}</div>
            ${(q.options || [])
              .map((opt, oi) => {
                let cls = 'opt-btn';
                if (p !== undefined) {
                  if (oi === q.answer) cls += ' correct';
                  else if (oi === p) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" ${p !== undefined ? 'disabled' : ''} onclick="window.AIS.pickUnlimitedAnswer(${qi}, ${oi})"><strong>${String.fromCharCode(65 + oi)})</strong> ${esc(opt)}</button>`;
              })
              .join('')}
            ${
              p !== undefined
                ? `<div style="margin-top:8px;padding:8px 10px;border-radius:8px;background:${p === q.answer ? '#ECFDF5' : '#FEF2F2'};color:${p === q.answer ? '#065F46' : '#991B1B'};font-size:0.86rem;font-weight:700;">
                    ${p === q.answer ? '✅ Right!' : `❌ Right answer: ${String.fromCharCode(65 + q.answer)}`} ${q.coaching ? `— ${esc(q.coaching)}` : ''}
                  </div>`
                : ''
            }
          </div>
        `;
            })
            .join('')
        : `<div class="card" style="text-align:center;padding:24px;">
            <p style="margin:0 0 12px;color:var(--muted);">Tap below to create a fresh 5-question practice round!</p>
            <button type="button" class="btn ok lg" onclick="window.AIS.generateUnlimitedPractice('${esc(scope)}')">🎲 Start 5 Random Questions</button>
          </div>`
    }
  `;
}

function renderOnlineMockExamHtml(state, courseCode) {
  const mock = state.mockExam;
  const headerHtml = `
    <div class="card hero" style="padding:18px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <h1 style="margin:0;font-size:1.35rem;">📝 Online Mock Exam (${esc(courseCode)})</h1>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">${renderStudySubTabBar('MOCK', state)}</div>
      </div>
      <div style="font-size:0.86rem;color:#BAE6FD;margin-top:6px;">
        Same structure as your real exam (40 marks: 20 MCQs + 7 written) — always fresh words &amp; shuffled choices with zero real exam spoilers.
      </div>
    </div>
  `;

  if (!mock) {
    return `
      ${headerHtml}
      <div class="grid-2">
        <div class="card accent-cyan">
          <span class="badge badge-info">40 Marks &bull; 45 Min</span>
          <h2 style="margin:6px 0 4px;">Midterm Mock Test</h2>
          <p style="margin:0 0 12px;font-size:0.9rem;color:var(--muted);">20 MCQs (1m) + 5 Short Written (2m) + 2 Applied (5m). Unit-balanced &amp; reshuffled every try.</p>
          <button type="button" class="btn cyan lg" style="width:100%;" onclick="window.AIS.startOnlineMockExam('Midterm')">▶ Start Midterm Mock</button>
        </div>
        <div class="card accent-ok">
          <span class="badge badge-ok">40 Marks &bull; 45 Min</span>
          <h2 style="margin:6px 0 4px;">Final Mock Test</h2>
          <p style="margin:0 0 12px;font-size:0.9rem;color:var(--muted);">Covers all Post-Midterm units with fresh wording, shuffled options &amp; model self-check answers.</p>
          <button type="button" class="btn ok lg" style="width:100%;" onclick="window.AIS.startOnlineMockExam('Final')">▶ Start Final Mock</button>
        </div>
      </div>
    `;
  }

  const mins = Math.floor(Math.max(0, mock.secondsLeft || 0) / 60);
  const secs = Math.floor(Math.max(0, mock.secondsLeft || 0) % 60);
  const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // Build unit breakdown after submit
  let resultBanner = '';
  if (mock.submitted) {
    const unitStats = new Map();
    mock.mcqs.forEach((q, qi) => {
      const u = q.unit || 'General';
      if (!unitStats.has(u)) unitStats.set(u, { right: 0, total: 0 });
      const st = unitStats.get(u);
      st.total += 1;
      if (mock.mcqPicks[qi] === q.answer) st.right += 1;
    });
    const badges = Array.from(unitStats.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([u, st]) => `<span class="badge ${st.right / st.total >= 0.7 ? 'badge-ok' : 'badge-warn'}" style="margin:2px;">${esc(u)}: ${st.right}/${st.total}</span>`)
      .join('');
    resultBanner = `
      <div class="card accent-ok">
        <div class="kicker" style="color:var(--ok);">MOCK EXAM SUBMITTED &amp; SAVED TO MY RECORD</div>
        <h2 style="margin:4px 0;">MCQ Score: ${mock.mcqScore} / ${mock.mcqs.length}</h2>
        <div style="margin:6px 0 10px;font-size:0.88rem;">Review your 7 written answers below against each model answer!</div>
        <div style="margin-bottom:10px;">${badges}</div>
        <button type="button" class="btn cyan" onclick="window.AIS.resetOnlineMockExam()">🔄 Take Another Fresh Mock</button>
      </div>
    `;
  }

  return `
    ${headerHtml}
    ${resultBanner}
    <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;position:sticky;top:6px;z-index:20;">
      <strong>${esc(mock.exam)} Mock &bull; ${Object.keys(mock.mcqPicks || {}).length}/${mock.mcqs.length} MCQs answered</strong>
      <div style="display:flex;gap:8px;align-items:center;">
        <span id="mockTimerSpan" class="badge ${mock.secondsLeft < 300 ? 'badge-err' : 'badge-info'}" style="font-size:0.9rem;">⏱️ ${timeStr}</span>
        ${mock.submitted ? '' : `<button type="button" class="btn ok" onclick="window.AIS.submitOnlineMockExam()">✅ Submit &amp; Grade Mock</button>`}
      </div>
    </div>

    <div class="card accent-cyan">
      <h2 style="margin:0 0 10px;font-size:1.08rem;">Part 1: Multiple Choice (${mock.mcqs.length} Marks)</h2>
      ${mock.mcqs
        .map((q, qi) => {
          const p = mock.mcqPicks[qi];
          return `
          <div class="mini-card" style="background:#fff;margin-bottom:10px;">
            <div style="font-size:0.78rem;color:var(--muted);margin-bottom:3px;">Q${qi + 1} &bull; ${esc(q.unit || '')}</div>
            <div style="font-weight:700;margin-bottom:8px;">${esc(q.stem)}</div>
            ${(q.options || [])
              .map((opt, oi) => {
                let cls = 'opt-btn';
                if (mock.submitted) {
                  if (oi === q.answer) cls += ' correct';
                  else if (oi === p) cls += ' wrong';
                } else if (oi === p) cls += ' selected';
                return `<button type="button" class="${cls}" ${mock.submitted ? 'disabled' : ''} onclick="window.AIS.pickMockMcq(${qi}, ${oi})"><strong>${String.fromCharCode(65 + oi)})</strong> ${esc(opt)}</button>`;
              })
              .join('')}
          </div>
        `;
        })
        .join('')}
    </div>

    <div class="card accent-purple">
      <h2 style="margin:0 0 10px;font-size:1.08rem;">Part 2: Written Practice (Self-Check Rubric — 20 Marks)</h2>
      ${mock.written
        .map((q, wi) => `
        <div class="mini-card" style="background:#fff;margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;gap:6px;margin-bottom:4px;">
            <span class="badge badge-purple">Q${mock.mcqs.length + wi + 1} &bull; ${esc(q.unit || '')}</span>
            <span class="badge badge-info">${q.marks} Marks</span>
          </div>
          <div style="font-weight:700;margin-bottom:6px;">${esc(q.stem)}</div>
          <textarea class="textarea" style="min-height:60px;" ${mock.submitted ? 'disabled' : ''} placeholder="Write your answer in clear English..." oninput="window.AIS.setMockWrittenDraft(${wi}, this.value)">${esc(mock.writtenDrafts[wi] || '')}</textarea>
          ${
            mock.submitted
              ? `<div style="margin-top:8px;padding:8px 10px;background:#ECFDF5;border-left:4px solid #10B981;border-radius:6px;font-size:0.86rem;">
                  <strong>Model Answer:</strong> ${esc(q.modelAnswer || q.coaching || 'Check your Study Guide unit key.')}
                </div>`
              : ''
          }
        </div>
      `)
        .join('')}
      ${mock.submitted ? '' : `<button type="button" class="btn ok lg" style="width:100%;" onclick="window.AIS.submitOnlineMockExam()">✅ Submit &amp; Check My Score</button>`}
    </div>
  `;
}

export function renderStudyHubHtml(state) {
  const cur = getCurriculum();
  const STUDY_UNITS = getStudyUnits();
  const OFFLINE_UNIT_AR = getOfflineUnitAr();
  const PRACTICE_150Q = getPractice150Q();
  const courseCode = cur?.courseCode || 'AIS215';
  const studyPdf = getStudyGuidePdf();
  const glossCount = Object.keys(cur?.glossary || {}).length;
  const subTab = state.studySubTab || 'EXAM';
  const f = state.studyFilter;
  const stats = state.userProfile?.practiceStats || {};
  const statOf = (qId) => stats[getPracticeStatKey(qId, courseCode)];

  if (subTab === 'UNLIMITED') return renderUnlimitedPracticeHtml(state, courseCode);
  if (subTab === 'MOCK') return renderOnlineMockExamHtml(state, courseCode);
  if (subTab === 'GAMES') {
    return `
      <div class="card hero" style="padding:14px 18px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <h1 style="margin:0;font-size:1.3rem;">🎮 Games (${esc(courseCode)})</h1>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${renderStudySubTabBar('GAMES', state)}
          </div>
        </div>
      </div>
      ${renderArcadeHtml(state)}
    `;
  }

  // Private Work & Attempts Record Tab (NEVER cleared by teacher live class resets!)
  if (subTab === 'RECORD') {
    const history = (Array.isArray(state.studyHistory) ? state.studyHistory : [])
      .filter((h) => !h.courseCode || String(h.courseCode).toUpperCase() === courseCode.toUpperCase())
      .slice()
      .reverse();
    const doneList = Array.isArray(state.userProfile?.completedSessions) ? state.userProfile.completedSessions : [];
    const masteredCnt = PRACTICE_150Q.filter((q) => {
      const r = statOf(q.id);
      return r === true || r?.ok === true;
    }).length;
    return `
      <div class="card hero" style="padding:18px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <h1 style="margin:0;font-size:1.45rem;">📓 My Work &amp; Attempts (${esc(courseCode)})</h1>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${renderStudySubTabBar('RECORD', state)}
          </div>
        </div>
        <div class="grid-4" style="margin-top:14px;">
          <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
            <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">COMPLETED LESSONS</div>
            <div style="font-size:1.35rem;font-weight:900;">${doneList.length} / ${cur?.sessions?.length || 22}</div>
          </div>
          <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
            <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">150Q MASTERED</div>
            <div style="font-size:1.35rem;font-weight:900;">${masteredCnt} / ${PRACTICE_150Q.length}</div>
          </div>
          <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
            <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">SAVED ATTEMPTS</div>
            <div style="font-size:1.35rem;font-weight:900;">${history.length}</div>
          </div>
          <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
            <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">TOTAL XP</div>
            <div style="font-size:1.35rem;font-weight:900;">${state.userProfile?.xp || 0}</div>
          </div>
        </div>
      </div>

      <div class="card accent-ok">
        <p style="margin:0 0 12px;font-size:0.88rem;color:#065F46;font-weight:700;">
          🔒 Private study record — teacher live class resets never erase your saved attempts here.
        </p>
        ${
          history.length
            ? `<div style="overflow-x:auto;">
                <table class="ops-table">
                  <thead>
                    <tr><th>Lesson</th><th>Activity</th><th>Result</th><th>Rule / Note</th><th>When</th></tr>
                  </thead>
                  <tbody>
                    ${history
                      .map((h) => {
                        const when = h.at ? new Date(h.at).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';
                        return `
                        <tr>
                          <td><strong>${esc(h.sessionCode || '')}</strong></td>
                          <td>${esc(h.type || 'Activity')}</td>
                          <td><span class="badge badge-ok">${esc(h.score || 'Saved')}</span></td>
                          <td style="font-size:0.84rem;color:var(--muted);">${esc([h.rule, h.note].filter(Boolean).join(' — ') || '—')}</td>
                          <td style="font-size:0.8rem;color:var(--muted);white-space:nowrap;">${esc(when)}</td>
                        </tr>
                      `;
                      })
                      .join('')}
                  </tbody>
                </table>
              </div>`
            : `<div style="color:var(--muted);font-size:0.9rem;">Complete a simulation test or Exit Check to save your first attempt here.</div>`
        }
      </div>
    `;
  }

  let totalAnswered = 0;
  let totalRight = 0;
  let midtermRight = 0;
  let finalRight = 0;
  let midtermTotal = 0;
  let finalTotal = 0;

  PRACTICE_150Q.forEach((q) => {
    if (q.exam === 'Midterm') midtermTotal++;
    else finalTotal++;
    const rec = statOf(q.id);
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
    if (f.unit !== 'ALL' && !matchesStudyUnit(q.unit, f.unit)) return false;
    if (f.qType === 'MCQ' && q.type !== 'MCQ') return false;
    if (f.qType === 'WRITTEN' && q.type === 'MCQ') return false;
    const rec = statOf(q.id);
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
      const rec = statOf(q.id);
      const draftVal = state.writtenPracticeDrafts[getPracticeStatKey(q.id, courseCode)] || state.writtenPracticeDrafts[q.id] || (typeof rec?.text === 'string' ? rec.text : '');
      const letters = ['A', 'B', 'C', 'D'];

      if (q.type === 'MCQ') {
        const picked = typeof rec === 'object' ? rec.choice : undefined;
        const isDone = picked !== undefined;
        return `
          <div class="card ${isDone ? (picked === q.answer ? 'accent-ok' : 'accent-err') : 'accent-cyan'}">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
              <span class="kicker">${esc(q.id)} &bull; ${esc(q.exam)} &bull; ${esc(q.unit)}${q.page ? ` (${esc(q.page)})` : ''} &bull; ${q.marks} Mark</span>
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
                let mark = '';
                if (isDone) {
                  if (oi === q.answer) {
                    cls += ' correct';
                    mark = '✅ ';
                  } else if (oi === picked) {
                    cls += ' wrong';
                    mark = '❌ ';
                  }
                }
                return `<button class="${cls}" onclick="window.AIS.answerStudyMcq('${esc(q.id)}', ${oi})">${mark}<strong>${letters[oi]})</strong> ${esc(opt)}</button>`;
              })
              .join('')}
            ${
              isDone
                ? `<div style="margin-top:8px;padding:10px 12px;border-radius:9px;background:${picked === q.answer ? '#ECFDF5' : '#FEF2F2'};border:1px solid ${picked === q.answer ? '#A7F3D0' : '#FECACA'};color:${picked === q.answer ? '#065F46' : '#991B1B'};font-size:0.89rem;">
                    <strong>${picked === q.answer ? '✅ Correct!' : `❌ Correct answer: ${letters[q.answer]}) ${esc(q.options[q.answer] || '')}`}</strong>${q.coaching ? `<div style="margin-top:4px;color:#0F172A;"><strong>Why:</strong> ${esc(q.coaching)}</div>` : ''}
                    <button class="btn ghost" style="padding:3px 8px;font-size:0.76rem;margin-top:6px;" onclick="window.AIS.resetStudyItem('${esc(q.id)}')">↺ Retry</button>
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
    <div class="card hero" style="padding:18px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <h1 style="margin:0;font-size:1.45rem;">📚 ${esc(courseCode)} Study Hub</h1>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${renderStudySubTabBar('EXAM', state)}
          ${
            studyPdf
              ? `<a class="btn ok" href="${esc(studyPdf)}" target="_blank" rel="noopener" style="text-decoration:none;padding:6px 11px;font-size:0.82rem;">
            📄 PDF
          </a>`
              : ''
          }
          <button class="btn ghost" style="padding:6px 11px;font-size:0.82rem;" onclick="window.AIS.openGlossaryModal()">🌐 ${glossCount} Words</button>
        </div>
      </div>

      <div class="grid-4" style="margin-top:16px;">
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">OVERALL MASTERY</div>
          <div style="font-size:1.35rem;font-weight:900;">${totalRight} / ${PRACTICE_150Q.length} <span style="font-size:0.85rem;color:#34D399;">(${Math.round((totalRight / Math.max(1, PRACTICE_150Q.length)) * 100)}%)</span></div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">MIDTERM PREP</div>
          <div style="font-size:1.35rem;font-weight:900;">${midtermRight} / ${midtermTotal}</div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.75rem;color:#94A3B8;font-weight:700;">FINAL PREP</div>
          <div style="font-size:1.35rem;font-weight:900;">${finalRight} / ${finalTotal}</div>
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
          <div class="kicker">UNIT-BY-UNIT STUDY BLUEPRINTS (${STUDY_UNITS.length} UNITS)</div>
          <h2 style="margin:2px 0 0;">Core Rules &amp; Locked Exam Vocabulary</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn ${f.showUnits ? 'cyan' : 'ghost'}" onclick="window.AIS.setStudyFilter('showUnits', ${!f.showUnits})">${f.showUnits ? '▾ Hide Unit Cards' : `▸ Show ${STUDY_UNITS.length} Unit Cards`}</button>
          <button class="btn ${f.showArabic ? 'ok' : 'ghost'}" onclick="window.AIS.setStudyFilter('showArabic', ${!f.showArabic})">🌐 شرح بالعربية ${f.showArabic ? 'ON' : 'OFF'}</button>
        </div>
      </div>
      ${f.showUnits ? `<div class="grid-3">${unitCardsHtml}</div>` : ''}
    </div>

    <div class="card">
      <div class="kicker">FILTER ${PRACTICE_150Q.length} PRACTICE QUESTIONS (${filteredQs.length} MATCHING)</div>
      <div class="grid-4" style="margin-top:8px;">
        <div>
          <label class="field-label">Exam Scope</label>
          <select class="select" onchange="window.AIS.setStudyFilter('exam', this.value)">
            <option value="ALL" ${f.exam === 'ALL' ? 'selected' : ''}>All ${PRACTICE_150Q.length} (Midterm + Final)</option>
            <option value="Midterm" ${f.exam === 'Midterm' ? 'selected' : ''}>Midterm Only</option>
            <option value="Final" ${f.exam === 'Final' ? 'selected' : ''}>Final Only</option>
          </select>
        </div>
        <div>
          <label class="field-label">Unit</label>
          <select class="select" onchange="window.AIS.setStudyFilter('unit', this.value)">
            <option value="ALL">All Units</option>
            ${STUDY_UNITS.map((u) => `<option value="${esc(u.unit)}" ${f.unit === u.unit ? 'selected' : ''}>${esc(u.unit)}: ${esc(truncateAtWord(u.title, 44))}</option>`).join('')}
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
        <input class="input" type="text" placeholder="${String(courseCode || '').toUpperCase() === 'AIS215' ? 'Search topic or keyword (e.g., Digital Twin, Median, Few-Shot, RPA, ETL)...' : 'Search topic, unit, or keyword...'}" value="${esc(f.search || '')}" oninput="window.AIS.setStudyFilter('search', this.value)">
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
function renderProjectGuideCardHtml(state, courseCode) {
  const showAr = !!state.localUi?.showProjectArabic;
  const codeUp = String(courseCode || '').toUpperCase();
  if (codeUp === 'FTO211') {
    return `
      <div class="card accent-cyan">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker">HOW YOUR 20-MARK PROJECT WORKS &bull; FTO211</div>
            <h2 style="margin:2px 0 0;font-size:1.15rem;">Saudi Freight Corridor &amp; Dispatch Optimization Plan</h2>
          </div>
          <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
            ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
          Pick <strong>1 Saudi freight shipment or lane</strong>. Plan the best mode, unitization, Incoterm, customs docs, cost, and cargo protection!
        </p>
        <div class="grid-4" style="gap:10px;">
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <span class="badge badge-info">5 Marks &bull; Week 4</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 1: Cargo &amp; Route</div>
            <div style="font-size:0.85rem;color:var(--muted);">Audit the cargo type, handling rules, origin/destination lane, and main bottleneck.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--ok);">
            <span class="badge badge-ok">6 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 2: Mode &amp; TMS</div>
            <div style="font-size:0.85rem;color:var(--muted);">Select 4 tools: transport mode, pallet/container load, cross-docking, and TMS/GPS tracking.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
            <span class="badge badge-warn">5 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 3: Docs &amp; Risk</div>
            <div style="font-size:0.85rem;color:var(--muted);">Pick the right Incoterm, ZATCA document checklist, and cargo insurance/backup rule.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
            <span class="badge badge-purple">4 Marks &bull; Week 12</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 4: Team Pitch</div>
            <div style="font-size:0.85rem;color:var(--muted);">Give a 5-minute dispatch pitch (everyone speaks) and answer 1 question.</div>
          </div>
        </div>
        ${
          showAr
            ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#F0F9FF;border:1.5px solid #BAE6FD;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
                <strong>ملخص المشروع (20 درجة عملية — إدارة نقل البضائع):</strong><br>
                اختر مسار شحن أو بضاعة واحدة داخل السعودية أو عبر الموانئ وخطط لنقلها بأقل تكلفة وأعلى التزام:<br>
                • <strong>الجزء 1 (5 درجات • الأسبوع 4):</strong> نوع البضاعة، شروط المناولة، المسار، والعقبة الرئيسية.<br>
                • <strong>الجزء 2 (6 درجات • الأسبوع 9):</strong> اختيار 4 أدوات: وسيلة النقل، التوحيد بالحاويات/الطبليات، التحميل المباشر، وتتبع TMS/GPS.<br>
                • <strong>الجزء 3 (5 درجات • الأسبوع 9):</strong> شرط الإنكوتيرمز المناسب، قائمة مستندات الجمارك (ZATCA)، وخطة التأمين والطوارئ.<br>
                • <strong>الجزء 4 (4 درجات • الأسبوع 12):</strong> عرض لمدة 5 دقائق يشارك فيه كل عضو مع الإجابة عن سؤال واحد.
              </div>`
            : ''
        }
      </div>
    `;
  }
  if (codeUp === 'RLO214') {
    return `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker" style="color:var(--purple);">HOW YOUR 20-MARK PROJECT WORKS &bull; RLO214</div>
            <h2 style="margin:2px 0 0;font-size:1.15rem;">Smart Warehouse Robotics &amp; Safety Upgrade Blueprint</h2>
          </div>
          <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
            ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
          Pick <strong>1 slow or risky warehouse zone</strong>. Design a safe upgrade using AGVs, AMRs, AS/RS, drones, RFID, and operator checks!
        </p>
        <div class="grid-4" style="gap:10px;">
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
            <span class="badge badge-purple">5 Marks &bull; Week 4</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 1: Floor Audit</div>
            <div style="font-size:0.85rem;color:var(--muted);">Name the floor bottleneck, current forklift/crane step, SKU load, and 1 safety risk.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--ok);">
            <span class="badge badge-ok">6 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 2: Cell Design</div>
            <div style="font-size:0.85rem;color:var(--muted);">Choose 4 automation modules (AGV/AMR/AS-RS/Drone/RFID/Wrapper Bot) for the zone.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
            <span class="badge badge-warn">5 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 3: Safety &amp; ROI</div>
            <div style="font-size:0.85rem;color:var(--muted);">Add an E-Stop/interlock safety rule, incident report flow, and simple payback check.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <span class="badge badge-info">4 Marks &bull; Week 12</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 4: Floor Pitch</div>
            <div style="font-size:0.85rem;color:var(--muted);">Present your 5-minute upgrade plan (everyone speaks) and answer 1 question.</div>
          </div>
        </div>
        ${
          showAr
            ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#F5F3FF;border:1.5px solid #DDD6FE;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
                <strong>ملخص المشروع (20 درجة عملية — الروبوتات والعمليات اللوجستية):</strong><br>
                اختر منطقة مستودع بطيئة أو خطرة وصمّم لها ترقية ذكية وآمنة:<br>
                • <strong>الجزء 1 (5 درجات • الأسبوع 4):</strong> وصف المشكلة، خطوات العمل الحالية، وخطر سلامة واحد.<br>
                • <strong>الجزء 2 (6 درجات • الأسبوع 9):</strong> اختيار 4 وحدات أتمتة (AGV / AMR / AS-RS / درون / RFID / تغليف آلي).<br>
                • <strong>الجزء 3 (5 درجات • الأسبوع 9):</strong> قاعدة أمان وإيقاف طارئ (E-Stop)، آلية التبليغ، وحساب مبسط للعائد (ROI).<br>
                • <strong>الجزء 4 (4 درجات • الأسبوع 12):</strong> عرض لمدة 5 دقائق يشارك فيه كل عضو مع الإجابة عن سؤال واحد.
              </div>`
            : ''
        }
      </div>
    `;
  }
  if (codeUp === 'SCM215') {
    return `
      <div class="card accent-teal">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker" style="color:var(--teal);">HOW YOUR 20-MARK CAPSTONE WORKS &bull; SCM215</div>
            <h2 style="margin:2px 0 0;font-size:1.15rem;">Resilient &amp; Sustainable Saudi Supply Chain (Vision 2030)</h2>
          </div>
          <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
            ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
          Aligned with Textbook Unit 11 Capstone: design a <strong>resilient, green supply chain</strong> for a Saudi-based company!
        </p>
        <div class="grid-4" style="gap:10px;">
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--teal);">
            <span class="badge badge-info">5 Marks &bull; Week 4</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 1: SCOR Audit</div>
            <div style="font-size:0.85rem;color:var(--muted);">Map the Saudi firm's SCOR steps, bottleneck, key suppliers, and main disruption risk.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--ok);">
            <span class="badge badge-ok">6 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 2: Lean &amp; Digital</div>
            <div style="font-size:0.85rem;color:var(--muted);">Choose 4 upgrades: network design, Lean/Six Sigma tool, ERP/WMS/TMS, and SRM/CRM.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
            <span class="badge badge-warn">5 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 3: KPIs &amp; ESG</div>
            <div style="font-size:0.85rem;color:var(--muted);">Set 3 KPIs (Cost-to-Serve, Fill Rate, Cycle Time) plus a Vision 2030 Triple Bottom Line rule.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
            <span class="badge badge-purple">4 Marks &bull; Week 12</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 4: Boardroom Pitch</div>
            <div style="font-size:0.85rem;color:var(--muted);">Give a 5-minute executive pitch (everyone speaks) and answer 1 question.</div>
          </div>
        </div>
        ${
          showAr
            ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#F0FDFA;border:1.5px solid #99F6E4;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
                <strong>ملخص المشروع الختامي (20 درجة عملية — إدارة سلسلة التوريد):</strong><br>
                متوافق مع مشروع الوحدة 11: صمّم سلسلة توريد مرنة ومستدامة لشركة سعودية:<br>
                • <strong>الجزء 1 (5 درجات • الأسبوع 4):</strong> تحليل خطوات SCOR، عنق الزجاجة، الموردين، وأهم مخاطر الانقطاع.<br>
                • <strong>الجزء 2 (6 درجات • الأسبوع 9):</strong> اختيار 4 تطويرات: الشبكة، أدوات Lean/Six Sigma، الأنظمة الرقمية، والتعاون مع الموردين.<br>
                • <strong>الجزء 3 (5 درجات • الأسبوع 9):</strong> تحديد مؤشرات الأداء KPIs وقاعدة الاستدامة الثلاثية (الربح، البيئة، المجتمع) لرؤية 2030.<br>
                • <strong>الجزء 4 (4 درجات • الأسبوع 12):</strong> عرض تنفيذي لمدة 5 دقائق يشارك فيه كل عضو مع الإجابة عن سؤال واحد.
              </div>`
            : ''
        }
      </div>
    `;
  }
  if (codeUp === 'HSE215') {
    return `
      <div class="card accent-warn">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker" style="color:var(--warn);">HOW YOUR 20-MARK PRACTICAL PROJECT WORKS &bull; HSE215</div>
            <h2 style="margin:2px 0 0;font-size:1.15rem;">Junior HSE Consultant Challenge: Riyadh Smart Fulfillment Hub</h2>
          </div>
          <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
            ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
          Work <strong>solo (1-on-1 Coaching Mode) or in a team of 2–4</strong> as Junior HSE Consultants auditing <strong>KSA FastBox Logistics</strong> across Zones A–D (Outdoor 46°C Yard, High-Bay Racking, Packing Line, Charging/Hazmat/Fire Exits).
        </p>
        <div class="grid-4" style="gap:10px;">
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
            <span class="badge badge-warn">5 Marks &bull; Written</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 1: 5 Hazards</div>
            <div style="font-size:0.85rem;color:var(--muted);">Spot 5 distinct hazards across at least 3 HSE215 topics with exact hub zones (A–D).</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <span class="badge badge-info">5 Marks &bull; Written</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 2: 5×5 Matrix &amp; Controls</div>
            <div style="font-size:0.85rem;color:var(--muted);">Score Likelihood × Severity, explain injury harm, and choose Hierarchy of Control fixes (beyond PPE).</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--teal);">
            <span class="badge badge-ok">5 Marks &bull; Slides</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 3: 5-Slide Pitch Deck</div>
            <div style="font-size:0.85rem;color:var(--muted);">Build 5 clean, scan-friendly slides with Priority Action Plan, owner, deadline, and ESG impact.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
            <span class="badge badge-purple">5 Marks &bull; Live</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 4: Defense &amp; Q&amp;A</div>
            <div style="font-size:0.85rem;color:var(--muted);">Deliver a clear 5–10 min CEO pitch and defend your top safety investments calmly.</div>
          </div>
        </div>
        ${
          showAr
            ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#FFFBEB;border:1.5px solid #FDE68A;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
                <strong>ملخص المشروع العملي (20 درجة عملية — 0 نظري / 20 عملي):</strong><br>
                اعمل فردياً (التدريب الفردي) أو ضمن فريق من 2 إلى 4 متدربين كمستشاري صحة وسلامة وبيئة لفحص <strong>مركز الرياض الذكي للشحن</strong> (المناطق A–D):<br>
                • <strong>الجزء 1 (5 درجات):</strong> تحديد 5 مخاطر واضحة من 3 موضوعات مختلفة على الأقل مع تحديد المنطقة بدقة.<br>
                • <strong>الجزء 2 (5 درجات):</strong> حساب درجة المخاطر (الاحتمالية × الشدة) واختيار ضوابط أعلى من معدات الوقاية الشخصية (PPE).<br>
                • <strong>الجزء 3 (5 درجات):</strong> تصميم عرض من 5 شرائح منظمة تتضمن خطة العمل والمسؤول والموعد والأثر البيئي.<br>
                • <strong>الجزء 4 (5 درجات):</strong> تقديم العرض والدفاع عن أولوياتك أمام المدير (المدرب) والإجابة عن الأسئلة.
              </div>`
            : ''
        }
      </div>
    `;
  }
  if (codeUp === 'OHS113') {
    return `
      <div class="card accent-cyan">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker">HOW YOUR 20-MARK PROJECT WORKS &bull; OHS113</div>
            <h2 style="margin:2px 0 0;font-size:1.15rem;">Safety Audit &amp; CAPA Project</h2>
          </div>
          <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
            ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
          Pick <strong>1 warehouse hazard or near-miss</strong>. Show how your team rates the risk and fixes it safely!
        </p>
        <div class="grid-4" style="gap:10px;">
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <span class="badge badge-info">5 Marks &bull; Week 4</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 1: Hazard</div>
            <div style="font-size:0.85rem;color:var(--muted);">Name the hazard, who is at risk, and its 5×5 risk score.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--ok);">
            <span class="badge badge-ok">6 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 2: Controls</div>
            <div style="font-size:0.85rem;color:var(--muted);">Pick 4 strong controls (guards &amp; rules BEFORE PPE).</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
            <span class="badge badge-warn">5 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 3: CAPA &amp; Check</div>
            <div style="font-size:0.85rem;color:var(--muted);">Write 1 short safety memo and 1 supervisor stop-work rule.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
            <span class="badge badge-purple">4 Marks &bull; Week 12</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 4: Team Talk</div>
            <div style="font-size:0.85rem;color:var(--muted);">Give a 5-minute team talk (everyone speaks) and answer 1 question.</div>
          </div>
        </div>
        ${
          showAr
            ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#F0F9FF;border:1.5px solid #BAE6FD;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
                <strong>ملخص المشروع (20 درجة عملية — السلامة والصحة المهنية):</strong><br>
                اختر خطراً واحداً أو حادثاً وشيكاً في المستودع ووضّح كيف يقيّمه فريقك ويعالجه بأمان:<br>
                • <strong>الجزء 1 (5 درجات • الأسبوع 4):</strong> حدد الخطر، من قد يتأذى، ودرجة الخطر (5×5).<br>
                • <strong>الجزء 2 (6 درجات • الأسبوع 9):</strong> اختر 4 ضوابط قوية (الحواجز والقواعد قبل معدات الوقاية).<br>
                • <strong>الجزء 3 (5 درجات • الأسبوع 9):</strong> اكتب مذكرة سلامة قصيرة وقاعدة إيقاف العمل للمشرف.<br>
                • <strong>الجزء 4 (4 درجات • الأسبوع 12):</strong> عرض لمدة 5 دقائق يشارك فيه كل عضو مع الإجابة عن سؤال واحد.
              </div>`
            : ''
        }
      </div>
    `;
  }
  if (codeUp === 'SSK103') {
    return `
      <div class="card accent-cyan">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker">HOW YOUR 20-MARK PROJECT WORKS &bull; SSK103</div>
            <h2 style="margin:2px 0 0;font-size:1.15rem;">Soft Skills Team Case Project</h2>
          </div>
          <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
            ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
          Pick <strong>1 real team or customer problem</strong>. Show how your team stays calm, plans time, and solves it together!
        </p>
        <div class="grid-4" style="gap:10px;">
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <span class="badge badge-info">5 Marks &bull; Week 4</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 1: Problem</div>
            <div style="font-size:0.85rem;color:var(--muted);">Name the conflict or stress issue and 1 bad habit causing it.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--ok);">
            <span class="badge badge-ok">6 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 2: Team Plan</div>
            <div style="font-size:0.85rem;color:var(--muted);">Build a 4-step action plan using smart time &amp; people habits.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
            <span class="badge badge-warn">5 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 3: Respect Rule</div>
            <div style="font-size:0.85rem;color:var(--muted);">Write 1 calm reply script and 1 team ground rule.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
            <span class="badge badge-purple">4 Marks &bull; Week 12</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 4: Team Talk</div>
            <div style="font-size:0.85rem;color:var(--muted);">Give a 5-minute team talk (everyone speaks) and answer 1 question.</div>
          </div>
        </div>
        ${
          showAr
            ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#F0F9FF;border:1.5px solid #BAE6FD;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
                <strong>ملخص المشروع (20 درجة عملية — المهارات الشخصية):</strong><br>
                اختر مشكلة حقيقية واحدة في فريق عمل أو مع عميل ووضّح كيف يحلّها فريقك بهدوء واحتراف:<br>
                • <strong>الجزء 1 (5 درجات • الأسبوع 4):</strong> وضّح المشكلة وعادة سلبية واحدة تسببها.<br>
                • <strong>الجزء 2 (6 درجات • الأسبوع 9):</strong> اكتب خطة من 4 خطوات باستخدام مهارات الوقت والعمل الجماعي.<br>
                • <strong>الجزء 3 (5 درجات • الأسبوع 9):</strong> اكتب رداً هادئاً وقاعدة احترام واضحة للفريق.<br>
                • <strong>الجزء 4 (4 درجات • الأسبوع 12):</strong> عرض لمدة 5 دقائق يشارك فيه كل عضو مع الإجابة عن سؤال واحد.
              </div>`
            : ''
        }
      </div>
    `;
  }
  const isEng = codeUp.startsWith('ENG');
  if (isEng) {
    return `
      <div class="card accent-cyan">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <div class="kicker">HOW YOUR 20-MARK PROJECT WORKS &bull; ${esc(courseCode)}</div>
            <h2 style="margin:2px 0 0;font-size:1.15rem;">Workplace English Team Showcase</h2>
          </div>
          <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
            ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
          </button>
        </div>
        <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
          Pick <strong>1 real Saudi workplace situation</strong>. Show how your team speaks, writes, and solves it in clear English!
        </p>
        <div class="grid-4" style="gap:10px;">
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
            <span class="badge badge-info">5 Marks &bull; Week 4</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 1: Problem</div>
            <div style="font-size:0.85rem;color:var(--muted);">Describe the workplace problem in 4 short steps and 1 polite goal.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--ok);">
            <span class="badge badge-ok">6 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 2: Action Plan</div>
            <div style="font-size:0.85rem;color:var(--muted);">Write a 4-step English plan with clear grammar and polite phrases.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
            <span class="badge badge-warn">5 Marks &bull; Week 9</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 3: Message</div>
            <div style="font-size:0.85rem;color:var(--muted);">Draft 1 polite follow-up message with clear details and a safety check.</div>
          </div>
          <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
            <span class="badge badge-purple">4 Marks &bull; Week 12</span>
            <div style="font-weight:800;margin:6px 0 4px;">Part 4: Team Talk</div>
            <div style="font-size:0.85rem;color:var(--muted);">Give a 5-minute English talk (everyone speaks) and answer 1 question.</div>
          </div>
        </div>
        ${
          showAr
            ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#F0F9FF;border:1.5px solid #BAE6FD;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
                <strong>ملخص المشروع (20 درجة عملية — تواصل بالإنجليزية):</strong><br>
                اختر موقف عمل واقعي واحد ووضّح كيف يتعامل معه فريقك باللغة الإنجليزية الواضحة:<br>
                • <strong>الجزء 1 (5 درجات • الأسبوع 4):</strong> صف المشكلة في 4 خطوات بسيطة.<br>
                • <strong>الجزء 2 (6 درجات • الأسبوع 9):</strong> اكتب خطة عمل من 4 خطوات بعبارات مهذبة.<br>
                • <strong>الجزء 3 (5 درجات • الأسبوع 9):</strong> اكتب رسالة متابعة مهذبة وواضحة مع قاعدة مراجعة.<br>
                • <strong>الجزء 4 (4 درجات • الأسبوع 12):</strong> عرض لمدة 5 دقائق يشارك فيه كل عضو مع الإجابة عن سؤال واحد.
              </div>`
            : ''
        }
      </div>
    `;
  }
  return `
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <div>
          <div class="kicker">HOW YOUR 20-MARK PROJECT WORKS &bull; ${esc(courseCode)}</div>
          <h2 style="margin:2px 0 0;font-size:1.15rem;">What You Will Build (No Coding!)</h2>
        </div>
        <button type="button" class="btn ghost" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleUiFlag('showProjectArabic')">
          ${showAr ? 'Hide Arabic' : '🌐 شرح المشروع بالعربية'}
        </button>
      </div>
      <p style="margin:0 0 12px;font-size:0.94rem;color:var(--navy);">
        Pick <strong>1 slow Saudi warehouse or port job</strong>. Show how your team fixes it with smart tools (no coding!).
      </p>
      <div class="grid-4" style="gap:10px;">
        <div class="mini-card" style="background:#fff;border-top:4px solid var(--cyan);">
          <span class="badge badge-info">5 Marks &bull; Week 4</span>
          <div style="font-weight:800;margin:6px 0 4px;">Part 1: Old Job</div>
          <div style="font-size:0.85rem;color:var(--muted);">Name the slow job, write 4 "Before" steps, list table columns, and add 1 safety risk.</div>
        </div>
        <div class="mini-card" style="background:#fff;border-top:4px solid var(--ok);">
          <span class="badge badge-ok">6 Marks &bull; Week 9</span>
          <div style="font-weight:800;margin:6px 0 4px;">Part 2: New Flow</div>
          <div style="font-size:0.85rem;color:var(--muted);">Pick 4 smart tools to build your faster "After" workflow.</div>
        </div>
        <div class="mini-card" style="background:#fff;border-top:4px solid var(--warn);">
          <span class="badge badge-warn">5 Marks &bull; Week 9</span>
          <div style="font-weight:800;margin:6px 0 4px;">Part 3: AI &amp; Safety</div>
          <div style="font-size:0.85rem;color:var(--muted);">Write 1 clear AI prompt (Role + Details + Format) and 1 manager check rule.</div>
        </div>
        <div class="mini-card" style="background:#fff;border-top:4px solid var(--purple);">
          <span class="badge badge-purple">4 Marks &bull; Week 12</span>
          <div style="font-weight:800;margin:6px 0 4px;">Part 4: Team Talk</div>
          <div style="font-size:0.85rem;color:var(--muted);">Give a 5-minute team talk (everyone speaks) and answer 1 question.</div>
        </div>
      </div>
      ${
        showAr
          ? `<div dir="rtl" lang="ar" style="margin-top:12px;padding:12px 14px;background:#F0F9FF;border:1.5px solid #BAE6FD;border-radius:10px;font-size:0.92rem;line-height:1.7;color:#0F172A;">
              <strong>ملخص المشروع (20 درجة عملية — بدون برمجة):</strong><br>
              اختر مشكلة بطيئة واحدة في مستودع أو ميناء سعودي، ووضّح كيف يصلحها فريقك بأدوات ذكية:<br>
              • <strong>الجزء 1 (5 درجات • الأسبوع 4):</strong> اكتب المهمة البطيئة، 4 خطوات قديمة، أعمدة الجدول النظيف، وخطر أمان واحد.<br>
              • <strong>الجزء 2 (6 درجات • الأسبوع 9):</strong> اختر 4 أدوات ذكية لبناء الخطوات الجديدة الأسرع.<br>
              • <strong>الجزء 3 (5 درجات • الأسبوع 9):</strong> اكتب أمراً واضحاً للذكاء الاصطناعي (الدور + التفاصيل + الشكل) مع قاعدة مراجعة المدير البشري.<br>
              • <strong>الجزء 4 (4 درجات • الأسبوع 12):</strong> عرض لمدة 5 دقائق يشارك فيه جميع أعضاء الفريق مع الإجابة عن سؤال واحد.
            </div>`
          : ''
      }
    </div>
  `;
}

function renderWeeklyHomeworkCardHtml(state, cur) {
  const sessions = Array.isArray(cur?.sessions) ? cur.sessions : [];
  if (!sessions.length) return '';
  const doneArr = Array.isArray(state.userProfile?.completedSessions) ? state.userProfile.completedSessions : [];
  const maxUnlocked = state.isTeacher
    ? sessions.length - 1
    : Math.max(0, typeof state.corridorDoc?.maxUnlockedIdx === 'number' ? state.corridorDoc.maxUnlockedIdx : 0);
  const shown = sessions.filter((_, idx) => idx <= maxUnlocked);
  return `
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
        <div>
          <div class="kicker" style="color:var(--cyan);">📝 WEEKLY HOMEWORK &amp; APPLIED EXIT TASKS</div>
          <h2 style="margin:2px 0 0;font-size:1.15rem;">Your Unlocked Lesson Tasks (${shown.length} / ${sessions.length})</h2>
        </div>
        <span class="badge badge-info">${esc(cur.courseCode || state.activeCourse || '')}</span>
      </div>
      <div class="grid-2" style="gap:10px;">
        ${shown
          .map((s) => {
            const idx = sessions.indexOf(s);
            const del = s.deliverable || {};
            const isDone = doneArr.includes(s.code);
            return `
              <div class="mini-card" style="background:#fff;border-top:4px solid ${isDone ? 'var(--ok)' : 'var(--cyan)'};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
                  <strong>${esc(s.code)} &mdash; ${esc(del.title || s.title)}</strong>
                  <span class="badge ${isDone ? 'badge-ok' : 'badge-info'}">${isDone ? '✅ Done' : 'Task'}</span>
                </div>
                <p style="margin:4px 0 6px;font-size:0.86rem;color:var(--muted);">${esc(del.prompt || '')}</p>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span style="font-size:0.78rem;color:#334155;"><strong>Rule:</strong> ${esc(del.formatRule || 'Blank A4 paper')}</span>
                  <button type="button" class="btn cyan" style="padding:4px 10px;font-size:0.78rem;" onclick="window.AIS.selectSession(${idx});window.AIS.switchMainTab('SHIFT');window.AIS.goPhase('DELIVERABLE')">Open Task →</button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

export function renderProjectStudioHtml(state) {
  const proj = state.activeProject;
  const isTeacher = state.isTeacher;

  // Teacher Team Overview Table
  const teacherOverviewHtml = isTeacher
    ? `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <div class="kicker" style="color:var(--purple);">TEACHER 20-MARK PROJECT OVERVIEW</div>
            <h2 style="margin:2px 0 0;">All Student Teams (${state.allProjects.length})</h2>
          </div>
          <button class="btn ghost" onclick="window.AIS.refreshAllProjects()">↻ Refresh Teams</button>
        </div>
        ${
          state.allProjects.length === 0
            ? '<p style="color:var(--muted);margin:0;">No student teams yet. Students can make or join a team below.</p>'
            : `<table class="ops-table">
                <thead><tr><th>Team Code</th><th>Team Name &amp; Case</th><th>Members</th><th>Progress</th><th>Grade (/20)</th><th>Action</th></tr></thead>
                <tbody>
                  ${state.allProjects
                    .map((p) => {
                      const roi = computeProjectRoi(p);
                      const g = p.rubricGrade?.total;
                      return `<tr>
                        <td><strong>${esc(p.squadId)}</strong></td>
                        <td><strong>${esc(p.squadName)}</strong><br><span style="font-size:0.8rem;color:var(--muted);">${esc(roi.scen.title)}</span></td>
                        <td>${(p.memberUids || []).length} students</td>
                        <td><span class="badge ${roi.readinessScore >= 75 ? 'badge-ok' : 'badge-warn'}">${roi.readinessScore}% Done</span></td>
                        <td>${g !== undefined ? `<span class="badge badge-ok">${g} / 20</span>` : '<span class="badge badge-info">Not Graded</span>'}</td>
                        <td><button class="btn cyan" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.openSquadByCode('${esc(p.squadId)}')">Open &amp; Grade</button></td>
                      </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>`
        }
      </div>
    `
    : '';

  const CURRICULUM = getCurriculum();
  const COURSE_TOOLS = getProjectTools();
  const courseCode = CURRICULUM?.courseCode || 'AIS215';
  const isHse = courseCode === 'HSE215';
  if (!proj) {
    return `
      <div class="card hero" style="padding:18px 20px;">
        <h1 style="margin:0 0 4px;font-size:1.4rem;">🏗️ ${esc(courseCode)} ${isHse ? 'Practical Project (Solo &amp; Team Ready)' : 'Team Project'}</h1>
        <p style="margin:0;color:#CBD5E1;font-size:0.9rem;">
          20 Marks (100% Practical: 0T / 20P) &bull; ${isHse ? 'Audit Riyadh Hub Zones A–D, score 5×5 risks, build 5 slides, and defend to the CEO.' : 'Pick 1 case, build 4 parts, talk for 5 minutes.'}
        </p>
      </div>
      ${renderWeeklyHomeworkCardHtml(state, CURRICULUM)}
      ${renderProjectGuideCardHtml(state, courseCode)}
      ${teacherOverviewHtml}
      <div class="grid-2">
        <div class="card accent-cyan">
          <div class="kicker">${isHse ? 'START SOLO OR TEAM WORKSPACE' : 'START A NEW PROJECT TEAM'}</div>
          <h2 style="margin:4px 0 8px;">${isHse ? 'Create Your HSE Consultant Space' : 'Create Your Team Space'}</h2>
          <label class="field-label">${isHse ? 'Consultant / Team Name' : 'Team Name'}</label>
          <input id="newSquadName" class="input" type="text" placeholder="${isHse ? 'e.g., Riyadh Zone A–D HSE Consultants' : 'e.g., Jeddah Cold-Route Team'}">
          <label class="field-label" style="margin-top:10px;">${isHse ? 'Choose Primary Focus Zone (A–D)' : 'Choose 1 Saudi Logistics Problem'}</label>
          <select id="newSquadScenario" class="select">
            ${CURRICULUM.projectScenarios
              .map((s) => `<option value="${esc(s.id)}">${esc(s.hub)} — ${esc(s.title)}</option>`)
              .join('')}
          </select>
          <button class="btn cyan lg" style="margin-top:14px;width:100%;" onclick="window.AIS.createProjectSquad()">
            🚀 Create Team &amp; Get Join Code
          </button>
        </div>

        <div class="card accent-ok">
          <div class="kicker">JOIN YOUR TEAMMATES</div>
          <h2 style="margin:4px 0 8px;">Enter 6-Letter Team Code</h2>
          <p style="color:var(--muted);font-size:0.9rem;margin-top:0;">
            One teammate makes the team on the left and shares the 6-letter code. All 3–4 members work together.
          </p>
          <label class="field-label">Team Join Code</label>
          <input id="joinSquadInput" class="input" type="text" maxlength="12" placeholder="e.g., SLA7K4" style="text-transform:uppercase;font-weight:800;letter-spacing:0.12em;">
          <button class="btn ok lg" style="margin-top:14px;width:100%;" onclick="window.AIS.joinProjectSquad()">
            🤝 Join Team Space →
          </button>
        </div>
      </div>
    `;
  }

  const roi = computeProjectRoi(proj);
  const p1 = proj.part1 || { slowTask: '', beforeSteps: ['', '', '', ''], dataColumns: roi.scen.suggestedColumns, privacyRisk: '' };
  const p2 = proj.part2 || {
    steps: [
      { tool: COURSE_TOOLS[0] || '', action: '' },
      { tool: COURSE_TOOLS[Math.min(2, COURSE_TOOLS.length - 1)] || '', action: '' },
      { tool: COURSE_TOOLS[Math.min(5, COURSE_TOOLS.length - 1)] || '', action: '' },
      { tool: COURSE_TOOLS[COURSE_TOOLS.length - 1] || '', action: '' }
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
    ${renderWeeklyHomeworkCardHtml(state, CURRICULUM)}
    <div class="card hero">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
        <div>
          <div class="kicker">TEAM JOIN CODE: <span style="background:#fff;color:#0B1120;padding:2px 9px;border-radius:6px;margin-left:4px;">${esc(proj.squadId)}</span> &bull; 20 MARKS (100% PRACTICAL)</div>
          <h1 style="margin:8px 0 4px;font-size:1.5rem;">🏗️ ${esc(proj.squadName)}</h1>
          <div style="color:#CBD5E1;font-size:0.9rem;"><strong>Your Case:</strong> ${esc(roi.scen.hub)} — ${esc(roi.scen.title)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn ghost" onclick="window.AIS.toggleUiFlag('showProjectGuide')">ℹ️ Project Guide</button>
          <button class="btn ok" onclick="window.print()">🖨️ Print Project Plan</button>
          <button class="btn ghost" onclick="window.AIS.leaveSquadView()">⇄ Switch Team</button>
        </div>
      </div>

      <div class="grid-4" style="margin-top:16px;">
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">PROJECT PROGRESS</div>
          <div style="font-size:1.35rem;font-weight:900;color:#38BDF8;">${roi.readinessScore}%</div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">TIME SAVED (BEFORE → AFTER)</div>
          <div style="font-size:1.35rem;font-weight:900;">${roi.baseMins}m → <span style="color:#34D399;">${roi.newMins}m</span></div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">FEWER MISTAKES</div>
          <div style="font-size:1.35rem;font-weight:900;">${roi.baseErr}% → <span style="color:#34D399;">${roi.newErr}%</span></div>
        </div>
        <div class="mini-card" style="background:rgba(255,255,255,0.1);border-color:rgba(255,255,255,0.2);color:#fff;">
          <div style="font-size:0.74rem;color:#94A3B8;font-weight:700;">MONEY SAVED / MONTH</div>
          <div style="font-size:1.35rem;font-weight:900;color:#FDE68A;">${roi.sarProtectedMonth.toLocaleString()} SAR</div>
        </div>
      </div>
    </div>

    ${state.localUi?.showProjectGuide ? renderProjectGuideCardHtml(state, courseCode) : ''}

    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker">TEAM MEMBERS (${memberList.length}/4 STUDENTS)</div>
          <div style="font-size:0.9rem;color:var(--muted);">Share code <strong>${esc(proj.squadId)}</strong> so every teammate joins and owns 1 part:</div>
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
        <strong>${isHse ? 'Zone Hazards to Audit:' : 'The Problem:'}</strong> ${esc(roi.scen.painSummary || roi.scen.summary || '')}
      </div>
    </div>

    <!-- PART 1 -->
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div>
          <div class="kicker">PART 1 OF 4 &bull; 5 MARKS</div>
          <h2 style="margin:2px 0 6px;">${isHse ? '1. Spot 5 Hazards Across Riyadh Hub Zones (A–D)' : '1. Slow Old Job, Table Columns &amp; Safety Risk'}</h2>
        </div>
        ${p1.lastEditedBy ? `<span class="badge badge-ok">Saved by ${esc(p1.lastEditedBy)}</span>` : ''}
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">${isHse ? 'Site Audit Summary &amp; Top Hazards (across >= 3 HSE topics)' : 'What Slow Job Happens Today? (2–3 short sentences)'}</label>
          <textarea id="p1_slowTask" class="textarea" placeholder="${isHse ? 'Summarize the 5 distinct hazards spotted across Zones A–D and who faces harm...' : 'Write what workers do by hand today and why it is slow...'}">${esc(p1.slowTask || '')}</textarea>
          <label class="field-label" style="margin-top:10px;">${isHse ? 'Risk Register Columns' : 'Clean Table Columns You Need'}</label>
          <input id="p1_columns" class="input" type="text" value="${esc(p1.dataColumns || roi.scen.suggestedColumns || '')}">
          <label class="field-label" style="margin-top:10px;">${isHse ? 'Immediate Stop-Work / Prohibition Hazard + Fix' : '1 Safety or Privacy Risk + Fix'}</label>
          <input id="p1_risk" class="input" type="text" placeholder="${isHse ? 'e.g., Halt 4 m fork-riding in Zone B &amp; remove padlocked exit chain in Zone D' : 'e.g., Hide customer IDs and never share private bank numbers'}" value="${esc(p1.privacyRisk || '')}">
        </div>
        <div>
          <label class="field-label">${isHse ? '4 Key Zone Hazards &amp; Exact Locations (Zones A–D)' : '4 "Before" Steps (How Staff Do It Slowly Today)'}</label>
          ${[0, 1, 2, 3]
            .map(
              (idx) => `
            <input id="p1_bstep_${idx}" class="input" style="margin-bottom:8px;" type="text" placeholder="${isHse ? `Hazard ${idx + 1} + Zone (A/B/C/D)...` : `Old Step ${idx + 1}...`}" value="${esc((p1.beforeSteps || [])[idx] || '')}">
          `
            )
            .join('')}
          <div style="font-size:0.82rem;color:var(--muted);">💡 ${isHse ? 'Priority HSE clue' : 'Safety hint'}: <em>${esc(roi.scen.suggestedRisk || '')}</em></div>
        </div>
      </div>
      <button class="btn cyan" style="margin-top:10px;" onclick="window.AIS.saveProjectPart1()">💾 Save Part 1</button>
    </div>

    <!-- PART 2 -->
    <div class="card accent-ok">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div>
          <div class="kicker" style="color:var(--ok);">PART 2 OF 4 &bull; ${isHse ? '5 MARKS' : '6 MARKS'}</div>
          <h2 style="margin:2px 0 6px;">${isHse ? '2. 5×5 Risk Matrix Scores &amp; Hierarchy of Control Fixes' : '2. New 4-Step "After" Workflow (No Coding)'}</h2>
        </div>
        ${p2.lastEditedBy ? `<span class="badge badge-ok">Saved by ${esc(p2.lastEditedBy)}</span>` : ''}
      </div>
      <p style="margin-top:0;font-size:0.9rem;color:var(--muted);">
        ${isHse ? 'Match 4 higher-level HSE controls (Elimination / Substitution / Engineering / PTW — above PPE) with L×S risk scores:' : 'Pick 1 smart tool for each of your 4 new "After" steps:'}
      </p>
      <div class="grid-2">
        ${[0, 1, 2, 3]
          .map((idx) => {
            const st = (p2.steps || [])[idx] || { tool: COURSE_TOOLS[Math.min(idx, COURSE_TOOLS.length - 1)] || '', action: '' };
            return `
            <div class="mini-card" style="background:#fff;">
              <div style="font-weight:800;color:var(--ok);margin-bottom:6px;">⚡ ${isHse ? `Control Fix ${idx + 1}` : `New Step ${idx + 1}`}</div>
              <label class="field-label">Pick 1 ${esc(courseCode)} ${isHse ? 'Control / Tool' : 'Tool'}</label>
              <select id="p2_tool_${idx}" class="select" style="margin-bottom:8px;">
                ${COURSE_TOOLS.map((t) => `<option value="${esc(t)}" ${st.tool === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
              </select>
              <label class="field-label">${isHse ? 'L×S Score → Exact Control Action' : 'What Happens Here? (Short sentence)'}</label>
              <input id="p2_act_${idx}" class="input" type="text" placeholder="${isHse ? 'e.g., L4×S5=20 (High) → Bolt interlocked PUWER guard + personal LOTO...' : 'e.g., Sensor sees >4°C and sends an alert to the manager...'}" value="${esc(st.action || '')}">
            </div>
          `;
          })
          .join('')}
      </div>
      <div style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <button class="btn ok" onclick="window.AIS.saveProjectPart2()">💾 Save Part 2 &amp; Check Savings</button>
        <span style="font-size:0.88rem;font-weight:700;color:var(--navy-2);">
          ${isHse ? 'Downtime Avoided' : 'Saved'}: <strong>${roi.hrsSavedMonth} hours / month</strong> &bull; <strong>${roi.sarProtectedMonth.toLocaleString()} SAR / month</strong>
        </span>
      </div>
    </div>

    <!-- PART 3 -->
    <div class="card accent-warn">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
        <div>
          <div class="kicker" style="color:var(--warn);">PART 3 OF 4 &bull; 5 MARKS</div>
          <h2 style="margin:2px 0 6px;">${isHse ? '3. 5-Slide Pitch Plan, CAPA Owner &amp; ISO 14001 / ESG Impact' : courseCode === 'AIS215' ? '3. Clear AI Prompt &amp; Human Manager Safety Rule' : `3. ${esc(courseCode)} Action Plan, KPI Owner &amp; Safety Escalation Rule`}</h2>
        </div>
        ${p3.lastEditedBy ? `<span class="badge badge-ok">Saved by ${esc(p3.lastEditedBy)}</span>` : ''}
      </div>
      <div class="grid-2">
        <div>
          <label class="field-label">${isHse ? 'CAPA Action Owner &amp; Target Deadline' : courseCode === 'AIS215' ? 'AI Job Role (Who the AI acts as)' : 'Action Owner &amp; Target KPI'}</label>
          <input id="p3_role" class="input" type="text" placeholder="${isHse ? 'e.g., Facilities Lead &amp; HSE Coordinator — Close High Risks within 7 days' : courseCode === 'AIS215' ? 'e.g., Act as a Riyadh Dry Port shipping helper' : 'e.g., Corridor Operations Lead — 98% On-Time SLA within 30 days'}" value="${esc(p3.role || '')}">
          <label class="field-label" style="margin-top:8px;">${isHse ? 'ISO 14001 Environmental, AIE &amp; ESG Impact Summary' : courseCode === 'AIS215' ? 'Safe Details (No private IDs or passwords!)' : 'Key Corridor Evidence, Cost &amp; Risk Notes'}</label>
          <textarea id="p3_context" class="textarea" style="min-height:68px;" placeholder="${isHse ? 'e.g., 110% bund + drain seal prevents corrosive soil/water AIE; MWAN waste manifest &amp; 46°C heat care strengthen ESG...' : 'e.g., Summarize key numbers, lane constraints, and verified controls...'}" >${esc(p3.context || '')}</textarea>
          <label class="field-label" style="margin-top:8px;">${isHse ? '5-Slide Executive Deck Outline' : 'Output Format (Short and clear)'}</label>
          <input id="p3_format" class="input" type="text" placeholder="${isHse ? 'e.g., S1 Audit Scope → S2 5 Hazards → S3 5×5 Matrix → S4 Hierarchy CAPA → S5 ROI &amp; ESG' : 'e.g., Write 3–5 clear executive bullet points with SAR numbers'}" value="${esc(p3.format || '')}">
        </div>
        <div>
          <label class="field-label">🛡️ ${isHse ? 'Stop-Work &amp; PTW Revocation Rule' : 'Human Manager Safety &amp; Escalation Rule'}</label>
          <textarea id="p3_hitl" class="textarea" style="min-height:92px;" placeholder="${isHse ? 'e.g., IF L×S >= 15, gas alarm sounds, LOTO padlock is missing, or exit is blocked → Issue immediate Stop-Work &amp; revoke PTW.' : 'e.g., IF cost exceeds 25,000 SAR, safety sensor trips, or SLA drops → Pause and escalate to the manager.'}">${esc(p3.hitlRule || '')}</textarea>
          <div class="mini-card" style="margin-top:10px;background:#FFFBEB;border-color:#FDE68A;">
            <div style="font-size:0.8rem;font-weight:800;color:#92400E;">QUICK CHECK</div>
            <div style="font-size:0.85rem;margin-top:4px;">
              ${roi.hasPrompt ? (isHse ? '✅ Owner + ESG Impact + 5-Slide Outline are ready!' : '✅ Owner/Role + Details + Format are ready!') : (isHse ? '⚠️ Fill Owner, ESG Impact, and 5-Slide Outline.' : '⚠️ Fill Owner/Role, Details, and Format.')}<br>
              ${roi.hasHitl ? (isHse ? '✅ Stop-Work &amp; PTW Rule is ready!' : '✅ Manager Safety Rule is ready!') : (isHse ? '⚠️ Write your clear Stop-Work / PTW rule.' : '⚠️ Write WHEN a human manager must step in.')}
            </div>
          </div>
        </div>
      </div>
      <button class="btn warn" style="margin-top:10px;" onclick="window.AIS.saveProjectPart3()">💾 Save Part 3</button>
    </div>

    <!-- PART 4 -->
    <div class="card accent-purple">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <div class="kicker" style="color:var(--purple);">PART 4 OF 4 &bull; ${isHse ? '5 MARKS (CEO DEFENSE)' : '4 MARKS (WEEK 12 TALK)'}</div>
          <h2 style="margin:2px 0 4px;">4. ${isHse ? '5–10 Min CEO Pitch &amp; Defense Q&amp;A' : '5-Minute Team Talk &amp; Questions'}</h2>
        </div>
        <button class="btn purple" onclick="window.AIS.startShowcaseTimer(${memberList.length})">
          🎙️ Start 5-Minute Pitch Timer (${perSpeakerSec}s each)
        </button>
      </div>
      <div id="showcaseTimerBanner" style="display:none;margin:10px 0;padding:14px;border-radius:12px;background:#0F172A;color:#fff;font-weight:800;text-align:center;font-size:1.15rem;"></div>
      <label class="field-label">${isHse ? 'Speaker Flow (Solo or Team) + Tough CEO Question Defense' : 'Who Speaks for Each Part + Question Notes'}</label>
      <textarea id="p4_notes" class="textarea" placeholder="${isHse ? 'Write your 5-minute CEO pitch order + how you defend Safety ROI if the CFO cuts your budget by 50%...' : 'Write who talks about Part 1, Part 2, Part 3, and Savings (about 75s each) + what you do if Wi-Fi goes down...'}">${esc(p4.qaReadyNote || '')}</textarea>
      <button class="btn purple" style="margin-top:8px;" onclick="window.AIS.saveProjectPart4()">💾 Save Part 4</button>
    </div>

    ${
      grade
        ? `<div class="card accent-ok">
            <div class="kicker" style="color:var(--ok);">YOUR PRACTICAL PROJECT GRADE (0T / 20P)</div>
            <h2 style="margin:4px 0;">🏆 Score: ${grade.total} / 20 Practical Marks</h2>
            <p style="margin:4px 0;font-size:0.92rem;">
              Part 1 (${isHse ? '5 Hazards' : 'Old Job'}): <strong>${grade.p1}/5</strong> &bull;
              Part 2 (${isHse ? '5×5 &amp; Controls' : 'New Flow'}): <strong>${grade.p2}/${isHse ? 5 : 6}</strong> &bull;
              Part 3 (${isHse ? '5-Slide Pitch &amp; ESG' : courseCode === 'AIS215' ? 'AI &amp; Safety' : 'Plan &amp; Safety'}): <strong>${grade.p3}/5</strong> &bull;
              Part 4 (${isHse ? 'Defense &amp; Q&amp;A' : 'Team Talk'}): <strong>${grade.p4}/${isHse ? 5 : 4}</strong>
            </p>
            ${grade.feedback ? `<p style="margin:6px 0 0;"><strong>Teacher Comment:</strong> ${esc(grade.feedback)}</p>` : ''}
          </div>`
        : ''
    }

    ${
      isTeacher
        ? `<div class="card accent-purple no-print">
            <div class="kicker" style="color:var(--purple);">TEACHER GRADING (20 PRACTICAL MARKS • 0T / 20P)</div>
            <h3 style="margin:4px 0 10px;">Grade ${esc(proj.squadName)} (/20 Marks)</h3>
            <div class="grid-4">
              <div><label class="field-label">1. ${isHse ? '5 Hazards (0–5)' : 'Old Job &amp; Risk (0–5)'}</label><input id="gr_p1" class="input" type="number" min="0" max="5" value="${grade?.p1 ?? 5}"></div>
              <div><label class="field-label">2. ${isHse ? '5×5 &amp; Controls (0–5)' : 'New 4-Step Flow (0–6)'}</label><input id="gr_p2" class="input" type="number" min="0" max="${isHse ? 5 : 6}" value="${grade?.p2 ?? (isHse ? 5 : 6)}"></div>
              <div><label class="field-label">3. ${isHse ? '5-Slide Pitch (0–5)' : courseCode === 'AIS215' ? 'AI Prompt &amp; Safety (0–5)' : 'Action Plan &amp; Safety (0–5)'}</label><input id="gr_p3" class="input" type="number" min="0" max="5" value="${grade?.p3 ?? 5}"></div>
              <div><label class="field-label">4. ${isHse ? 'Defense &amp; Q&amp;A (0–5)' : 'Team Talk &amp; Q&amp;A (0–4)'}</label><input id="gr_p4" class="input" type="number" min="0" max="${isHse ? 5 : 4}" value="${grade?.p4 ?? (isHse ? 5 : 4)}"></div>
            </div>
            <label class="field-label" style="margin-top:8px;">Teacher Comment</label>
            <input id="gr_fb" class="input" type="text" placeholder="${isHse ? 'Sharp 5×5 scoring, strong engineering controls above PPE, and confident CEO defense!' : 'Good tools and a clear manager check rule!'}" value="${esc(grade?.feedback || '')}">
            <button class="btn ok" style="margin-top:10px;" onclick="window.AIS.submitTeacherProjectGrade()">✅ Save Grade (/20)</button>
          </div>`
        : ''
    }
  `;
}
