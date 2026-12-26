/**
 * Live Classroom Collaboration Studio V1 — Shared UI Views
 * Reused across:
 *   1. Smartboard / Projector View (full-screen, crisp back-row legibility)
 *   2. Student Smartphone View (plain A2-B1 Goal strip + Vocab Chips + Tap-to-Echo)
 *   3. Teacher Phone Remote (bold 3px solid #0F172A "STUDENT SCREEN RIGHT NOW" preview + private controls outside!)
 */

import { esc } from './views-shift.js?v=56';
import { buildCollabPresets } from './collab-engine.js?v=56';

const PILL_PALETTES = [
  { bg: '#E0F2FE', fg: '#0C4A6E', bd: '#7DD3FC' },
  { bg: '#ECFDF5', fg: '#065F46', bd: '#6EE7B7' },
  { bg: '#F3E8FF', fg: '#5B21B6', bd: '#C4B5FD' },
  { bg: '#FFFBEB', fg: '#92400E', bd: '#FCD34D' },
  { bg: '#CCFBF1', fg: '#115E59', bd: '#5EEAD4' },
  { bg: '#FCE7F3', fg: '#9D174D', bd: '#F9A8D4' }
];

function hashIdx(str, mod) {
  let h = 0;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
  return Math.abs(h) % mod;
}

/**
 * Shared visual renderer for Cloud, Board (1-2 cols), 2x2 Matrix, and Poll/Spectrum
 * opts: { isProjector, isPreview, isTeacher, myEchoIds, myChoice, myXy, teacherAuthors }
 */
export function renderCollabVisualHtml(liveCollab, opts = {}) {
  const lc = liveCollab || {};
  const mode = lc.mode || 'cloud';
  const sum = lc.summary || {};
  const isProj = !!opts.isProjector;
  const isPreview = !!opts.isPreview;
  const isTeacher = !!opts.isTeacher;
  const myEchoSet = new Set(opts.myEchoIds || []);
  const teacherAuthors = opts.teacherAuthors || {};
  const canEcho = !isTeacher && !isPreview && !lc.frozen;
  const items = Array.isArray(sum.items) ? sum.items : [];

  // 1. WORD CLOUD — Pure CSS center-weighted flex pills (grow-in-place!)
  if (mode === 'cloud') {
    if (!items.length) {
      return `<div class="collab-empty">${lc.holdMode ? '🛡️ Waiting for approved words or Vocab Chip taps...' : '☁️ Waiting for the first word...'}</div>`;
    }
    const maxCount = Math.max(1, ...items.map((x) => Number(x.count || 1)));
    // Center-weight items visually by placing largest first in alternating order (stable via summary order)
    const arranged = [];
    items.forEach((it, idx) => {
      if (idx % 2 === 0) arranged.push(it);
      else arranged.unshift(it);
    });
    const minRem = isProj ? 1.15 : isPreview ? 0.78 : 0.92;
    const spanRem = isProj ? 2.55 : isPreview ? 0.85 : 1.15;

    return `
      <div class="collab-cloud ${isProj ? 'collab-cloud-proj' : ''}">
        ${arranged
          .map((it) => {
            const c = Math.max(1, Number(it.count || 1));
            const ratio = maxCount > 1 ? Math.log2(c + 1) / Math.log2(maxCount + 1) : 0.45;
            const fz = (minRem + spanRem * ratio).toFixed(2);
            const pal = it.isTrap
              ? { bg: '#FEF3C7', fg: '#92400E', bd: '#F59E0B' }
              : PILL_PALETTES[hashIdx(it.id, PILL_PALETTES.length)];
            const echoed = myEchoSet.has(it.id);
            const clickAttr = canEcho ? `onclick="window.AIS.toggleCollabEcho('${esc(it.id)}')"` : '';
            const seedTag = it.isSeed ? (it.isTrap ? ' <span class="collab-seed-tag">Trap?</span>' : ' <span class="collab-seed-tag">Starter</span>') : '';
            const pinTag = it.pinned ? '📌 ' : '';
            const countBadge = c >= 2 || it.isSeed ? `<span class="collab-count">&times;${c}</span>` : '';
            return `<button type="button" class="collab-pill ${echoed ? 'echoed' : ''} ${it.pinned ? 'pinned' : ''}" style="font-size:${fz}rem;background:${pal.bg};color:${pal.fg};border-color:${echoed ? '#0F172A' : pal.bd};" ${clickAttr} ${canEcho ? 'title="Tap to Echo (+1)"' : ''}>
              ${pinTag}${echoed ? '✓ ' : ''}${esc(it.text)}${seedTag}${countBadge}
            </button>`;
          })
          .join('')}
      </div>
      ${canEcho ? '<div class="collab-hint">⚡ Tap any word above to <strong>Echo (+1)</strong> without retyping!</div>' : ''}
    `;
  }

  // 2. BOARD — Padlet-style Sticky Note Wall (1 or 2 columns)
  if (mode === 'board') {
    const cols = Array.isArray(lc.cols) && lc.cols.length === 2 ? lc.cols : ['Class Ideas'];
    const isTwo = cols.length === 2;
    const renderNote = (it) => {
      const echoed = myEchoSet.has(it.id);
      const pal = it.isTrap
        ? { bg: '#FEF3C7', fg: '#78350F', bd: '#F59E0B' }
        : PILL_PALETTES[hashIdx(it.id, PILL_PALETTES.length)];
      const authors = isTeacher && !isPreview ? (teacherAuthors[it.id] || []).map((a) => a.displayName).join(', ') : '';
      return `
        <div class="collab-note ${it.pinned ? 'pinned' : ''}" style="background:${pal.bg};border-color:${echoed ? '#0F172A' : pal.bd};">
          <div class="collab-note-text" style="color:${pal.fg};font-size:${isProj ? '1.15rem' : '0.88rem'};">
            ${it.pinned ? '📌 ' : ''}${esc(it.text)}
          </div>
          <div class="collab-note-foot">
            <span class="collab-note-meta">
              ${it.isSeed ? (it.isTrap ? '🌱 Spot the Trap!' : '🌱 Starter') : (it.author ? esc(it.author) : '🕶️ Anonymous')}
              ${authors ? ` <span class="collab-priv-name">(${esc(authors)})</span>` : ''}
            </span>
            <div style="display:flex;gap:4px;align-items:center;">
              ${
                canEcho
                  ? `<button type="button" class="collab-like-btn ${echoed ? 'echoed' : ''}" onclick="window.AIS.toggleCollabEcho('${esc(it.id)}')">${echoed ? '✓ ' : '👍 '}${it.count || 1}</button>`
                  : `<span class="collab-like-pill">👍 ${it.count || 1}</span>`
              }
              ${
                isTeacher && !isPreview
                  ? `<button type="button" class="collab-mod-btn" title="Pin/Unpin" onclick="window.AIS.pinCollabEntry('${esc(it.id)}')">📌</button>
                     <button type="button" class="collab-mod-btn" title="Hide" onclick="window.AIS.hideCollabEntry('${esc(it.id)}')">🗑️</button>`
                  : ''
              }
            </div>
          </div>
        </div>
      `;
    };

    if (!items.length) {
      return `<div class="collab-empty">${lc.holdMode ? '🛡️ Waiting for approved notes...' : '📌 Waiting for the first sticky note...'}</div>`;
    }

    if (!isTwo) {
      return `<div class="collab-wall ${isProj ? 'collab-wall-proj' : ''}">${items.map(renderNote).join('')}</div>`;
    }
    return `
      <div class="collab-cols-2">
        ${cols
          .map((cname, ci) => {
            const cItems = items.filter((it) => Number(it.col || 0) === ci);
            return `
              <div class="collab-col-box">
                <div class="collab-col-head">${esc(cname)} <span class="badge badge-info" style="font-size:0.7rem;">${cItems.length}</span></div>
                <div class="collab-col-stack">
                  ${cItems.length ? cItems.map(renderNote).join('') : '<div style="font-size:0.78rem;color:var(--muted);padding:8px;">No notes yet</div>'}
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  }

  // 3. LIVE 2x2 MATRIX (Tap-a-dot with live centroid ring)
  if (mode === 'matrix') {
    const axes = lc.axes || { xLow: 'Low Effort', xHigh: 'High Effort', yLow: 'Low Impact', yHigh: 'High Impact' };
    const dots = Array.isArray(sum.dots) ? sum.dots : [];
    const centroid = Array.isArray(sum.centroid) && sum.centroid.length === 2 ? sum.centroid : null;
    const myXy = Array.isArray(opts.myXy) && opts.myXy.length === 2 ? opts.myXy : null;
    const interactive = !isTeacher && !isPreview && !lc.frozen;

    return `
      <div class="collab-matrix-wrap ${isProj ? 'collab-matrix-proj' : ''}">
        <div class="collab-axis-y-high">${esc(axes.yHigh)}</div>
        <div class="collab-matrix ${interactive ? 'interactive' : ''}" id="${interactive ? 'collabMatrixPad' : ''}" ${interactive ? 'onpointerup="window.AIS.handleCollabMatrixPointerUp(event)"' : ''}>
          <div class="collab-matrix-line-h"></div>
          <div class="collab-matrix-line-v"></div>
          <span class="collab-quad-lbl tl">${esc(axes.xLow)} • ${esc(axes.yHigh)}</span>
          <span class="collab-quad-lbl tr">${esc(axes.xHigh)} • ${esc(axes.yHigh)}</span>
          <span class="collab-quad-lbl bl">${esc(axes.xLow)} • ${esc(axes.yLow)}</span>
          <span class="collab-quad-lbl br">${esc(axes.xHigh)} • ${esc(axes.yLow)}</span>
          ${dots
            .map(([dx, dy]) => `<span class="collab-dot" style="left:${dx}%;top:${100 - dy}%;"></span>`)
            .join('')}
          ${centroid ? `<span class="collab-centroid" style="left:${centroid[0]}%;top:${100 - centroid[1]}%;" title="Class Average"></span>` : ''}
          ${myXy ? `<span class="collab-dot-me" style="left:${myXy[0]}%;top:${100 - myXy[1]}%;" title="Your Dot"></span>` : ''}
        </div>
        <div class="collab-axis-x-row">
          <span>${esc(axes.xLow)}</span>
          <span style="color:var(--muted);font-weight:700;">${esc(axes.yLow)}</span>
          <span>${esc(axes.xHigh)}</span>
        </div>
      </div>
      ${
        interactive
          ? `<div class="collab-hint">${myXy ? '✅ Dot placed! Tap another spot to move it.' : '📍 Tap anywhere on the box to place your dot — zero typing!'}</div>`
          : `<div class="collab-hint">Dots: <strong>${dots.length}</strong>${centroid ? ` &bull; Thick ring = class average` : ''}</div>`
      }
    `;
  }

  // 4. QUICK VOTE / SPECTRUM / LESSON MCQ
  const options = Array.isArray(lc.options) ? lc.options : ['A', 'B', 'C', 'D'];
  const counts = Array.isArray(sum.counts) ? sum.counts : options.map(() => 0);
  const total = Math.max(0, Number(sum.totalVotes || 0));
  const reveal = !!lc.revealAns && typeof lc.correctAns === 'number' && lc.correctAns >= 0;
  const interactive = !isTeacher && !isPreview && !lc.frozen;
  const myChoice = typeof opts.myChoice === 'number' ? opts.myChoice : -1;

  return `
    <div class="collab-poll ${isProj ? 'collab-poll-proj' : ''}">
      ${options
        .map((opt, oi) => {
          const cnt = Number(counts[oi] || 0);
          const pct = total > 0 ? Math.round((cnt / total) * 100) : 0;
          const isAns = reveal && oi === lc.correctAns;
          const isMine = myChoice === oi;
          const barCol = isAns ? '#059669' : lc.isSpectrum ? ['#DC2626', '#D97706', '#0284C7', '#0D9488', '#059669'][oi % 5] : '#0284C7';
          const btnAttr = interactive ? `onclick="window.AIS.submitCollabVote(${oi})"` : '';
          return `
            <button type="button" class="collab-poll-row ${isMine ? 'mine' : ''} ${isAns ? 'correct' : ''}" ${btnAttr}>
              <div class="collab-poll-bar" style="width:${(isTeacher || isProj || reveal || myChoice >= 0) ? pct : 0}%;background:${barCol}22;border-right:3px solid ${barCol};"></div>
              <span class="collab-poll-lbl">${isAns ? '✅ ' : ''}${isMine ? '👉 ' : ''}${esc(opt)}</span>
              <span class="collab-poll-stat">${(isTeacher || isProj || reveal || myChoice >= 0) ? `${cnt} (${pct}%)` : 'Tap'}</span>
            </button>
          `;
        })
        .join('')}
      ${
        reveal && lc.rationale
          ? `<div style="margin-top:8px;padding:9px 12px;border-radius:10px;background:#ECFDF5;border:1.5px solid #6EE7B7;color:#065F46;font-size:${isProj ? '1.05rem' : '0.84rem'};font-weight:700;">✅ ${esc(lc.rationale)}</div>`
          : ''
      }
      <div class="collab-hint">Total votes: <strong>${total}</strong>${lc.frozen ? ' &bull; 🔒 Voting frozen' : ''}</div>
    </div>
  `;
}

/**
 * Full Student Live Collab Overlay (mounted when room.liveCollab.active === true on Student / Full views)
 */
export function renderStudentCollabOverlayHtml(state, ses) {
  const lc = state.roomDoc?.liveCollab;
  if (!lc || !lc.active || state.isTeacher) return '';

  const local = state.collabLocal || {};
  const myAnon = local.anon !== false; // default true (Anonymous-to-Class; Teacher still sees name privately)
  const myCol = Number(local.col || 0);
  const myRound = Number(local.roundId || 0) === Number(lc.roundId || 1);
  const myEchoIds = myRound ? (local.echoIds || []) : [];
  const myChoice = myRound ? local.choice : -1;
  const myXy = myRound ? local.xy : null;
  const chips = Array.isArray(lc.vocabChips) ? lc.vocabChips : [];
  const cols = Array.isArray(lc.cols) && lc.cols.length === 2 ? lc.cols : null;

  const goalText =
    lc.mode === 'cloud'
      ? 'Tap a lesson word chip, type 1–2 keywords, or tap any big word to Echo (+1).'
      : lc.mode === 'board'
      ? 'Post one short idea card (max 120 chars) and tap 👍 on classmates’ best ideas.'
      : lc.mode === 'matrix'
      ? 'Tap anywhere on the 2×2 box to drop your dot — zero typing!'
      : 'Tap the best option below to cast your live vote!';

  const inputBar =
    lc.frozen
      ? `<div style="padding:8px 12px;border-radius:10px;background:#FEF3C7;color:#92400E;font-weight:800;font-size:0.86rem;text-align:center;">🔒 Board frozen by teacher — look at the Smartboard!</div>`
      : lc.mode === 'cloud'
      ? `
        ${
          chips.length
            ? `<div class="collab-chips">
                 ${chips.map((ch) => `<button type="button" class="collab-chip" onclick="window.AIS.submitCollabEntry('${esc(ch)}', 0, true)">+ ${esc(ch)}</button>`).join('')}
               </div>`
            : ''
        }
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
          <input id="collabTextInput" class="input" type="text" maxlength="40" placeholder="Type 1–3 words..." style="flex:1;min-width:140px;padding:8px 10px;" onkeydown="if(event.key==='Enter')window.AIS.submitCollabFromInput()" />
          <button type="button" class="btn cyan" style="padding:8px 14px;" onclick="window.AIS.submitCollabFromInput()">Send</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;font-size:0.78rem;color:var(--muted);">
          <label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-weight:700;">
            <input type="checkbox" ${myAnon ? 'checked' : ''} onchange="window.AIS.toggleCollabAnon(this.checked)" />
            🕶️ Hide my name from class
          </label>
          <span>${lc.holdMode ? '🛡️ Typed words checked first' : '🟢 Posts live'}</span>
        </div>
      `
      : lc.mode === 'board'
      ? `
        ${
          cols
            ? `<div style="display:flex;gap:6px;margin-bottom:6px;">
                 ${cols.map((cn, ci) => `<button type="button" class="btn ${myCol === ci ? 'cyan' : 'ghost'}" style="flex:1;padding:6px;font-size:0.8rem;" onclick="window.AIS.setCollabStudentCol(${ci})">${esc(cn)}</button>`).join('')}
               </div>`
            : ''
        }
        ${
          chips.length
            ? `<div class="collab-chips" style="margin-bottom:6px;">
                 ${chips.slice(0, 6).map((ch) => `<button type="button" class="collab-chip" onclick="window.AIS.submitCollabEntry('${esc(ch)}', ${myCol}, true)">+ ${esc(ch)}</button>`).join('')}
               </div>`
            : ''
        }
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <input id="collabTextInput" class="input" type="text" maxlength="120" placeholder="Write 1 short idea (max 120 chars)..." style="flex:1;min-width:160px;padding:8px 10px;" onkeydown="if(event.key==='Enter')window.AIS.submitCollabFromInput()" />
          <button type="button" class="btn ok" style="padding:8px 14px;" onclick="window.AIS.submitCollabFromInput()">Post</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;font-size:0.78rem;color:var(--muted);">
          <label style="display:flex;align-items:center;gap:5px;cursor:pointer;font-weight:700;">
            <input type="checkbox" ${myAnon ? 'checked' : ''} onchange="window.AIS.toggleCollabAnon(this.checked)" />
            🕶️ Hide my name from class
          </label>
          <span>${lc.holdMode ? '🛡️ Typed notes checked first' : '🟢 Posts live'}</span>
        </div>
      `
      : '';

  return `
    <div class="card accent-cyan" style="border:3px solid #0F172A;padding:14px;margin-bottom:14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
        <span class="kicker" style="color:#0369A1;">🗣️ LIVE COLLAB &bull; ${esc((lc.mode || '').toUpperCase())}</span>
        <span class="badge badge-info">${Number(lc.summary?.n || 0)} Joined</span>
      </div>
      <div style="margin:6px 0 8px;padding:6px 10px;border-radius:8px;background:#F0F9FF;border:1px solid #BAE6FD;font-size:0.84rem;color:#0C4A6E;">
        <strong>🎯 Your Goal:</strong> ${esc(goalText)}
      </div>
      <h3 style="margin:4px 0 10px;font-size:1.05rem;line-height:1.3;">${esc(lc.prompt || '')}</h3>
      ${inputBar}
      <div style="margin-top:10px;">
        ${renderCollabVisualHtml(lc, { myEchoIds, myChoice, myXy })}
      </div>
    </div>
  `;
}

/**
 * Teacher Phone Remote Card (<= 2-tap launch, black-bordered STUDENT SCREEN RIGHT NOW preview,
 * strictly 3 primary thumb buttons outside + pending free-text Peek badge)
 */
export function renderTeacherCollabRemoteCardHtml(state, ses) {
  const room = state.roomDoc;
  if (!room) return '';
  const lc = room.liveCollab || {};
  const isOpen = !!lc.active || !!state.localUi?.remoteCollabOpen;
  const presetsObj = buildCollabPresets(ses, state.activeCourse ? { courseCode: state.activeCourse, glossary: state.activeGlossary || [] } : {});
  const presets = presetsObj.presets || [];
  const pending = Array.isArray(state.collabPendingList) ? state.collabPendingList : [];
  const showPeek = !!state.localUi?.collabPeekOpen;
  const showCustom = !!state.localUi?.collabCustomOpen;
  const syncAgeSec = lc.aggAt ? Math.max(0, Math.round((Date.now() - Number(lc.aggAt)) / 1000)) : 0;

  return `
    <div class="card accent-cyan" style="padding:12px 14px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
        <span class="kicker" style="color:#0369A1;">🗣️ LIVE POLL &amp; BOARD (ANYTIME)</span>
        <div style="display:flex;gap:5px;align-items:center;">
          ${lc.active ? `<span class="badge ${syncAgeSec > 8 ? 'badge-warn' : 'badge-ok'}" style="font-size:0.68rem;">${syncAgeSec > 8 ? '⏳ Syncing' : '🟢 Sync Live'}</span>` : ''}
          ${lc.active ? `<button class="btn err" style="padding:4px 9px;font-size:0.74rem;" onclick="window.AIS.stopLiveCollab()">⏹ Stop</button>` : ''}
          <button class="btn ghost" style="padding:4px 9px;font-size:0.74rem;" onclick="window.AIS.toggleUiFlag('remoteCollabOpen')">${isOpen ? 'Hide ▲' : 'Open ▼'}</button>
        </div>
      </div>

      ${
        isOpen
          ? `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:8px;">
              ${presets
                .map(
                  (p) => `<button type="button" class="btn ${lc.active && lc.presetKey === p.key ? 'cyan' : 'ghost'}" style="padding:8px 6px;font-size:0.77rem;text-align:center;" onclick="window.AIS.startLiveCollabPreset('${esc(p.key)}')">${esc(p.label)}</button>`
                )
                .join('')}
              <button type="button" class="btn ghost" style="padding:8px 6px;font-size:0.77rem;grid-column:span 2;" onclick="window.AIS.toggleUiFlag('collabCustomOpen')">${showCustom ? 'Close ✏️ Custom' : '✏️ Custom Prompt / Quick Poll'}</button>
            </div>

            ${
              showCustom
                ? `<div style="margin-top:8px;padding:9px;border-radius:10px;background:#F8FAFC;border:1px solid var(--bdr);">
                     <input id="collabCustomPrompt" class="input" placeholder="Short prompt (e.g. Biggest delay at Jeddah Port?)" style="width:100%;padding:7px 9px;margin-bottom:6px;" />
                     <div style="display:flex;gap:6px;flex-wrap:wrap;">
                       <select id="collabCustomMode" class="select" style="flex:1;padding:6px;">
                         <option value="cloud">☁️ Word Cloud</option>
                         <option value="board1">📌 Idea Wall (1 Col)</option>
                         <option value="board2">📌 Compare Board (2 Cols)</option>
                         <option value="matrix">📍 2×2 Matrix</option>
                       </select>
                       <button type="button" class="btn cyan" style="padding:6px 12px;" onclick="window.AIS.startLiveCollabCustom()">Launch</button>
                     </div>
                   </div>`
                : ''
            }
          `
          : ''
      }

      ${
        lc.active
          ? `
            <div style="border:3px solid #0F172A;border-radius:14px;padding:10px;margin-top:10px;background:#FFFFFF;box-shadow:0 4px 12px rgba(15,23,42,0.12);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;padding-bottom:5px;border-bottom:1px solid #CBD5E1;">
                <span style="font-size:0.7rem;font-weight:900;letter-spacing:0.05em;color:#0F172A;">📱 STUDENT SCREEN RIGHT NOW</span>
                <span class="badge badge-info" style="font-size:0.68rem;">${Number(lc.summary?.n || 0)} In</span>
              </div>
              <div style="font-size:0.84rem;font-weight:800;color:#0F172A;margin-bottom:6px;">${esc(lc.prompt || '')}</div>
              ${renderCollabVisualHtml(lc, { isPreview: true, isTeacher: true, teacherAuthors: state.collabTeacherAuthors || {} })}
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px;">
              <button type="button" class="btn ${lc.frozen ? 'ok' : 'warn'}" style="padding:8px 4px;font-size:0.76rem;" onclick="window.AIS.toggleCollabFreeze()">${lc.frozen ? '▶ Unfreeze' : '🔒 Freeze'}</button>
              <button type="button" class="btn ${lc.holdMode !== false ? 'purple' : 'ghost'}" style="padding:8px 4px;font-size:0.76rem;" onclick="window.AIS.toggleCollabHoldMode()">${lc.holdMode !== false ? '🛡️ Hold' : '🔓 Live'}</button>
              <button type="button" class="btn err" style="padding:8px 4px;font-size:0.76rem;" onclick="window.AIS.clearLiveCollabRound()">🧹 Clear</button>
            </div>

            ${
              lc.mode === 'poll' && typeof lc.correctAns === 'number' && lc.correctAns >= 0
                ? `<button type="button" class="btn ok" style="width:100%;margin-top:6px;padding:7px;font-size:0.8rem;" onclick="window.AIS.revealCollabPoll()">${lc.revealAns ? '🙈 Hide Correct Answer' : '✅ Reveal Correct Answer'}</button>`
                : ''
            }

            ${
              pending.length > 0
                ? `<div style="margin-top:8px;padding:8px 10px;border-radius:10px;background:#F3E8FF;border:1.5px solid #C4B5FD;">
                     <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
                       <strong style="font-size:0.8rem;color:#5B21B6;">🛡️ ${pending.length} new typed item${pending.length > 1 ? 's' : ''}</strong>
                       <div style="display:flex;gap:5px;">
                         <button type="button" class="btn ok" style="padding:4px 8px;font-size:0.74rem;" onclick="window.AIS.approveAllCollabPending()">✅ Approve All</button>
                         <button type="button" class="btn ghost" style="padding:4px 8px;font-size:0.74rem;" onclick="window.AIS.toggleUiFlag('collabPeekOpen')">${showPeek ? 'Hide' : 'Peek'}</button>
                       </div>
                     </div>
                     ${
                       showPeek
                         ? `<div style="margin-top:6px;display:flex;flex-direction:column;gap:5px;">
                              ${pending
                                .map(
                                  (p) => `<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;padding:5px 7px;background:#fff;border-radius:7px;font-size:0.78rem;">
                                            <span><strong>${esc(p.displayName)}:</strong> ${esc(p.text)}</span>
                                            <span style="display:flex;gap:4px;">
                                              <button type="button" class="btn ok" style="padding:2px 6px;font-size:0.72rem;" onclick="window.AIS.approveCollabEntry('${esc(p.id)}')">✅</button>
                                              <button type="button" class="btn err" style="padding:2px 6px;font-size:0.72rem;" onclick="window.AIS.hideCollabEntry('${esc(p.id)}')">🗑️</button>
                                            </span>
                                          </div>`
                                )
                                .join('')}
                            </div>`
                         : ''
                     }
                   </div>`
                : ''
            }
          `
          : ''
      }
    </div>
  `;
}

/**
 * Smartboard / Projector Full-Screen Live Collab Stage
 */
export function renderProjectorCollabStageHtml(state) {
  const lc = state.roomDoc?.liveCollab;
  if (!lc || !lc.active) return '';
  return `
    <div class="card accent-cyan" style="padding:28px;border:3px solid #0F172A;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="badge badge-info" style="font-size:1rem;padding:6px 14px;">🗣️ LIVE ${esc((lc.mode || '').toUpperCase())}</span>
        <span class="badge ${lc.frozen ? 'badge-warn' : 'badge-ok'}" style="font-size:1rem;padding:6px 14px;">${lc.frozen ? '🔒 Frozen' : '🟢 Open'} &bull; ${Number(lc.summary?.n || 0)} Responded</span>
      </div>
      <h1 style="font-size:2.1rem;margin:4px 0 18px;color:#0F172A;line-height:1.25;">${esc(lc.prompt || '')}</h1>
      ${renderCollabVisualHtml(lc, { isProjector: true, isTeacher: true, teacherAuthors: {} })}
    </div>
  `;
}
