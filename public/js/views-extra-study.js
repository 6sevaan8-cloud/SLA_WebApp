import { esc } from './views-shift.js?v=51';
import { getStepData, getLogiData, getIeltsData } from './extra-study-loader.js?v=51';

// ============================================================================
// Pure Worksheet & 1-on-1 Private Lesson Guide Generators (Print-Ready A4)
// Ink-Saver Standard: #FFFFFF background, #0F172A dark ink, >= 12pt font
// ============================================================================
function getModuleMetaForWorksheet(moduleId) {
  const step = getStepData();
  const logi = getLogiData();
  const ielts = getIeltsData();
  if (!moduleId) return null;

  if (moduleId.startsWith('step_') && step) {
    const num = Number(moduleId.replace('step_', ''));
    const unit = step.STEP_UNITS.find((u) => u.num === num);
    const bank = step.STEP_BANKS[num];
    if (!unit || !bank) return null;
    return {
      id: unit.id,
      track: 'STEP',
      trackLabel: 'Foundation & STEP Grammar',
      title: `STEP Unit ${unit.num}: ${unit.title}`,
      titleAr: unit.titleAr,
      rules: (bank.rules || []).map((r) => ({ title: r[0], formula: r[1], good: r[2], bad: r[3], ar: r[4] })),
      fixes: (bank.fixes || []).slice(0, 4).map((f) => ({ wrong: f[0], right: f[1], why: f[3] })),
      picks: (bank.picks || []).slice(0, 3).map((p) => ({
        stem: `${p[0]} ___ ${p[1]}`,
        options: p[2],
        answer: p[3],
        why: p[4]
      })),
      builds: (bank.builds || []).slice(0, 3).map((b) => ({ target: b[0], trap: (b[1] || []).join(', '), why: b[2] })),
      mcqs: (bank.mcqs || []).slice(0, 2).map((m) => ({ q: m[0], opts: m[1], ans: m[1][m[2]], why: m[3] })),
      transferPrompt: `Write 3 original workplace sentences (warehouse, Jeddah port, truck delivery, or office) using "${unit.title}".`
    };
  }

  if (moduleId.startsWith('logi_') && logi) {
    if (moduleId.startsWith('logi_rp_')) {
      const rpId = moduleId.replace('logi_rp_', '');
      const rp = logi.LOGI_ROLEPLAYS.find((r) => r.id === rpId);
      if (!rp) return null;
      return {
        id: moduleId,
        track: 'LOGI',
        trackLabel: 'Workplace & Logistics English',
        title: `Roleplay: ${rp.title}`,
        titleAr: rp.titleAr,
        rules: rp.turns.map((t, i) => {
          const best = t.choices.find((c) => c.best) || t.choices[0];
          return { title: `Turn ${i + 1}: ${t.speaker}`, formula: t.lineEn, good: best.en, bad: '', ar: best.feedbackAr };
        }),
        fixes: [],
        picks: rp.turns.map((t) => {
          const best = t.choices.find((c) => c.best) || t.choices[0];
          return { stem: `${t.speaker}: "${t.lineEn}"`, options: t.choices.map((c) => c.en), answer: best.en, why: best.feedbackEn };
        }),
        builds: [],
        mcqs: [],
        transferPrompt: `Write a short 4-line email or phone script for "${rp.title}" using at least 2 polite workplace phrases.`
      };
    }
    const unitId = moduleId.replace('logi_', '');
    const u = logi.LOGI_UNITS.find((x) => x.id === unitId);
    if (!u) return null;
    const pairs = (u.questions || []).filter((q) => q.type === 'pair_match').flatMap((q) => q.pairs || []);
    const sents = (u.questions || []).filter((q) => q.type === 'sentence_builder');
    const mcqs = (u.questions || []).filter((q) => q.type === 'multiple_choice' || q.type === 'listening_choice');
    return {
      id: moduleId,
      track: 'LOGI',
      trackLabel: 'Workplace & Logistics English',
      title: `LogiBridge: ${u.title}`,
      titleAr: u.description,
      rules: pairs.slice(0, 6).map((p) => ({ title: p.left, formula: p.right, good: '', bad: '', ar: p.right })),
      fixes: [],
      picks: mcqs.slice(0, 3).map((q) => ({
        stem: q.hiddenTranscript ? `(Speaking/Listening) "${q.hiddenTranscript}"` : q.prompt,
        options: q.options || [],
        answer: q.correctAnswer,
        why: q.explanation || ''
      })),
      builds: sents.slice(0, 2).map((s) => ({
        target: (s.correctOrder || []).join(' '),
        trap: '',
        why: s.explanation || ''
      })),
      mcqs: [],
      transferPrompt: `Write a short 3–4 sentence Saudi logistics update (port, warehouse, or delivery) using at least 3 key terms from "${u.title}".`
    };
  }

  if (moduleId.startsWith('ielts_') && ielts) {
    const d = ielts.IELTS_DATA;
    const labelMap = {
      ielts_listening: 'IELTS Listening Precision',
      ielts_reading: 'IELTS Reading (T/F/NG)',
      ielts_speaking: 'IELTS Speaking Part 2',
      ielts_writing: 'IELTS Writing Task 2 Lab',
      ielts_traps: 'IELTS 6 High-Cost Traps'
    };
    return {
      id: moduleId,
      track: 'IELTS',
      trackLabel: 'Academic & Exam English (IELTS)',
      title: labelMap[moduleId] || 'IELTS Study Module',
      titleAr: d.skillHintsAr[moduleId.replace('ielts_', '')] || d.overviewAr,
      rules: (d.grammarFormulas || []).slice(0, 3).map((g) => ({ title: g.title, formula: '', good: g.example, bad: '', ar: '' })),
      fixes: Object.entries(d.weakWordsMap || {}).slice(0, 4).map(([w, repl]) => ({
        wrong: `Avoid weak word: "${w}"`,
        right: `Upgrade to: ${Array.isArray(repl) ? repl[0] : repl}`,
        why: 'More formal academic tone raises Lexical Resource score.'
      })),
      picks:
        moduleId === 'ielts_listening'
          ? (d.listeningDrills || []).map((l) => ({ stem: l.prompt, options: [l.rule], answer: (l.accepted || []).join(' / '), why: l.explanation }))
          : moduleId === 'ielts_reading'
          ? (d.readingDrillItems || []).map((r) => ({ stem: r.statement, options: ['TRUE', 'FALSE', 'NOT GIVEN'], answer: r.answer, why: r.why }))
          : (d.quizQuestions || []).slice(0, 4).map((q) => ({ stem: q.q, options: q.options, answer: q.options[q.answer], why: q.explanation })),
      builds: [],
      mcqs: [],
      transferPrompt:
        moduleId === 'ielts_speaking'
          ? `Write a 6-sentence speaking plan for: "${(d.cueCards?.[0]?.title) || 'Describe a useful skill you learned.'}"`
          : `Write one strong Task 2 body paragraph (70–90 words) using 2 academic linkers (e.g., However, Consequently, Furthermore).`
    };
  }
  return null;
}

export function getAllWorksheetModuleOptions() {
  const step = getStepData();
  const logi = getLogiData();
  const opts = [];
  if (step) {
    for (const u of step.STEP_UNITS) opts.push({ id: u.id, label: `STEP ${u.num}: ${u.title}`, track: 'STEP' });
  }
  if (logi) {
    for (const u of logi.LOGI_UNITS) opts.push({ id: `logi_${u.id}`, label: `LogiBridge: ${u.title}`, track: 'LOGI' });
    for (const r of logi.LOGI_ROLEPLAYS) opts.push({ id: `logi_rp_${r.id}`, label: `Roleplay: ${r.title}`, track: 'LOGI' });
  }
  opts.push(
    { id: 'ielts_listening', label: 'IELTS: Listening Precision', track: 'IELTS' },
    { id: 'ielts_reading', label: 'IELTS: Reading T/F/NG', track: 'IELTS' },
    { id: 'ielts_speaking', label: 'IELTS: Speaking Part 2', track: 'IELTS' },
    { id: 'ielts_writing', label: 'IELTS: Writing Task 2', track: 'IELTS' },
    { id: 'ielts_traps', label: 'IELTS: 6 Exam Traps', track: 'IELTS' }
  );
  return opts;
}

function collectStudentMissedForModules(studentDoc, moduleIds) {
  const missed = [];
  const mods = studentDoc?.modules || {};
  for (const id of moduleIds) {
    const m = mods[id];
    if (m && Array.isArray(m.missedItems)) {
      for (const item of m.missedItems) {
        if (item && !missed.includes(item)) missed.push(item);
      }
    }
  }
  return missed.slice(0, 10);
}

export function buildWorksheetHtml(studentDoc, moduleIds = [], customNote = '') {
  const metas = moduleIds.map(getModuleMetaForWorksheet).filter(Boolean);
  const name = studentDoc?.displayName || '___________________________';
  const tid = studentDoc?.traineeId || '______________';
  const cohort = studentDoc?.cohortName || '__________';
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const missed = collectStudentMissedForModules(studentDoc, moduleIds);

  const rulesRows = metas
    .flatMap((m) => m.rules.slice(0, 3).map((r) => ({ ...r, mod: m.title })))
    .slice(0, 8);
  const fixItems = metas.flatMap((m) => m.fixes).slice(0, 5);
  const pickItems = metas.flatMap((m) => m.picks).slice(0, 5);
  const buildItems = metas.flatMap((m) => m.builds).slice(0, 3);
  const transferPrompts = metas.map((m) => m.transferPrompt).slice(0, 2);

  return `
    <div id="extraPrintSheet" class="ws-sheet">
      <div class="ws-header">
        <div>
          <div class="ws-brand">Saudi Logistics Academy — Extra Study Written Worksheet</div>
          <div class="ws-title">${esc(metas.map((m) => m.title).join(' • ') || 'Targeted English Practice')}</div>
        </div>
        <div class="ws-score-box">Score<br><strong>___ / 20</strong></div>
      </div>

      <table class="ws-meta-table">
        <tr>
          <td><strong>Student:</strong> ${esc(name)}</td>
          <td><strong>ID:</strong> ${esc(tid)}</td>
          <td><strong>Cohort:</strong> ${esc(cohort)}</td>
          <td><strong>Date:</strong> ${esc(today)}</td>
        </tr>
      </table>

      ${customNote ? `<div class="ws-note"><strong>Teacher Focus:</strong> ${esc(customNote)}</div>` : ''}

      ${
        missed.length
          ? `<div class="ws-section">
              <h3 class="ws-h3">Focus Points From Your Online Practice</h3>
              <ul class="ws-list">
                ${missed.slice(0, 5).map((item) => `<li>${esc(String(item).slice(0, 140))}</li>`).join('')}
              </ul>
            </div>`
          : ''
      }

      ${
        rulesRows.length
          ? `<div class="ws-section">
              <h3 class="ws-h3">Part 1: Target Rules &amp; Key Vocabulary (Review First)</h3>
              <table class="ws-table">
                <thead>
                  <tr><th>Point / Term</th><th>Pattern / Meaning</th><th>Correct Example</th></tr>
                </thead>
                <tbody>
                  ${rulesRows
                    .map(
                      (r) => `
                    <tr>
                      <td><strong>${esc(r.title)}</strong></td>
                      <td>${esc(r.formula || '—')}</td>
                      <td>${esc(r.good || '—')}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
          : ''
      }

      ${
        fixItems.length
          ? `<div class="ws-section">
              <h3 class="ws-h3">Part 2: Spot &amp; Fix the Mistake (Rewrite Correctly)</h3>
              ${fixItems
                .map(
                  (fx, idx) => `
                <div class="ws-item">
                  <div><strong>${idx + 1}.</strong> ${esc(fx.wrong)}</div>
                  <div class="ws-line"></div>
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }

      ${
        pickItems.length
          ? `<div class="ws-section">
              <h3 class="ws-h3">Part ${fixItems.length ? 3 : 2}: Choose or Write the Best Answer</h3>
              ${pickItems
                .map(
                  (pk, idx) => `
                <div class="ws-item">
                  <div><strong>${idx + 1}.</strong> ${esc(pk.stem)}</div>
                  ${pk.options?.length ? `<div class="ws-opts">${pk.options.map((o, i) => `(${String.fromCharCode(65 + i)}) ${esc(o)}`).join(' &nbsp;&nbsp; ')}</div>` : ''}
                  <div class="ws-line"></div>
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }

      ${
        buildItems.length
          ? `<div class="ws-section">
              <h3 class="ws-h3">Part ${fixItems.length ? 4 : 3}: Rearrange Into a Correct Sentence</h3>
              ${buildItems
                .map((b, idx) => {
                  const words = b.target.split(/\s+/).filter(Boolean);
                  const scrambled = [...words].reverse().join(' / ');
                  return `
                  <div class="ws-item">
                    <div><strong>${idx + 1}.</strong> ${esc(scrambled)}</div>
                    <div class="ws-line"></div>
                  </div>`;
                })
                .join('')}
            </div>`
          : ''
      }

      <div class="ws-section">
        <h3 class="ws-h3">Final Part: Your Own Written Practice</h3>
        ${(transferPrompts.length ? transferPrompts : ['Write 3–4 clear sentences about your daily logistics or study work using today’s target English.'])
          .map((tp) => `<p class="ws-prompt">${esc(tp)}</p>`)
          .join('')}
        <div class="ws-line"></div>
        <div class="ws-line"></div>
        <div class="ws-line"></div>
        <div class="ws-line"></div>
        <div class="ws-line"></div>
      </div>

      <div class="ws-footer">
        Self-Check before handing in: &nbsp; &#9744; Subject + verb clear &nbsp;&nbsp; &#9744; Correct spelling &nbsp;&nbsp; &#9744; Capital letter &amp; period
      </div>
    </div>
  `;
}

export function buildTeacherGuideHtml(studentDoc, moduleIds = [], customNote = '') {
  const metas = moduleIds.map(getModuleMetaForWorksheet).filter(Boolean);
  const name = studentDoc?.displayName || 'Student';
  const tid = studentDoc?.traineeId || '—';
  const cohort = studentDoc?.cohortName || '—';
  const mods = studentDoc?.modules || {};
  const today = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  const missed = collectStudentMissedForModules(studentDoc, moduleIds);

  const fixItems = metas.flatMap((m) => m.fixes).slice(0, 5);
  const pickItems = metas.flatMap((m) => m.picks).slice(0, 5);
  const buildItems = metas.flatMap((m) => m.builds).slice(0, 3);
  const arNotes = metas.flatMap((m) => m.rules.slice(0, 3).map((r) => ({ title: r.title, ar: r.ar }))).filter((x) => x.ar);

  const diagRows = moduleIds
    .map((id) => {
      const m = mods[id];
      const meta = getModuleMetaForWorksheet(id);
      if (!meta) return '';
      return `<tr>
        <td><strong>${esc(meta.title)}</strong></td>
        <td>${m ? `${m.bestScore ?? 0}%` : 'Not tried yet'}</td>
        <td>${m ? m.attempts || 1 : 0}</td>
        <td>${m?.missedItems?.length ? esc(m.missedItems.slice(0, 2).join('; ')) : 'None recorded'}</td>
      </tr>`;
    })
    .join('');

  return `
    <div id="extraPrintSheet" class="ws-sheet">
      <div class="ws-header">
        <div>
          <div class="ws-brand">TEACHER ONLY — 1-on-1 Private Lesson Guide &amp; Answer Key</div>
          <div class="ws-title">${esc(name)} (${esc(tid)}) &bull; ${esc(cohort)}</div>
        </div>
        <div class="ws-score-box">Date<br><strong>${esc(today)}</strong></div>
      </div>

      ${customNote ? `<div class="ws-note"><strong>Lesson Goal:</strong> ${esc(customNote)}</div>` : ''}

      <div class="ws-section">
        <h3 class="ws-h3">1. Diagnostic Snapshot (Online Activity)</h3>
        <table class="ws-table">
          <thead>
            <tr><th>Module</th><th>Best Score</th><th>Attempts</th><th>Recorded Weak Points</th></tr>
          </thead>
          <tbody>${diagRows || '<tr><td colspan="4">No modules selected.</td></tr>'}</tbody>
        </table>
      </div>

      <div class="ws-section">
        <h3 class="ws-h3">2. 20-Minute 1-on-1 Private Lesson Plan</h3>
        <table class="ws-table">
          <thead><tr><th>Time</th><th>Step</th><th>Teacher Action</th></tr></thead>
          <tbody>
            <tr><td><strong>0–4 min</strong></td><td>Warm-Up Check</td><td>Ask the student to explain in their own words what caused the mistake(s) listed above.</td></tr>
            <tr><td><strong>4–10 min</strong></td><td>Mini Board Lesson</td><td>Contrast the wrong habit vs. the correct pattern using 2 short Saudi logistics examples.</td></tr>
            <tr><td><strong>10–16 min</strong></td><td>Guided Worksheet</td><td>Student completes Parts 2–3 on paper aloud (ask "Why did you pick that?").</td></tr>
            <tr><td><strong>16–20 min</strong></td><td>Written Transfer</td><td>Student writes the Final Part sentences, self-checks, and gets 1 next online module target.</td></tr>
          </tbody>
        </table>
      </div>

      ${
        arNotes.length
          ? `<div class="ws-section">
              <h3 class="ws-h3">3. Common Arabic L1 Traps &amp; Quick Explanations</h3>
              <ul class="ws-list">
                ${arNotes.slice(0, 6).map((n) => `<li><strong>${esc(n.title)}:</strong> <span dir="rtl">${esc(n.ar)}</span></li>`).join('')}
              </ul>
            </div>`
          : ''
      }

      <div class="ws-section">
        <h3 class="ws-h3">4. Complete Worksheet Answer Key</h3>
        ${
          fixItems.length
            ? `<div><strong>Spot &amp; Fix:</strong></div><ul class="ws-list">${fixItems
                .map((fx, i) => `<li><strong>${i + 1}.</strong> ${esc(fx.right)} <em>(${esc(fx.why || '')})</em></li>`)
                .join('')}</ul>`
            : ''
        }
        ${
          pickItems.length
            ? `<div style="margin-top:8px;"><strong>Choose / Write:</strong></div><ul class="ws-list">${pickItems
                .map((pk, i) => `<li><strong>${i + 1}.</strong> ${esc(pk.answer)} <em>(${esc((pk.why || '').slice(0, 120))})</em></li>`)
                .join('')}</ul>`
            : ''
        }
        ${
          buildItems.length
            ? `<div style="margin-top:8px;"><strong>Rearrange Sentences:</strong></div><ul class="ws-list">${buildItems
                .map((b, i) => `<li><strong>${i + 1}.</strong> ${esc(b.target)}</li>`)
                .join('')}</ul>`
            : ''
        }
      </div>

      ${
        missed.length
          ? `<div class="ws-section">
              <h3 class="ws-h3">5. Priority Missed Items to Re-Test Next Week</h3>
              <ul class="ws-list">${missed.slice(0, 6).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
            </div>`
          : ''
      }
    </div>
  `;
}

// ============================================================================
// Helper: Progress Badges
// ============================================================================
function getModProgress(state, moduleId) {
  return state.extraStudyProfile?.modules?.[moduleId] || null;
}

function renderProgressSummaryStrip(state) {
  const mods = state.extraStudyProfile?.modules || {};
  const entries = Object.values(mods);
  const completed = entries.filter((m) => m?.completed).length;
  const avg = entries.length ? Math.round(entries.reduce((s, m) => s + Number(m?.bestScore || 0), 0) / entries.length) : 0;
  const paper = Array.isArray(state.extraStudyProfile?.paperWork) ? state.extraStudyProfile.paperWork : [];
  const pendingPaper = paper.filter((p) => p.status !== 'checked');

  return `
    <div class="grid-4" style="margin-top:12px;">
      <div class="mini-card" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.22);color:#fff;">
        <div style="font-size:0.74rem;color:#BAE6FD;font-weight:700;">COMPLETED MODULES</div>
        <div style="font-size:1.3rem;font-weight:900;">${completed}</div>
      </div>
      <div class="mini-card" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.22);color:#fff;">
        <div style="font-size:0.74rem;color:#BAE6FD;font-weight:700;">AVERAGE SCORE</div>
        <div style="font-size:1.3rem;font-weight:900;">${entries.length ? `${avg}%` : '—'}</div>
      </div>
      <div class="mini-card" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.22);color:#fff;">
        <div style="font-size:0.74rem;color:#BAE6FD;font-weight:700;">TOTAL ATTEMPTS</div>
        <div style="font-size:1.3rem;font-weight:900;">${state.extraStudyProfile?.totalAttempts || 0}</div>
      </div>
      <div class="mini-card" style="background:rgba(255,255,255,0.12);border-color:rgba(255,255,255,0.22);color:#fff;">
        <div style="font-size:0.74rem;color:#BAE6FD;font-weight:700;">ASSIGNED PAPER WORK</div>
        <div style="font-size:1.3rem;font-weight:900;">${pendingPaper.length}</div>
      </div>
    </div>
    ${
      pendingPaper.length
        ? `<div style="margin-top:10px;padding:10px 12px;border-radius:10px;background:rgba(251,191,36,0.18);border:1px solid rgba(251,191,36,0.45);font-size:0.86rem;color:#FEF3C7;">
            <strong>📝 Paper Work Assigned by Your Teacher:</strong>
            ${pendingPaper.map((p) => `<div style="margin-top:3px;">• ${esc(p.title || 'Written Worksheet')} ${p.note ? `— ${esc(p.note)}` : ''}</div>`).join('')}
          </div>`
        : ''
    }
  `;
}

// ============================================================================
// TRACK 1: STEP GRAMMAR (30 Self-Study Units + Rich Arabic Explanations)
// ============================================================================
function renderStepTrackHtml(state) {
  const step = getStepData();
  if (!step) return `<div class="card">Loading STEP Grammar...</div>`;
  const showAr = state.extraShowAr !== false;
  const unitNum = Number(state.extraStepUnit || 0);

  // Unit Picker Grid
  if (!unitNum) {
    const groups = ['Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'Unit 5'];
    return `
      <div class="card accent-cyan">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <div>
            <h2 style="margin:0;font-size:1.15rem;">📐 General &amp; STEP Grammar English (30 Self-Study Units)</h2>
            <div style="font-size:0.86rem;color:var(--muted);">Study clear Arabic explanations first, then complete 5 quick practice steps.</div>
          </div>
          <button type="button" class="btn ${showAr ? 'ok' : 'ghost'}" style="padding:6px 12px;font-size:0.84rem;" onclick="window.AIS.toggleExtraAr()">
            🌐 شرح بالعربية: ${showAr ? 'ON' : 'OFF'}
          </button>
        </div>
        ${
          showAr
            ? `<div class="extra-ar-box">
                <strong>طريقة المذاكرة الذاتية:</strong> اختر الوحدة، اقرأ القواعد الأربع والشرح العربي أولاً، ثم حل التمارين بالترتيب (تصنيف ← اختيار سريع ← بناء جملة ← تصحيح أخطاء ← سؤال STEP). يتم حفظ درجتك تلقائياً لمساعدتك ومساعدة معلمك.
              </div>`
            : ''
        }
      </div>
      ${groups
        .map((g) => {
          const units = step.STEP_UNITS.filter((u) => u.group === g);
          if (!units.length) return '';
          return `
            <div class="card" style="padding:14px 16px;">
              <h3 style="margin:0 0 10px;font-size:1rem;color:var(--navy);">${esc(g)} (${units.length} units)</h3>
              <div class="grid-2" style="gap:10px;">
                ${units
                  .map((u) => {
                    const p = getModProgress(state, u.id);
                    const done = !!p?.completed;
                    return `
                      <button type="button" class="extra-unit-card ${done ? 'is-done' : ''}" onclick="window.AIS.openExtraStepUnit(${u.num})">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;width:100%;">
                          <span class="badge ${done ? 'badge-ok' : 'badge-info'}">${done ? '✓ ' : ''}Unit ${u.num}</span>
                          ${p ? `<span class="badge badge-purple">Best: ${p.bestScore || 0}%</span>` : `<span style="font-size:0.75rem;color:var(--muted);">${u.ruleCount} rules</span>`}
                        </div>
                        <div style="font-weight:800;font-size:0.94rem;color:var(--ink);text-align:left;margin-top:4px;">${esc(u.title)}</div>
                        ${showAr ? `<div dir="rtl" style="font-size:0.84rem;color:var(--cyan);text-align:right;width:100%;margin-top:2px;">${esc(u.titleAr)}</div>` : ''}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `;
        })
        .join('')}
    `;
  }

  // Active STEP Unit Workspace
  const unit = step.STEP_UNITS.find((u) => u.num === unitNum) || step.STEP_UNITS[0];
  const bank = step.STEP_BANKS[unit.num];
  const stage = state.extraStepStage || 'RULES';
  const ui = state.extraStepState || {};
  const rulesOpen = !!state.extraStepCheatOpen;

  const stages = [
    ['RULES', '1. 📖 Rules (شرح)'],
    ['GATE', '2. 🧭 Gate Sort'],
    ['PICKS', '3. ⚡ Quick Pick'],
    ['BUILDS', '4. 🧱 Build'],
    ['FIXES', '5. 🔧 Fix & Check']
  ];

  const rulesHtml = `
    ${
      showAr
        ? `<div class="extra-ar-box" style="margin-bottom:12px;">
            <strong>ملخص الوحدة بالعربية:</strong> ${esc(unit.arabicSummary)}
          </div>`
        : ''
    }
    <div class="grid-2" style="gap:10px;">
      ${(bank.rules || [])
        .map(
          (r) => `
        <div class="extra-rule-card">
          <div style="font-weight:800;color:var(--navy);font-size:0.94rem;">${esc(r[0])}</div>
          <div class="extra-formula">${esc(r[1])}</div>
          <div style="font-size:0.86rem;margin-top:6px;"><span style="color:#065F46;font-weight:800;">✓</span> ${esc(r[2])}</div>
          ${r[3] ? `<div style="font-size:0.84rem;color:#991B1B;"><span style="font-weight:800;">✗</span> ${esc(r[3])}</div>` : ''}
          ${showAr && r[4] ? `<div class="extra-ar-inline" dir="rtl">💡 ${esc(r[4])}</div>` : ''}
        </div>`
        )
        .join('')}
    </div>
    <div style="margin-top:14px;display:flex;justify-content:flex-end;">
      <button type="button" class="btn cyan" onclick="window.AIS.setExtraStepStage('GATE')">Start Practice: Gate Sort →</button>
    </div>
  `;

  let stageBody = rulesHtml;
  if (stage === 'GATE') {
    const [labelA, labelB, items] = bank.gate || ['A', 'B', []];
    stageBody = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="badge badge-info">A: ${esc(labelA)}</span>
        <span class="badge badge-purple">B: ${esc(labelB)}</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        ${items
          .map((it, idx) => {
            const key = `gate_${unit.num}_${idx}`;
            const picked = ui[key];
            const isRight = picked === it[2];
            return `
            <div class="extra-drill-row">
              <div>
                <strong>${esc(it[0])}</strong>
                ${showAr && it[1] ? `<span dir="rtl" style="margin-left:8px;font-size:0.84rem;color:var(--muted);">(${esc(it[1])})</span>` : ''}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
                <button type="button" class="btn ${picked === 'A' ? (isRight ? 'ok' : 'err') : 'ghost'}" style="padding:5px 10px;font-size:0.82rem;" onclick="window.AIS.answerStepGate(${unit.num}, ${idx}, 'A')">A: ${esc(labelA)}</button>
                <button type="button" class="btn ${picked === 'B' ? (isRight ? 'ok' : 'err') : 'ghost'}" style="padding:5px 10px;font-size:0.82rem;" onclick="window.AIS.answerStepGate(${unit.num}, ${idx}, 'B')">B: ${esc(labelB)}</button>
              </div>
              ${
                picked
                  ? `<div style="margin-top:6px;font-size:0.84rem;font-weight:700;color:${isRight ? '#065F46' : '#991B1B'};">
                      ${isRight ? '✓ Correct!' : '✗ Not quite.'} ${esc(it[3] || '')}
                      ${showAr && !isRight && bank.rules?.[idx % bank.rules.length]?.[4] ? `<div dir="rtl" class="extra-ar-inline">💡 ${esc(bank.rules[idx % bank.rules.length][4])}</div>` : ''}
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>
      <div style="margin-top:14px;display:flex;justify-content:space-between;">
        <button type="button" class="btn ghost" onclick="window.AIS.setExtraStepStage('RULES')">← Rules</button>
        <button type="button" class="btn cyan" onclick="window.AIS.setExtraStepStage('PICKS')">Next: Quick Pick →</button>
      </div>
    `;
  } else if (stage === 'PICKS') {
    stageBody = `
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${(bank.picks || [])
          .map((p, idx) => {
            const key = `pick_${unit.num}_${idx}`;
            const picked = ui[key];
            const isRight = picked === p[3];
            return `
            <div class="extra-drill-row">
              <div style="font-size:0.76rem;color:var(--muted);font-weight:700;">${esc(p[5] || `Item ${idx + 1}`)}</div>
              <div style="font-size:0.95rem;margin-top:2px;">
                <strong>${esc(p[0])}</strong>
                <span class="extra-blank">${esc(picked || '______')}</span>
                <strong>${esc(p[1])}</strong>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                ${(p[2] || [])
                  .map(
                    (opt) => `
                  <button type="button" class="btn ${picked === opt ? (isRight ? 'ok' : 'err') : 'ghost'}" style="padding:5px 12px;font-size:0.84rem;" onclick="window.AIS.answerStepPick(${unit.num}, ${idx}, '${esc(opt).replace(/'/g, '&#39;')}')">
                    ${esc(opt)}
                  </button>`
                  )
                  .join('')}
              </div>
              ${
                picked
                  ? `<div style="margin-top:6px;font-size:0.84rem;font-weight:700;color:${isRight ? '#065F46' : '#991B1B'};">
                      ${isRight ? '✓ Correct!' : `✗ Answer: ${esc(p[3])}.`} ${esc(p[4] || '')}
                      ${showAr && !isRight && bank.rules?.[idx % bank.rules.length]?.[4] ? `<div dir="rtl" class="extra-ar-inline">💡 ${esc(bank.rules[idx % bank.rules.length][4])}</div>` : ''}
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>
      <div style="margin-top:14px;display:flex;justify-content:space-between;">
        <button type="button" class="btn ghost" onclick="window.AIS.setExtraStepStage('GATE')">← Gate Sort</button>
        <button type="button" class="btn cyan" onclick="window.AIS.setExtraStepStage('BUILDS')">Next: Sentence Builder →</button>
      </div>
    `;
  } else if (stage === 'BUILDS') {
    stageBody = `
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${(bank.builds || [])
          .map((b, idx) => {
            const targetWords = String(b[0]).split(/\s+/).filter(Boolean);
            const traps = Array.isArray(b[1]) ? b[1] : [];
            const key = `build_${unit.num}_${idx}`;
            const cur = ui[key] || [];
            const checked = ui[`build_chk_${unit.num}_${idx}`];
            const isRight = checked && cur.join(' ') === targetWords.join(' ');
            // Deterministic shuffle per index
            const pool = [...targetWords, ...traps].sort((a, c) => ((a.charCodeAt(0) + idx * 7) % 19) - ((c.charCodeAt(0) + idx * 7) % 19));
            return `
            <div class="extra-drill-row">
              <div style="font-size:0.84rem;color:var(--muted);margin-bottom:6px;">
                Tap the words in order. <strong>Careful:</strong> leave out the trap word(s)!
              </div>
              <div class="extra-build-slot">
                ${cur.length ? cur.map((w, wi) => `<button type="button" class="word-tile picked" onclick="window.AIS.removeStepBuildWord(${unit.num}, ${idx}, ${wi})">${esc(w)}</button>`).join('') : '<span style="color:var(--muted);font-size:0.84rem;">Your sentence appears here...</span>'}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
                ${pool
                  .map((w) => `<button type="button" class="word-tile" onclick="window.AIS.addStepBuildWord(${unit.num}, ${idx}, '${esc(w).replace(/'/g, '&#39;')}')">${esc(w)}</button>`)
                  .join('')}
              </div>
              <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
                <button type="button" class="btn cyan" style="padding:5px 12px;font-size:0.82rem;" onclick="window.AIS.checkStepBuild(${unit.num}, ${idx})">Check Sentence</button>
                <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.82rem;" onclick="window.AIS.clearStepBuild(${unit.num}, ${idx})">Clear</button>
              </div>
              ${
                checked
                  ? `<div style="margin-top:6px;font-size:0.84rem;font-weight:700;color:${isRight ? '#065F46' : '#991B1B'};">
                      ${isRight ? '✓ Exact match!' : `✗ Target: "${esc(targetWords.join(' '))}"`} — ${esc(b[2] || '')}
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>
      <div style="margin-top:14px;display:flex;justify-content:space-between;">
        <button type="button" class="btn ghost" onclick="window.AIS.setExtraStepStage('PICKS')">← Quick Pick</button>
        <button type="button" class="btn cyan" onclick="window.AIS.setExtraStepStage('FIXES')">Next: Fix &amp; STEP Check →</button>
      </div>
    `;
  } else if (stage === 'FIXES') {
    stageBody = `
      <h3 style="margin:0 0 8px;font-size:1rem;">🔧 Part A: Spot &amp; Fix the Mistake</h3>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">
        ${(bank.fixes || [])
          .map((fx, idx) => {
            const shown = !!ui[`fix_rev_${unit.num}_${idx}`];
            const val = ui[`fix_val_${unit.num}_${idx}`] || '';
            return `
            <div class="extra-drill-row">
              <div style="color:#991B1B;font-weight:700;font-size:0.9rem;">✗ ${esc(fx[0])}</div>
              <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;">
                <input type="text" class="input" style="flex:1;min-width:200px;padding:7px 10px;" placeholder="Type the corrected sentence..." value="${esc(val)}" oninput="window.AIS.setStepFixInput(${unit.num}, ${idx}, this.value)" />
                <button type="button" class="btn ghost" style="padding:6px 10px;font-size:0.82rem;" onclick="window.AIS.revealStepFix(${unit.num}, ${idx})">${shown ? 'Hide' : 'Show Answer'}</button>
              </div>
              ${
                shown
                  ? `<div style="margin-top:6px;font-size:0.84rem;color:#065F46;font-weight:700;">
                      ✓ ${esc(fx[1])} — <span style="color:var(--muted);font-weight:600;">${esc(fx[3] || '')}</span>
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>

      <h3 style="margin:0 0 8px;font-size:1rem;">📝 Part B: STEP Exam Check (Graded)</h3>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${(bank.mcqs || [])
          .map((m, idx) => {
            const picked = ui[`mcq_${unit.num}_${idx}`];
            const isRight = picked === m[2];
            return `
            <div class="extra-drill-row">
              <div style="font-weight:800;font-size:0.92rem;margin-bottom:6px;">${idx + 1}. ${esc(m[0])}</div>
              <div style="display:flex;flex-direction:column;gap:5px;">
                ${(m[1] || [])
                  .map(
                    (opt, oi) => `
                  <button type="button" class="btn ${picked === oi ? (isRight ? 'ok' : 'err') : 'ghost'}" style="justify-content:flex-start;text-align:left;padding:7px 12px;font-size:0.86rem;" onclick="window.AIS.answerStepMcq(${unit.num}, ${idx}, ${oi})">
                    <strong>${String.fromCharCode(65 + oi)}.</strong>&nbsp;${esc(opt)}
                  </button>`
                  )
                  .join('')}
              </div>
              ${
                picked !== undefined
                  ? `<div style="margin-top:6px;font-size:0.84rem;font-weight:700;color:${isRight ? '#065F46' : '#991B1B'};">
                      ${isRight ? '✓ Correct!' : `✗ Correct answer: ${String.fromCharCode(65 + m[2])}.`} ${esc(m[3] || '')}
                      ${showAr && !isRight && bank.rules?.[idx % bank.rules.length]?.[4] ? `<div dir="rtl" class="extra-ar-inline">💡 ${esc(bank.rules[idx % bank.rules.length][4])}</div>` : ''}
                    </div>`
                  : ''
              }
            </div>`;
          })
          .join('')}
      </div>

      <div style="margin-top:16px;padding:12px;border-radius:12px;background:#F0FDF4;border:1.5px solid #86EFAC;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <strong style="color:#065F46;">Finished Unit ${unit.num}?</strong>
          <div style="font-size:0.84rem;color:var(--muted);">Save your score and missed points so your teacher can help you if needed.</div>
        </div>
        <button type="button" class="btn ok" onclick="window.AIS.saveExtraStepUnit(${unit.num})">💾 Save Unit Progress</button>
      </div>
    `;
  }

  return `
    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <div style="font-size:0.78rem;color:var(--muted);font-weight:800;">${esc(unit.group)} &bull; UNIT ${unit.num} OF 30</div>
          <h2 style="margin:2px 0;font-size:1.2rem;">${esc(unit.title)}</h2>
          ${showAr ? `<div dir="rtl" style="color:var(--cyan);font-weight:700;font-size:0.95rem;">${esc(unit.titleAr)}</div>` : ''}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleExtraStepCheat()">📖 Rule Sheet</button>
          <button type="button" class="btn ${showAr ? 'ok' : 'ghost'}" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleExtraAr()">🌐 عربي: ${showAr ? 'ON' : 'OFF'}</button>
          <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.openExtraStepUnit(0)">← All 30 Units</button>
        </div>
      </div>

      ${
        rulesOpen
          ? `<div class="extra-ar-box" style="margin-top:10px;direction:ltr;text-align:left;">
              ${(bank.rules || []).map((r) => `<div style="margin-bottom:4px;"><strong>${esc(r[0])}:</strong> <code>${esc(r[1])}</code> ${showAr && r[4] ? `<span dir="rtl" style="color:#0369A1;"> — ${esc(r[4])}</span>` : ''}</div>`).join('')}
            </div>`
          : ''
      }

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px;">
        ${stages.map(([id, label]) => `<button type="button" class="track-pill ${stage === id ? 'active' : ''}" onclick="window.AIS.setExtraStepStage('${id}')">${label}</button>`).join('')}
      </div>
    </div>

    <div class="card">
      ${stageBody}
    </div>
  `;
}

// ============================================================================
// TRACK 2: LOGIBRIDGE (Workplace & Logistics English — 16 Units + Offline Roleplay)
// ============================================================================
function renderLogiTrackHtml(state) {
  const logi = getLogiData();
  if (!logi) return `<div class="card">Loading Logistics English...</div>`;
  const sub = state.extraLogiSub || 'UNITS';
  const showAr = state.extraShowAr !== false;
  const activeUnitId = state.extraLogiUnitId || '';

  const subBar = `
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
      <button type="button" class="track-pill ${sub === 'UNITS' ? 'active' : ''}" onclick="window.AIS.setExtraLogiSub('UNITS')">🧭 Units (16)</button>
      <button type="button" class="track-pill ${sub === 'DIALOGUES' ? 'active' : ''}" onclick="window.AIS.setExtraLogiSub('DIALOGUES')">💬 Dialogues</button>
      <button type="button" class="track-pill ${sub === 'ROLEPLAY' ? 'active' : ''}" onclick="window.AIS.setExtraLogiSub('ROLEPLAY')">🎭 Guided Roleplay (Offline)</button>
      <button type="button" class="track-pill ${sub === 'GLOSSARY' ? 'active' : ''}" onclick="window.AIS.setExtraLogiSub('GLOSSARY')">📖 Glossary</button>
    </div>
  `;

  if (sub === 'UNITS' && activeUnitId) {
    const u = logi.LOGI_UNITS.find((x) => x.id === activeUnitId);
    if (!u) return '';
    const qs = u.questions || [];
    const qi = Math.min(state.extraLogiQIdx || 0, Math.max(0, qs.length - 1));
    const q = qs[qi];
    const ui = state.extraLogiState || {};
    const qKey = `${u.id}_${qi}`;
    const answered = ui[`ans_${qKey}`];

    let qHtml = '';
    if (q.type === 'listening_choice' || q.type === 'multiple_choice') {
      const showTrans = !!ui[`tr_${qKey}`];
      qHtml = `
        <div style="font-size:1.02rem;font-weight:800;margin-bottom:10px;">${esc(q.prompt)}</div>
        ${
          q.ttsCue
            ? `<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;align-items:center;">
                <button type="button" class="btn cyan" onclick="window.AIS.speakExtraText('${esc(q.ttsCue).replace(/'/g, '&#39;')}', 1.0)">🔊 Listen 1.0x</button>
                <button type="button" class="btn ghost" onclick="window.AIS.speakExtraText('${esc(q.ttsCue).replace(/'/g, '&#39;')}', 0.8)">🐢 Slow 0.8x</button>
                <button type="button" class="btn ghost" onclick="window.AIS.toggleLogiTranscript('${qKey}')">${showTrans ? 'Hide Text' : '👁 Show Text'}</button>
              </div>
              ${showTrans ? `<div class="extra-ar-box" style="direction:ltr;text-align:left;margin-bottom:10px;">"${esc(q.hiddenTranscript || q.ttsCue)}"</div>` : ''}`
            : ''
        }
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${(q.options || [])
            .map((opt) => {
              const isPick = answered === opt;
              const isOk = opt === q.correctAnswer;
              const cls = answered ? (isOk ? 'ok' : isPick ? 'err' : 'ghost') : 'ghost';
              return `<button type="button" class="btn ${cls}" style="justify-content:flex-start;text-align:left;padding:9px 12px;" onclick="window.AIS.answerLogiChoice('${u.id}', ${qi}, '${esc(opt).replace(/'/g, '&#39;')}')">${esc(opt)}</button>`;
            })
            .join('')}
        </div>
      `;
    } else if (q.type === 'pair_match') {
      const pairs = q.pairs || [];
      const matched = ui[`matched_${qKey}`] || [];
      const pickL = ui[`pickL_${qKey}`] || '';
      qHtml = `
        <div style="font-size:1.02rem;font-weight:800;margin-bottom:10px;">${esc(q.prompt || 'Match English term with Arabic meaning:')}</div>
        <div class="grid-2" style="gap:10px;">
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${pairs
              .map((p) => {
                const done = matched.includes(p.left);
                return `<button type="button" class="btn ${done ? 'ok' : pickL === p.left ? 'cyan' : 'ghost'}" ${done ? 'disabled' : ''} onclick="window.AIS.pickLogiPairLeft('${u.id}', ${qi}, '${esc(p.left).replace(/'/g, '&#39;')}')">${done ? '✓ ' : ''}${esc(p.left)}</button>`;
              })
              .join('')}
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${[...pairs]
              .reverse()
              .map((p) => {
                const done = matched.includes(p.left);
                return `<button type="button" dir="rtl" class="btn ${done ? 'ok' : 'ghost'}" ${done ? 'disabled' : ''} onclick="window.AIS.pickLogiPairRight('${u.id}', ${qi}, '${esc(p.left).replace(/'/g, '&#39;')}')">${done ? '✓ ' : ''}${esc(p.right)}</button>`;
              })
              .join('')}
          </div>
        </div>
      `;
    } else if (q.type === 'sentence_builder') {
      const tiles = ui[`built_${qKey}`] || [];
      const bankWords = [...(q.wordBank || q.correctOrder || [])].sort((a, b) => a.localeCompare(b));
      qHtml = `
        <div style="font-size:1.02rem;font-weight:800;margin-bottom:10px;">${esc(q.prompt || 'Build the sentence in order:')}</div>
        <div class="extra-build-slot">
          ${tiles.length ? tiles.map((w, wi) => `<button type="button" class="word-tile picked" onclick="window.AIS.removeLogiWord('${u.id}', ${qi}, ${wi})">${esc(w)}</button>`).join('') : '<span style="color:var(--muted);font-size:0.84rem;">Tap words below...</span>'}
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          ${bankWords.map((w) => `<button type="button" class="word-tile" onclick="window.AIS.addLogiWord('${u.id}', ${qi}, '${esc(w).replace(/'/g, '&#39;')}')">${esc(w)}</button>`).join('')}
        </div>
        <div style="display:flex;gap:8px;margin-top:10px;">
          <button type="button" class="btn cyan" onclick="window.AIS.checkLogiBuild('${u.id}', ${qi})">Check Sentence</button>
          <button type="button" class="btn ghost" onclick="window.AIS.clearLogiBuild('${u.id}', ${qi})">Clear</button>
        </div>
      `;
    }

    return `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-size:0.78rem;color:var(--muted);font-weight:800;">${esc(u.level)} &bull; QUESTION ${qi + 1} / ${qs.length}</div>
            <h2 style="margin:2px 0;font-size:1.2rem;">${u.emoji} ${esc(u.title)}</h2>
          </div>
          <button type="button" class="btn ghost" onclick="window.AIS.openExtraLogiUnit('')">← All 16 Units</button>
        </div>
      </div>

      <div class="card">
        ${qHtml}
        ${
          answered && q.explanation
            ? `<div class="extra-ar-box" style="margin-top:12px;direction:ltr;text-align:left;">
                <strong>${answered === 'MATCHED_OK' || answered === 'BUILD_OK' || answered === q.correctAnswer ? '✅ Great!' : '💡 Learn:'}</strong> ${esc(q.explanation)}
              </div>`
            : ''
        }
        <div style="display:flex;justify-content:space-between;margin-top:16px;">
          <button type="button" class="btn ghost" ${qi === 0 ? 'disabled' : ''} onclick="window.AIS.setExtraLogiQIdx(${qi - 1})">← Previous</button>
          ${
            qi < qs.length - 1
              ? `<button type="button" class="btn cyan" onclick="window.AIS.setExtraLogiQIdx(${qi + 1})">Next →</button>`
              : `<button type="button" class="btn ok" onclick="window.AIS.saveExtraLogiUnit('${u.id}')">💾 Finish &amp; Save Unit</button>`
          }
        </div>
      </div>
    `;
  }

  let bodyHtml = '';
  if (sub === 'UNITS') {
    bodyHtml = `
      <div class="grid-2" style="gap:10px;">
        ${logi.LOGI_UNITS.map((u) => {
          const p = getModProgress(state, `logi_${u.id}`);
          return `
            <button type="button" class="extra-unit-card ${p?.completed ? 'is-done' : ''}" onclick="window.AIS.openExtraLogiUnit('${u.id}')">
              <div style="display:flex;justify-content:space-between;align-items:center;width:100%;">
                <span class="badge ${p?.completed ? 'badge-ok' : 'badge-purple'}">${p?.completed ? '✓ ' : ''}${esc(u.level)}</span>
                ${p ? `<span class="badge badge-info">${p.bestScore || 0}%</span>` : `<span style="font-size:0.76rem;color:var(--muted);">${(u.questions || []).length} tasks</span>`}
              </div>
              <div style="font-weight:800;font-size:0.98rem;margin-top:4px;color:var(--ink);">${u.emoji} ${esc(u.title)}</div>
              <div style="font-size:0.84rem;color:var(--muted);text-align:left;margin-top:2px;">${esc(u.description)}</div>
            </button>
          `;
        }).join('')}
      </div>
    `;
  } else if (sub === 'DIALOGUES') {
    bodyHtml = logi.LOGI_DIALOGUES.map(
      (d) => `
      <div class="card accent-cyan" style="margin-bottom:12px;">
        <h3 style="margin:0 0 4px;">${d.emoji} ${esc(d.title)}</h3>
        <div style="font-size:0.86rem;color:var(--muted);margin-bottom:10px;">${esc(d.setting)}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${d.lines
            .map(
              (ln) => `
            <div class="extra-drill-row" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
              <div>
                <strong>${esc(ln.speaker)}:</strong> ${esc(ln.english)}
                ${showAr && ln.arabic ? `<div dir="rtl" style="font-size:0.84rem;color:var(--cyan);margin-top:2px;">${esc(ln.arabic)}</div>` : ''}
              </div>
              <button type="button" class="btn ghost" style="padding:4px 10px;font-size:0.8rem;" onclick="window.AIS.speakExtraText('${esc(ln.english).replace(/'/g, '&#39;')}', 0.95)">🔊</button>
            </div>`
            )
            .join('')}
        </div>
      </div>`
    ).join('');
  } else if (sub === 'ROLEPLAY') {
    const rpId = state.extraLogiRpId || logi.LOGI_ROLEPLAYS[0].id;
    const rp = logi.LOGI_ROLEPLAYS.find((r) => r.id === rpId) || logi.LOGI_ROLEPLAYS[0];
    const rpUi = state.extraLogiRpState || {};
    bodyHtml = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        ${logi.LOGI_ROLEPLAYS.map((r) => `<button type="button" class="btn ${r.id === rp.id ? 'purple' : 'ghost'}" onclick="window.AIS.selectExtraLogiRp('${r.id}')">${r.emoji} ${esc(r.title)}</button>`).join('')}
      </div>
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
          <h3 style="margin:0;">${rp.emoji} ${esc(rp.title)}</h3>
          <span class="badge badge-info">${esc(rp.difficulty)} • 100% Offline</span>
        </div>
        <p style="margin:6px 0 4px;font-size:0.88rem;color:var(--muted);">${esc(rp.setting)}</p>
        ${showAr ? `<div dir="rtl" class="extra-ar-inline">${esc(rp.settingAr)}</div>` : ''}
        <div style="display:flex;flex-direction:column;gap:12px;margin-top:12px;">
          ${rp.turns
            .map((t, ti) => {
              const pickIdx = rpUi[`${rp.id}_${ti}`];
              const pickedChoice = pickIdx !== undefined ? t.choices[pickIdx] : null;
              return `
              <div class="extra-drill-row">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <div><strong>Turn ${ti + 1} — ${esc(t.speaker)}:</strong> "${esc(t.lineEn)}"</div>
                  <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.8rem;" onclick="window.AIS.speakExtraText('${esc(t.lineEn).replace(/'/g, '&#39;')}', 0.92)">🔊</button>
                </div>
                ${showAr ? `<div dir="rtl" style="font-size:0.83rem;color:var(--muted);margin-top:2px;">${esc(t.lineAr)}</div>` : ''}
                <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
                  ${t.choices
                    .map((c, ci) => {
                      const cls = pickIdx === ci ? (c.best ? 'ok' : 'err') : 'ghost';
                      return `<button type="button" class="btn ${cls}" style="justify-content:flex-start;text-align:left;padding:7px 11px;font-size:0.86rem;" onclick="window.AIS.answerExtraLogiRp('${rp.id}', ${ti}, ${ci})">
                        ${esc(c.en)}
                      </button>`;
                    })
                    .join('')}
                </div>
                ${
                  pickedChoice
                    ? `<div style="margin-top:6px;font-size:0.84rem;font-weight:700;color:${pickedChoice.best ? '#065F46' : '#991B1B'};">
                        ${pickedChoice.best ? '✓ Best Reply!' : '✗ Try a better workplace reply:'} ${esc(pickedChoice.feedbackEn)}
                        ${showAr ? `<div dir="rtl" class="extra-ar-inline">${esc(pickedChoice.feedbackAr)}</div>` : ''}
                      </div>`
                    : ''
                }
              </div>`;
            })
            .join('')}
        </div>
        <div style="margin-top:12px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn ok" onclick="window.AIS.saveExtraLogiRp('${rp.id}')">💾 Save Roleplay Result</button>
        </div>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="grid-2" style="gap:10px;">
        ${logi.LOGI_GLOSSARY.map(
          (g) => `
          <div class="extra-drill-row">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
              <strong>${esc(g.term)}</strong>
              <span class="badge badge-info">${esc(g.category)}</span>
            </div>
            <div dir="rtl" style="font-size:0.9rem;color:var(--cyan);font-weight:700;margin-top:2px;">${esc(g.arabic)}</div>
            <div style="font-size:0.84rem;color:var(--muted);margin-top:4px;">"${esc(g.example)}"</div>
          </div>`
        ).join('')}
      </div>
    `;
  }

  return `
    <div class="card accent-purple">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <h2 style="margin:0;font-size:1.15rem;">🚢 Workplace &amp; Logistics English (LogiBridge)</h2>
          <div style="font-size:0.86rem;color:var(--muted);">Practical English for ports, warehouses, customs, dispatch, and shift handovers.</div>
        </div>
        <button type="button" class="btn ${showAr ? 'ok' : 'ghost'}" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleExtraAr()">🌐 عربي: ${showAr ? 'ON' : 'OFF'}</button>
      </div>
      ${subBar}
    </div>
    ${bodyHtml}
  `;
}

// ============================================================================
// TRACK 3: IELTS MASTERY LAB (Academic & Exam English + Arabic Study Hints)
// ============================================================================
function renderIeltsTrackHtml(state) {
  const mod = getIeltsData();
  if (!mod) return `<div class="card">Loading IELTS Lab...</div>`;
  const d = mod.IELTS_DATA;
  const sub = state.extraIeltsSub || 'LISTENING';
  const showAr = state.extraShowAr !== false;
  const ui = state.extraIeltsState || {};

  const tabs = [
    ['LISTENING', '🎧 Listening'],
    ['READING', '📖 Reading'],
    ['SPEAKING', '🗣️ Speaking'],
    ['WRITING', '✍️ Writing & Models'],
    ['TRAPS', '🎯 Traps & Band Calc']
  ];

  let bodyHtml = '';
  if (sub === 'LISTENING') {
    bodyHtml = `
      <div class="card accent-cyan">
        <h3 style="margin:0 0 6px;">🎧 Listening Precision Drills</h3>
        ${showAr ? `<div dir="rtl" class="extra-ar-box" style="margin-bottom:10px;">${esc(d.skillHintsAr.listening)}</div>` : ''}
        ${d.listeningDrills
          .map((l, idx) => {
            const val = ui[`list_val_${idx}`] || '';
            const chk = ui[`list_chk_${idx}`];
            const ok = chk && l.accepted.some((a) => a.toLowerCase() === val.trim().toLowerCase());
            return `
            <div class="extra-drill-row" style="margin-bottom:10px;">
              <div class="badge badge-info" style="margin-bottom:4px;">${esc(l.rule)}</div>
              <div style="font-weight:800;margin-bottom:8px;">${esc(l.prompt)}</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                <button type="button" class="btn cyan" style="padding:5px 12px;font-size:0.84rem;" onclick="window.AIS.speakExtraText('${esc(l.audioText).replace(/'/g, '&#39;')}', 1.0)">🔊 Play 1.0x</button>
                <button type="button" class="btn ghost" style="padding:5px 12px;font-size:0.84rem;" onclick="window.AIS.speakExtraText('${esc(l.audioText).replace(/'/g, '&#39;')}', 0.85)">🐢 Slow 0.85x</button>
                <input type="text" class="input" style="flex:1;min-width:160px;padding:6px 10px;" placeholder="Type your answer..." value="${esc(val)}" oninput="window.AIS.setIeltsInput('list_val_${idx}', this.value)" />
                <button type="button" class="btn ok" style="padding:5px 12px;font-size:0.84rem;" onclick="window.AIS.checkIeltsListening(${idx})">Check</button>
              </div>
              ${chk ? `<div style="font-size:0.84rem;font-weight:700;color:${ok ? '#065F46' : '#991B1B'};">${ok ? '✓ Correct!' : '✗ Check again.'} ${esc(l.explanation)}</div>` : ''}
            </div>`;
          })
          .join('')}
        <button type="button" class="btn ok" onclick="window.AIS.saveIeltsModule('ielts_listening')">💾 Save Listening Score</button>
      </div>
    `;
  } else if (sub === 'READING') {
    const p = d.readingPassage;
    const activeEv = ui.read_ev || '';
    bodyHtml = `
      <div class="card accent-cyan">
        <h3 style="margin:0 0 6px;">📖 Reading: True / False / Not Given</h3>
        ${showAr ? `<div dir="rtl" class="extra-ar-box" style="margin-bottom:10px;">${esc(d.skillHintsAr.reading)}</div>` : ''}
        <div style="padding:12px 14px;border-radius:10px;background:#F8FAFC;border:1.5px solid var(--bdr);line-height:1.65;font-size:0.92rem;margin-bottom:12px;">
          <strong>${esc(p.title)}:</strong> ${esc(p.intro)}
          <span class="${activeEv === 'read-ev-0' ? 'extra-ev-hl' : ''}">${esc(p.ev0)}</span>
          However, <span class="${activeEv === 'read-ev-1' ? 'extra-ev-hl' : ''}">${esc(p.ev1)}</span>
          <span class="${activeEv === 'read-ev-2' ? 'extra-ev-hl' : ''}">${esc(p.ev2)}</span>
        </div>
        ${d.readingDrillItems
          .map((r, idx) => {
            const pick = ui[`read_${idx}`];
            const ok = pick === r.answer;
            return `
            <div class="extra-drill-row" style="margin-bottom:8px;">
              <div style="font-weight:700;margin-bottom:6px;">${esc(r.statement)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${['TRUE', 'FALSE', 'NOT GIVEN']
                  .map((opt) => `<button type="button" class="btn ${pick === opt ? (ok ? 'ok' : 'err') : 'ghost'}" style="padding:5px 12px;font-size:0.82rem;" onclick="window.AIS.answerIeltsReading(${idx}, '${opt}', '${esc(r.evId || '')}')">${opt}</button>`)
                  .join('')}
              </div>
              ${pick ? `<div style="margin-top:6px;font-size:0.84rem;font-weight:700;color:${ok ? '#065F46' : '#991B1B'};">${ok ? '✓ Correct!' : `✗ Answer: ${r.answer}.`} ${esc(r.why)}</div>` : ''}
            </div>`;
          })
          .join('')}
        <button type="button" class="btn ok" onclick="window.AIS.saveIeltsModule('ielts_reading')">💾 Save Reading Score</button>
      </div>
    `;
  } else if (sub === 'SPEAKING') {
    const ci = Number(ui.cueIdx || 0) % d.cueCards.length;
    const card = d.cueCards[ci];
    bodyHtml = `
      <div class="card accent-purple">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;">🗣️ Speaking Part 2 Cue Card Practice</h3>
          <button type="button" class="btn ghost" onclick="window.AIS.nextIeltsCueCard()">Next Card →</button>
        </div>
        ${showAr ? `<div dir="rtl" class="extra-ar-box" style="margin:10px 0;">${esc(d.skillHintsAr.speaking)}</div>` : ''}
        <div class="extra-drill-row">
          <div style="font-weight:800;font-size:1.05rem;margin-bottom:6px;">${esc(card.title)}</div>
          <div style="font-size:0.86rem;color:var(--muted);margin-bottom:4px;">You should say:</div>
          <ul style="margin:0 0 10px;padding-left:20px;font-size:0.9rem;">
            ${(card.bullets || []).map((b) => `<li>${esc(b)}</li>`).join('')}
          </ul>
          ${card.part3 ? `<div style="font-size:0.86rem;padding-top:8px;border-top:1px dashed var(--bdr);"><strong>Part 3 Follow-Up:</strong> ${esc(Array.isArray(card.part3) ? card.part3.join(' • ') : card.part3)}</div>` : ''}
        </div>
        <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn cyan" onclick="window.AIS.speakExtraText('${esc(card.title).replace(/'/g, '&#39;')}', 0.92)">🔊 Read Prompt Aloud</button>
          <button type="button" class="btn ok" onclick="window.AIS.saveIeltsModule('ielts_speaking')">✓ Mark Speaking Practice Done</button>
        </div>
      </div>
    `;
  } else if (sub === 'WRITING') {
    const draft = ui.write_draft || '';
    const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
    const paras = draft.trim() ? draft.trim().split(/\n\s*\n/).filter(Boolean).length : 0;
    const lower = draft.toLowerCase();
    const linkersUsed = (d.linkerList || []).filter((l) => lower.includes(String(l).toLowerCase())).length;
    const weakFound = Object.keys(d.weakWordsMap || {}).filter((w) => new RegExp(`\\b${w}\\b`, 'i').test(draft));
    const bandPick = ui.bandPick || '6.5';
    const sample = d.modelBandSamples[bandPick] || d.modelBandSamples['6.5'];

    bodyHtml = `
      <div class="card accent-ok">
        <h3 style="margin:0 0 6px;">✍️ Writing Task 2 Lab &amp; Band Comparison</h3>
        ${showAr ? `<div dir="rtl" class="extra-ar-box" style="margin-bottom:10px;">${esc(d.skillHintsAr.writing)}</div>` : ''}
        <div style="font-weight:800;font-size:0.94rem;margin-bottom:8px;">Prompt: ${esc(d.writingPrompts?.task2?.[0] || '')}</div>
        <textarea class="textarea" style="min-height:140px;font-size:0.92rem;" placeholder="Write your paragraph or essay here to check word count, paragraphs, linkers, and weak words..." oninput="window.AIS.setIeltsInput('write_draft', this.value)">${esc(draft)}</textarea>
        <div class="grid-4" style="margin-top:10px;">
          <div class="mini-card"><strong>Words</strong><div style="font-size:1.15rem;font-weight:900;">${words} / 250</div></div>
          <div class="mini-card"><strong>Paragraphs</strong><div style="font-size:1.15rem;font-weight:900;">${paras}</div></div>
          <div class="mini-card"><strong>Linkers</strong><div style="font-size:1.15rem;font-weight:900;">${linkersUsed}</div></div>
          <div class="mini-card"><strong>Weak Words</strong><div style="font-size:1.15rem;font-weight:900;color:${weakFound.length ? '#991B1B' : '#065F46'};">${weakFound.length}</div></div>
        </div>
        ${weakFound.length ? `<div style="margin-top:8px;font-size:0.84rem;color:#92400E;font-weight:700;">Upgrade tip: try replacing ${weakFound.slice(0, 4).map((w) => `"${w}"`).join(', ')}.</div>` : ''}
        <div style="margin-top:10px;display:flex;justify-content:flex-end;">
          <button type="button" class="btn ok" onclick="window.AIS.saveIeltsModule('ielts_writing')">💾 Save Writing Draft Check</button>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h3 style="margin:0;font-size:1rem;">Compare Model Answers</h3>
          <div style="display:flex;gap:6px;">
            ${Object.keys(d.modelBandSamples)
              .map((b) => `<button type="button" class="track-pill ${bandPick === b ? 'active' : ''}" onclick="window.AIS.setIeltsBandPick('${b}')">Band ${b}</button>`)
              .join('')}
          </div>
        </div>
        <p style="font-size:0.9rem;line-height:1.6;margin:0 0 8px;">${esc(sample.text)}</p>
        <ul style="margin:0;padding-left:18px;font-size:0.84rem;color:var(--muted);">
          ${sample.notes.map((n) => `<li>${esc(n)}</li>`).join('')}
        </ul>
      </div>
    `;
  } else {
    const l = Number(ui.calcL ?? 6.5), r = Number(ui.calcR ?? 6.0), s = Number(ui.calcS ?? 6.0), w = Number(ui.calcW ?? 5.5);
    const avg = (l + r + s + w) / 4;
    const rounded = Math.round(avg * 2) / 2;
    bodyHtml = `
      <div class="card accent-warn">
        <h3 style="margin:0 0 6px;">🎯 6 High-Cost IELTS Traps</h3>
        ${showAr ? `<div dir="rtl" class="extra-ar-box" style="margin-bottom:10px;">${esc(d.skillHintsAr.traps)}</div>` : ''}
        ${d.quizQuestions
          .map((q, idx) => {
            const pick = ui[`trap_${idx}`];
            const ok = pick === q.answer;
            return `
            <div class="extra-drill-row" style="margin-bottom:8px;">
              <div style="font-weight:700;margin-bottom:6px;font-size:0.9rem;">${esc(q.q)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${q.options
                  .map((o, oi) => `<button type="button" class="btn ${pick === oi ? (ok ? 'ok' : 'err') : 'ghost'}" style="padding:5px 10px;font-size:0.82rem;" onclick="window.AIS.answerIeltsTrap(${idx}, ${oi})">${esc(o)}</button>`)
                  .join('')}
              </div>
              ${pick !== undefined ? `<div style="margin-top:5px;font-size:0.84rem;font-weight:700;color:${ok ? '#065F46' : '#991B1B'};">${ok ? '✓ Right!' : '✗ Careful!'} ${esc(q.explanation)}</div>` : ''}
            </div>`;
          })
          .join('')}
        <button type="button" class="btn ok" onclick="window.AIS.saveIeltsModule('ielts_traps')">💾 Save Traps Quiz Score</button>
      </div>

      <div class="card">
        <h3 style="margin:0 0 10px;font-size:1rem;">🧮 Quick Band Calculator</h3>
        <div class="grid-4" style="gap:10px;align-items:end;">
          ${[['calcL', 'Listening', l], ['calcR', 'Reading', r], ['calcS', 'Speaking', s], ['calcW', 'Writing', w]]
            .map(
              ([k, lbl, val]) => `
            <div>
              <label class="field-label">${lbl}</label>
              <input type="number" min="1" max="9" step="0.5" class="input" value="${val}" onchange="window.AIS.setIeltsInput('${k}', this.value)" />
            </div>`
            )
            .join('')}
        </div>
        <div style="margin-top:12px;font-weight:900;font-size:1.15rem;color:var(--navy);">Estimated Overall Band: ${rounded.toFixed(1)}</div>
      </div>
    `;
  }

  return `
    <div class="card accent-ok">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <h2 style="margin:0;font-size:1.15rem;">🎓 Academic &amp; Exam English (IELTS Lab)</h2>
          <div style="font-size:0.86rem;color:var(--muted);">Optional stretch track for Listening, Reading, Speaking, Writing &amp; exam traps.</div>
        </div>
        <button type="button" class="btn ${showAr ? 'ok' : 'ghost'}" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleExtraAr()">🌐 عربي: ${showAr ? 'ON' : 'OFF'}</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
        ${tabs.map(([id, label]) => `<button type="button" class="track-pill ${sub === id ? 'active' : ''}" onclick="window.AIS.setExtraIeltsSub('${id}')">${label}</button>`).join('')}
      </div>
    </div>
    ${bodyHtml}
  `;
}

// ============================================================================
// TEACHER TRACKER & 1-ON-1 PRIVATE LESSON WORKSHEET STUDIO
// ============================================================================
function renderExtraTeacherTrackerHtml(state) {
  const all = Array.isArray(state.extraStudyAllStudents) ? state.extraStudyAllStudents : [];
  const search = String(state.extraTeacherSearch || '').trim().toLowerCase();
  const cohortFilter = state.extraTeacherCohort || 'ALL';
  const cohorts = Array.from(new Set(all.map((s) => s.cohortName).filter(Boolean))).sort();

  const filtered = all.filter((st) => {
    if (cohortFilter !== 'ALL' && st.cohortName !== cohortFilter) return false;
    if (search) {
      const hay = `${st.displayName || ''} ${st.traineeId || ''} ${st.cohortName || ''}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  const selectedUid = state.extraTeacherSelectedUid || '';
  const selected = all.find((s) => s.uid === selectedUid) || null;
  const wsMode = state.extraWsMode === 'GUIDE' ? 'GUIDE' : 'WORKSHEET';
  const wsModules = Array.isArray(state.extraWsModules) ? state.extraWsModules : [];
  const wsNote = state.extraWsNote || '';
  const modOpts = getAllWorksheetModuleOptions();

  let detailHtml = '';
  if (selected) {
    const modEntries = Object.entries(selected.modules || {});
    const paperList = Array.isArray(selected.paperWork) ? selected.paperWork : [];
    const previewHtml = wsModules.length
      ? wsMode === 'GUIDE'
        ? buildTeacherGuideHtml(selected, wsModules, wsNote)
        : buildWorksheetHtml(selected, wsModules, wsNote)
      : '';

    detailHtml = `
      <div class="card accent-purple no-print">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;font-size:1.12rem;">👤 ${esc(selected.displayName || 'Student')} (${esc(selected.traineeId || '—')})</h2>
            <div style="font-size:0.84rem;color:var(--muted);">Cohort: ${esc(selected.cohortName || '—')} &bull; Completed: ${selected.totalCompleted || 0} &bull; Attempts: ${selected.totalAttempts || 0}</div>
          </div>
          <button type="button" class="btn ghost" onclick="window.AIS.selectExtraTeacherStudent('')">Close</button>
        </div>

        <h3 style="margin:0 0 6px;font-size:0.95rem;">Online Modules Completed / Attempted (Check to include on worksheet)</h3>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px;">
          ${
            modEntries.length
              ? modEntries
                  .map(([id, m]) => {
                    const checked = wsModules.includes(id);
                    return `
                    <label class="extra-drill-row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;cursor:pointer;">
                      <span style="display:flex;align-items:center;gap:8px;">
                        <input type="checkbox" ${checked ? 'checked' : ''} onchange="window.AIS.toggleExtraWsModule('${esc(id)}')" />
                        <strong>${esc(m.title || id)}</strong>
                        <span class="badge ${m.completed ? 'badge-ok' : 'badge-warn'}">${m.bestScore ?? 0}%</span>
                      </span>
                      <span style="font-size:0.8rem;color:var(--muted);">${m.missedItems?.length ? `${m.missedItems.length} weak point(s)` : 'No misses recorded'}</span>
                    </label>`;
                  })
                  .join('')
              : `<div style="font-size:0.86rem;color:var(--muted);">No online modules recorded yet — add any module below.</div>`
          }
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end;margin-bottom:12px;">
          <div style="flex:1;min-width:220px;">
            <label class="field-label">Add Extra Remediation Module</label>
            <select id="extraWsAddSelect" class="select">
              ${modOpts.map((o) => `<option value="${esc(o.id)}">${esc(o.label)}</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn ghost" onclick="window.AIS.addExtraWsModuleFromSelect()">+ Add to Sheet</button>
        </div>

        <div style="margin-bottom:12px;">
          <label class="field-label">Optional Teacher Note / Private Lesson Goal (prints at top)</label>
          <input type="text" class="input" placeholder="e.g. Focus on is/are vs. action verbs before next Monday's class" value="${esc(wsNote)}" oninput="window.AIS.setExtraWsNote(this.value)" />
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="track-pill ${wsMode === 'WORKSHEET' ? 'active' : ''}" onclick="window.AIS.setExtraWsMode('WORKSHEET')">📄 Student Worksheet (A4)</button>
          <button type="button" class="track-pill ${wsMode === 'GUIDE' ? 'active' : ''}" onclick="window.AIS.setExtraWsMode('GUIDE')">👨‍🏫 1-on-1 Teacher Guide &amp; Key</button>
          <button type="button" class="btn cyan" ${!wsModules.length ? 'disabled' : ''} onclick="window.AIS.printExtraWorksheet()">🖨️ Print / Save PDF</button>
          <button type="button" class="btn ok" ${!wsModules.length ? 'disabled' : ''} onclick="window.AIS.assignExtraPaperWork('${esc(selected.uid)}')">💾 Log Assigned Paper Work</button>
        </div>
      </div>

      ${
        previewHtml
          ? `<div class="card" style="padding:14px;">
              <div class="no-print" style="font-size:0.8rem;color:var(--muted);font-weight:700;margin-bottom:8px;">Print Preview (Pure-white A4 ink-saver &bull; &ge;12pt font):</div>
              ${previewHtml}
            </div>`
          : ''
      }

      <div class="card no-print">
        <h3 style="margin:0 0 8px;font-size:0.98rem;">Assigned Paper Work History (${paperList.length})</h3>
        ${
          paperList.length
            ? `<table class="ops-table">
                <thead><tr><th>Title</th><th>Status</th><th>Date</th><th>Note</th><th></th></tr></thead>
                <tbody>
                  ${paperList
                    .map(
                      (pw) => `
                    <tr>
                      <td><strong>${esc(pw.title || 'Worksheet')}</strong></td>
                      <td><span class="badge ${pw.status === 'checked' ? 'badge-ok' : 'badge-warn'}">${pw.status === 'checked' ? '✓ Checked' : 'Assigned'}</span></td>
                      <td style="font-size:0.8rem;color:var(--muted);">${esc(pw.assignedAt ? new Date(pw.assignedAt).toLocaleDateString() : '')}</td>
                      <td style="font-size:0.82rem;color:var(--muted);">${esc(pw.note || '—')}</td>
                      <td style="text-align:right;">
                        ${pw.status !== 'checked' ? `<button type="button" class="btn ok" style="padding:3px 9px;font-size:0.78rem;" onclick="window.AIS.markExtraPaperWorkChecked('${esc(selected.uid)}', '${esc(pw.id)}')">✓ Mark Checked</button>` : ''}
                      </td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>`
            : `<div style="font-size:0.86rem;color:var(--muted);">No paper worksheets logged for this student yet.</div>`
        }
      </div>
    `;
  }

  return `
    <div class="card accent-purple no-print">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <div>
          <h2 style="margin:0;font-size:1.15rem;">👨‍🏫 Student Progress &amp; 1-on-1 Private Lesson Builder</h2>
          <div style="font-size:0.86rem;color:var(--muted);">See every student who completed Extra Study work and print tailored written sheets or private-lesson guides.</div>
        </div>
        <button type="button" class="btn ghost" onclick="window.AIS.refreshExtraStudyTracker()">↻ Refresh</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <input type="text" class="input" style="flex:1;min-width:190px;padding:7px 10px;" placeholder="Search name, student #, or cohort..." value="${esc(state.extraTeacherSearch || '')}" oninput="window.AIS.setExtraTeacherFilter('search', this.value)" />
        <select class="select" style="width:auto;" onchange="window.AIS.setExtraTeacherFilter('cohort', this.value)">
          <option value="ALL" ${cohortFilter === 'ALL' ? 'selected' : ''}>All Cohorts</option>
          ${cohorts.map((c) => `<option value="${esc(c)}" ${cohortFilter === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>
      </div>
      ${
        state.extraTrackerLoading
          ? `<div style="color:var(--muted);padding:14px 0;">Loading student Extra Study records...</div>`
          : filtered.length
          ? `<div style="overflow-x:auto;">
              <table class="ops-table">
                <thead>
                  <tr><th>Student</th><th>ID</th><th>Cohort</th><th>Completed</th><th>Attempts</th><th>Paper Work</th><th></th></tr>
                </thead>
                <tbody>
                  ${filtered
                    .map((st) => {
                      const pwPending = (st.paperWork || []).filter((p) => p.status !== 'checked').length;
                      return `
                      <tr>
                        <td><strong>${esc(st.displayName || 'Student')}</strong></td>
                        <td>${esc(st.traineeId || '—')}</td>
                        <td><span class="badge badge-info">${esc(st.cohortName || '—')}</span></td>
                        <td><span class="badge badge-ok">${st.totalCompleted || 0}</span></td>
                        <td>${st.totalAttempts || 0}</td>
                        <td>${pwPending ? `<span class="badge badge-warn">${pwPending} assigned</span>` : `<span style="font-size:0.8rem;color:var(--muted);">${(st.paperWork || []).length} total</span>`}</td>
                        <td style="text-align:right;"><button type="button" class="btn cyan" style="padding:4px 10px;font-size:0.8rem;" onclick="window.AIS.selectExtraTeacherStudent('${esc(st.uid)}')">Open &amp; Print</button></td>
                      </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
          : `<div style="color:var(--muted);font-size:0.9rem;padding:10px 0;">No students have recorded Extra Study activity yet. Once a student finishes a module, they will appear here automatically.</div>`
      }
    </div>
    ${detailHtml}
  `;
}

// ============================================================================
// MAIN EXTRA STUDY SHELL
// ============================================================================
export function renderExtraStudyHubHtml(state) {
  const tab = state.extraStudyTab || 'STEP';
  if (state.extraStudyLoading) {
    return `<div style="text-align:center;padding:60px;font-weight:800;color:var(--muted);">Loading Extra Study modules...</div>`;
  }

  let tabBody = '';
  if (tab === 'LOGI') tabBody = renderLogiTrackHtml(state);
  else if (tab === 'IELTS') tabBody = renderIeltsTrackHtml(state);
  else if (tab === 'TRACKER' && state.isTeacher) tabBody = renderExtraTeacherTrackerHtml(state);
  else tabBody = renderStepTrackHtml(state);

  return `
    <div class="landing-shell" style="max-width:1080px;">
      <div class="card hero no-print" style="padding:18px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:1.45rem;">📚 Extra Study — English for Different Purposes</h1>
            <div style="font-size:0.88rem;color:#BAE6FD;margin-top:3px;">
              Self-study grammar with Arabic help, practical logistics English, and academic IELTS practice — all progress saved.
            </div>
          </div>
          <button type="button" class="btn ghost" onclick="window.AIS.closeExtraStudy()">← Home</button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button type="button" class="track-pill ${tab === 'STEP' ? 'active' : ''}" onclick="window.AIS.setExtraStudyTab('STEP')">📐 1. Foundation &amp; STEP Grammar (30)</button>
          <button type="button" class="track-pill ${tab === 'LOGI' ? 'active' : ''}" onclick="window.AIS.setExtraStudyTab('LOGI')">🚢 2. Workplace &amp; Logistics English (16)</button>
          <button type="button" class="track-pill ${tab === 'IELTS' ? 'active' : ''}" onclick="window.AIS.setExtraStudyTab('IELTS')">🎓 3. Academic &amp; Exam English (IELTS)</button>
          ${state.isTeacher ? `<button type="button" class="track-pill ${tab === 'TRACKER' ? 'active' : ''}" onclick="window.AIS.setExtraStudyTab('TRACKER')">👨‍🏫 Teacher Tracker &amp; 1-on-1 Prep</button>` : ''}
        </div>

        ${!state.isTeacher ? renderProgressSummaryStrip(state) : ''}
      </div>

      ${
        state.extraStudyBanner
          ? `<div class="card no-print" style="padding:10px 14px;background:${state.extraStudyBannerErr ? 'var(--err-soft)' : 'var(--ok-soft)'};border-color:${state.extraStudyBannerErr ? '#FECACA' : '#A7F3D0'};color:${state.extraStudyBannerErr ? '#991B1B' : '#065F46'};font-weight:700;font-size:0.88rem;">
              ${esc(state.extraStudyBanner)}
            </div>`
          : ''
      }

      ${tabBody}
    </div>
  `;
}
