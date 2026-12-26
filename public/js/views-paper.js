import { getCurriculum } from './course-loader.js?v=57';
import { esc, getStageSlideRange } from './views-shift.js?v=57';

const PAPER_CATS = [
  { id: 'ALL', label: 'All' },
  { id: 'SKETCH', label: '✏️ Paper Sketch' },
  { id: 'TEAM_PAPER', label: '🤝 Team Paper' },
  { id: 'WRITTEN', label: '✍️ Written Summary' },
  { id: 'PROJECT', label: '🏗️ Project' }
];

export function buildPaperWorkItems(sessions = []) {
  const items = [];
  for (const s of sessions) {
    const sc = s.code;
    const totalSlides = Number(s.slideCount || 24);
    const d = s.deliverable || {};
    const jg = s.liveJigsaw || {};

    if (jg.paperGoal) {
      items.push({
        id: `${sc}_TEAM_PAPER`,
        sessionCode: sc,
        sessionTitle: s.title,
        cat: 'TEAM_PAPER',
        catLabel: '🤝 Team Paper',
        accent: 'purple',
        slides: `Stage 3 (${getStageSlideRange(s, 'JIGSAW')})`,
        title: jg.title || `${sc} Team Paper Activity`,
        prompt: jg.paperGoal,
        checkpoints: Array.isArray(jg.phrases) ? jg.phrases.slice(0, 3) : [],
        keywords: '',
        modelAnswer: (Array.isArray(jg.decisions) && jg.decisions[jg.bestDecision ?? 0]) || jg.gapSummary || ''
      });
    }

    if (d.prompt) {
      items.push({
        id: `${sc}_SKETCH`,
        sessionCode: sc,
        sessionTitle: s.title,
        cat: 'SKETCH',
        catLabel: '✏️ Paper Sketch',
        accent: 'cyan',
        slides: `Stage 4 (${getStageSlideRange(s, 'DELIVERABLE')})`,
        title: d.title || `${sc} Paper Sketch`,
        prompt: d.prompt,
        checkpoints: d.selfChecks || d.checkpoints || [],
        keywords: d.keywords || '',
        modelAnswer: d.modelAnswer || ''
      });
    }

    if (d.modelAnswer) {
      items.push({
        id: `${sc}_WRITTEN`,
        sessionCode: sc,
        sessionTitle: s.title,
        cat: 'WRITTEN',
        catLabel: '✍️ Written Summary',
        accent: 'ok',
        slides: `Stage 4 (${getStageSlideRange(s, 'DELIVERABLE')})`,
        title: `${sc} Exit Check & Key Rule`,
        prompt: d.ccq || d.formatRule || 'Write a short 1-sentence workplace takeaway.',
        checkpoints: [],
        keywords: d.keywords || '',
        modelAnswer: d.modelAnswer
      });
    }

    if (s.projectMilestone) {
      items.push({
        id: `${sc}_PROJECT`,
        sessionCode: sc,
        sessionTitle: s.title,
        cat: 'PROJECT',
        catLabel: '🏗️ Project',
        accent: 'warn',
        slides: s.projectMilestone.tag || sc,
        title: s.projectMilestone.title || `${sc} Project Milestone`,
        prompt: s.projectMilestone.instructions || '',
        checkpoints: [],
        keywords: '',
        modelAnswer: ''
      });
    }
  }
  return items;
}

export function renderTeacherPaperHubHtml(state, activeSes) {
  const cur = getCurriculum();
  const sessions = cur?.sessions || [];
  const scope = state.paperFilterScope || 'CURRENT';
  const cat = state.paperFilterCat || 'ALL';
  const courseCode = cur?.courseCode || 'AIS215';
  const activeCohort = (state.cohortsList || []).find((c) => c.cohortId === state.activeCohortId) || null;

  const allItems = buildPaperWorkItems(sessions);
  const scopedItems = scope === 'ALL' ? allItems : allItems.filter((i) => i.sessionCode === activeSes?.code);
  const visibleItems = cat === 'ALL' ? scopedItems : scopedItems.filter((i) => i.cat === cat);

  const delivs = Array.isArray(state.deliverablesList) ? state.deliverablesList : [];
  const showSubmissions = scope === 'CURRENT' && !!state.roomDoc;

  const submissionsHtml = showSubmissions
    ? `<div class="card accent-ok">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h2 style="margin:0;font-size:1.05rem;">📥 Live Submitted Exit Checks &amp; Notes (${delivs.length})</h2>
          ${activeCohort ? `<span class="badge badge-info">${esc(activeCohort.cohortName)}</span>` : ''}
        </div>
        ${
          delivs.length
            ? `<div style="overflow-x:auto;">
                <table class="ops-table">
                  <thead>
                    <tr><th>Student</th><th>Cohort</th><th>Selected Rule</th><th>Written Note</th></tr>
                  </thead>
                  <tbody>
                    ${delivs
                      .map(
                        (d) => `
                      <tr>
                        <td><strong>${esc(d.displayName || d.traineeId || 'Student')}</strong></td>
                        <td><span class="badge badge-info">${esc(activeCohort?.cohortName || d.cohortName || '—')}</span></td>
                        <td style="font-size:0.86rem;">${esc(d.decision || d.selectedOption || '—')}</td>
                        <td style="font-size:0.86rem;color:var(--muted);">${esc(d.rationale || d.ticketText || '—')}</td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
              </div>`
            : `<div style="color:var(--muted);font-size:0.88rem;">No student exit checks submitted yet for this live class.</div>`
        }
      </div>`
    : '';

  return `
    <div class="card hero" style="padding:16px 18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <h1 style="margin:0;font-size:1.35rem;">📝 ${esc(courseCode)} Paper &amp; Written Work</h1>
          <div style="font-size:0.86rem;color:#BAE6FD;margin-top:2px;">
            All paper sketches, team paper tasks, written summaries, and project milestones in one place.
          </div>
        </div>
        <span class="badge badge-info" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">
          ${visibleItems.length} item${visibleItems.length === 1 ? '' : 's'}
        </span>
      </div>
    </div>

    ${submissionsHtml}

    <div class="card" style="padding:12px 14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="track-pill ${scope === 'CURRENT' ? 'active' : ''}" onclick="window.AIS.setPaperFilter('scope', 'CURRENT')">
            This Lesson (${esc(activeSes?.code || '')})
          </button>
          <button type="button" class="track-pill ${scope === 'ALL' ? 'active' : ''}" onclick="window.AIS.setPaperFilter('scope', 'ALL')">
            All Lessons (${sessions.length})
          </button>
        </div>

        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${PAPER_CATS.map(
            (c) => `
            <button type="button" class="track-pill ${cat === c.id ? 'active' : ''}" onclick="window.AIS.setPaperFilter('cat', '${c.id}')">
              ${esc(c.label)}
            </button>
          `
          ).join('')}
        </div>
      </div>
    </div>

    ${
      visibleItems.length
        ? `<div class="grid-2">
            ${visibleItems
              .map((it) => {
                const showAns = !!state.localUi?.['paper_ans_' + it.id];
                return `
                <article class="card accent-${esc(it.accent)}" style="margin-bottom:0;display:flex;flex-direction:column;gap:8px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                    <span class="badge badge-info">${esc(it.sessionCode)} &bull; ${esc(it.slides)}</span>
                    <span class="badge badge-ok">${esc(it.catLabel)}</span>
                  </div>
                  <h3 style="margin:0;font-size:1.02rem;">${esc(it.title)}</h3>
                  <p style="margin:0;font-size:0.9rem;color:var(--ink);line-height:1.5;">${esc(it.prompt)}</p>
                  ${
                    it.checkpoints.length
                      ? `<ul style="margin:0;padding-left:18px;font-size:0.84rem;color:var(--muted);line-height:1.55;">
                          ${it.checkpoints.map((cp) => `<li>${esc(cp)}</li>`).join('')}
                        </ul>`
                      : ''
                  }
                  ${it.keywords ? `<div style="font-size:0.8rem;color:var(--muted);"><strong>Key words:</strong> ${esc(it.keywords)}</div>` : ''}
                  ${
                    it.modelAnswer
                      ? `<div style="margin-top:auto;">
                          <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.toggleUiFlag('paper_ans_${esc(it.id)}')">
                            ${showAns ? 'Hide Model Answer ▲' : 'Show Model Answer ▼'}
                          </button>
                          ${
                            showAns
                              ? `<div style="margin-top:6px;padding:9px 11px;border-radius:8px;background:#ECFDF5;border:1px solid #A7F3D0;font-size:0.86rem;color:#065F46;">
                                  ${esc(it.modelAnswer)}
                                </div>`
                              : ''
                          }
                        </div>`
                      : ''
                  }
                </article>
              `;
              })
              .join('')}
          </div>`
        : `<div class="card" style="text-align:center;padding:24px;color:var(--muted);">No paper activities match this filter.</div>`
    }
  `;
}
