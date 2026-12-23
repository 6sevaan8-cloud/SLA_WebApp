/**
 * Pure Client-Side Logic Engine for Live Classroom Collaboration Studio V1
 * Spark-Safe Single-Aggregator Pattern:
 *   - Students write only /rooms/{roomCode}/collabResponses/{uid}
 *   - Teacher/Board reduces responses into a compact <12 KB liveCollab.summary on /rooms/{roomCode}
 */

const BLOCKED_WORDS_RE = /\b(fuck|shit|bitch|asshole|dick|pussy|sex|porn|nude|damn|idiot|stupid|loser|kill\s+yourself|kys|kosomak|sharmouta|khara|ibn\s+el|kelb|zbi)\b/i;

export function containsBlockedText(raw) {
  return BLOCKED_WORDS_RE.test(String(raw || ''));
}

export function cleanCollabText(raw, maxLen = 120) {
  return String(raw || '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
    .slice(0, maxLen);
}

/**
 * Canonicalize a short Word Cloud term (zero API cost):
 * lowercase -> strip outer punctuation -> drop leading a/an/the -> fold simple English plurals
 */
export function canonicalizeWord(raw) {
  const cleaned = cleanCollabText(raw, 42);
  if (!cleaned) return { key: '', display: '' };

  let k = cleaned
    .toLowerCase()
    .replace(/^[^a-z0-9\u0600-\u06ff]+|[^a-z0-9\u0600-\u06ff]+$/gi, '')
    .replace(/^(?:a|an|the)\s+/i, '')
    .replace(/[^a-z0-9\u0600-\u06ff\s&-]/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Simple English plural folding (single last token, preserving -ss / -us / -is)
  if (/^[a-z0-9\s-]+$/.test(k)) {
    const parts = k.split(' ');
    const last = parts[parts.length - 1];
    if (last.length >= 4 && !/(?:ss|us|is)$/.test(last)) {
      if (last.endsWith('ies') && last.length >= 5) {
        parts[parts.length - 1] = last.slice(0, -3) + 'y';
      } else if (/(?:ches|shes|xes|zes|oes)$/.test(last) && last.length >= 5) {
        parts[parts.length - 1] = last.slice(0, -2);
      } else if (last.endsWith('s')) {
        parts[parts.length - 1] = last.slice(0, -1);
      }
    }
    k = parts.join(' ');
  }

  // Pretty display: preserve user capitalization if short acronym, else Title-lite
  const display = cleaned.replace(/^[^a-z0-9\u0600-\u06ff]+|[^a-z0-9\u0600-\u06ff]+$/gi, '').trim();
  return { key: k, display: display || cleaned };
}

/**
 * Fast O(n) check: true iff strings are both >= 5 chars and differ by at most 1 edit
 */
export function levenshtein1(a, b) {
  if (a === b) return true;
  if (!a || !b || a.length < 5 || b.length < 5) return false;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > 1) return false;

  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < la && j < lb) {
    if (a[i] === b[j]) {
      i++;
      j++;
      continue;
    }
    edits++;
    if (edits > 1) return false;
    if (la > lb) i++;
    else if (lb > la) j++;
    else {
      i++;
      j++;
    }
  }
  if (i < la || j < lb) edits++;
  return edits <= 1;
}

function slugId(prefix, key) {
  const s = String(key || '')
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 42);
  return `${prefix}_${s || 'item'}`;
}

function shortPillarLabel(pillar) {
  const raw = String(pillar?.title || '').split('—')[0].split(':')[0].trim();
  const words = raw.replace(/^\d+[\.\)]\s*/, '').split(/\s+/).filter(Boolean);
  let out = words.slice(0, 3).join(' ');
  if (out.length > 26) {
    const cut = out.lastIndexOf(' ', 26);
    out = cut > 8 ? out.slice(0, cut) : out.slice(0, 26);
  }
  return out.replace(/[\s,&;:\-–—]+$/, '').replace(/\b(vs|and|of|the|a|an|for|in|to)\.?$/i, '').trim();
}

/**
 * Auto-builds 1-tap domain-smart collab presets for ANY SLA or non-SLA course
 */
export function buildCollabPresets(ses, curriculum) {
  const code = String(curriculum?.courseCode || 'SLA').toUpperCase();
  const hub = ses?.corridorHub || ses?.title || 'Today’s Site';
  const pillars = Array.isArray(ses?.stage1?.pillars) ? ses.stage1.pillars : [];
  const glossEntries = Array.isArray(curriculum?.glossary)
    ? curriculum.glossary
    : Object.values(curriculum?.glossary || {});
  const arena = Array.isArray(ses?.arenaItems) ? ses.arenaItems : [];

  // Extract 8 crisp lesson-relevant tappable Vocab Chips (pillars + best-matching glossary terms)
  const chipSet = new Set();
  for (const p of pillars.slice(0, 4)) {
    const lbl = shortPillarLabel(p);
    if (lbl && lbl.length >= 3) chipSet.add(lbl);
  }
  const sesCorpus = [
    ses?.title || '',
    ...pillars.map((p) => `${p?.title || ''} ${p?.body || ''}`),
    ...arena.slice(0, 6).map((q) => `${q?.stem || ''} ${(q?.options || []).join(' ')}`)
  ].join(' ').toLowerCase();
  const scoredGloss = glossEntries
    .map((g, idx) => {
      const t = String(g?.term || '').trim();
      if (!t || t.length > 24) return null;
      const tl = t.toLowerCase();
      let score = 0;
      if (sesCorpus.includes(tl)) score += 10;
      for (const w of tl.split(/\s+/)) {
        if (w.length >= 4 && sesCorpus.includes(w)) score += 2;
      }
      return { t, score, idx };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.idx - b.idx);
  for (const g of scoredGloss) {
    if (chipSet.size >= 8) break;
    chipSet.add(g.t);
  }
  const vocabChips = [...chipSet].slice(0, 8);

  const isSafety = code === 'HSE215' || code === 'OHS113';
  const isEng = code === 'ENG101' || code === 'ENG201';
  const isSoft = code === 'SSK103';

  const cloudPrompt = isSafety
    ? `1–2 words: biggest hazard or control at ${hub}?`
    : isEng
    ? `1–2 words: key phrase from ${ses?.code || 'today'}?`
    : isSoft
    ? `1–2 words: best habit for a calm team at ${hub}?`
    : `1–2 words: biggest risk or takeaway at ${hub}?`;

  const boardCols = isSafety
    ? ['Hazard / Gap', 'Best Control']
    : isEng
    ? ['Common Mistake', 'Clear Phrase']
    : isSoft
    ? ['Unhelpful Habit', 'Smart Response']
    : ['Main Problem', 'Best Fix'];

  const matrixAxes = isSafety
    ? { xLow: 'Low Risk', xHigh: 'High Risk', yLow: 'Low Urgency', yHigh: 'Act Now' }
    : { xLow: 'Low Effort', xHigh: 'High Effort', yLow: 'Low Impact', yHigh: 'High Impact' };

  const p0 = pillars[0] ? shortPillarLabel(pillars[0]) : 'Core Rule';
  const p1 = pillars[1] ? shortPillarLabel(pillars[1]) : 'Key Check';

  const cloudSeeds = [
    { id: 'seed_c1', text: p0, col: 0, isSeed: true, isTrap: false },
    { id: 'seed_c2', text: p1, col: 0, isSeed: true, isTrap: false },
    { id: 'seed_c3', text: isSafety ? 'Ignore alarms' : 'Skip checking', col: 0, isSeed: true, isTrap: true }
  ];

  const boardSeeds1 = [
    { id: 'seed_b1', text: `Check ${p0} before starting the shift.`, col: 0, isSeed: true, isTrap: false },
    { id: 'seed_b2', text: `Review ${p1} with the supervisor.`, col: 0, isSeed: true, isTrap: false },
    { id: 'seed_b3', text: `Wait until next week to fix errors. (Trap!)`, col: 0, isSeed: true, isTrap: true }
  ];

  const boardSeeds2 = [
    { id: 'seed_d1', text: `Rushing past ${p0} checks`, col: 0, isSeed: true, isTrap: false },
    { id: 'seed_d2', text: `Use ${p1} before approving work`, col: 1, isSeed: true, isTrap: false },
    { id: 'seed_d3', text: `Skip the report if nobody saw it. (Trap!)`, col: 1, isSeed: true, isTrap: true }
  ];

  const mcqPresets = arena.slice(0, 3).map((q, qi) => ({
    key: `MCQ_${qi}`,
    mode: 'poll',
    label: `📊 Q${qi + 1} Check`,
    prompt: q.stem,
    options: (q.options || []).slice(0, 4),
    correctAns: typeof q.ans === 'number' ? q.ans : -1,
    rationale: q.rationale || '',
    isSpectrum: false
  }));

  return {
    vocabChips,
    presets: [
      {
        key: 'CLOUD_MAIN',
        mode: 'cloud',
        label: '☁️ Word Cloud',
        prompt: cloudPrompt,
        cols: ['Keywords'],
        vocabChips,
        seeds: cloudSeeds
      },
      {
        key: 'BOARD_1COL',
        mode: 'board',
        label: '📌 Idea Wall',
        prompt: `Share 1 short idea or tip for ${hub}:`,
        cols: ['Class Ideas'],
        vocabChips,
        seeds: boardSeeds1
      },
      {
        key: 'BOARD_2COL',
        mode: 'board',
        label: `📌 ${boardCols[0]} / ${boardCols[1]}`,
        prompt: `Post a note in the best column for ${ses?.code || 'today'}:`,
        cols: boardCols,
        vocabChips,
        seeds: boardSeeds2
      },
      {
        key: 'MATRIX_2X2',
        mode: 'matrix',
        label: `📍 2×2 Matrix`,
        prompt: isSafety
          ? `Tap where ${p0} sits on Risk vs. Urgency:`
          : `Tap where ${p0} sits on Effort vs. Impact:`,
        axes: matrixAxes,
        cols: []
      },
      {
        key: 'VOTE_ABCD',
        mode: 'poll',
        label: '📊 A / B / C / D',
        prompt: 'Pick the best option shown on the board:',
        options: ['A', 'B', 'C', 'D'],
        correctAns: -1,
        rationale: '',
        isSpectrum: false
      },
      {
        key: 'VOTE_CONF',
        mode: 'poll',
        label: '📈 1–5 Confidence',
        prompt: `How ready do you feel with ${p0}?`,
        options: ['1 Need Help', '2 Shaky', '3 Okay', '4 Good', '5 Ready!'],
        correctAns: -1,
        rationale: '',
        isSpectrum: true
      },
      ...mcqPresets
    ]
  };
}

/**
 * Single-Aggregator Reducer (runs ONLY on the Teacher lease-holder tab!)
 * Produces:
 *   - summary: compact public map written to /rooms/{roomCode}.liveCollab.summary (<12 KB, zero PII when anon!)
 *   - pendingList: private array of unapproved free-text entries (for Teacher Phone Remote Peek modal ONLY)
 *   - teacherAuthorMap: private lookup entryId -> { displayName, uid } (strictly in-memory on Teacher device)
 */
export function aggregateCollabResponses(liveCollab, responsesList = [], prevSummary = null, forceResort = false) {
  const mode = liveCollab?.mode || 'cloud';
  const roundId = Number(liveCollab?.roundId || 1);
  const holdMode = liveCollab?.holdMode !== false; // default true (Risk-Tiered Hybrid!)
  const hiddenSet = new Set(liveCollab?.hiddenIds || []);
  const pinnedSet = new Set(liveCollab?.pinnedIds || []);
  const approvedSet = new Set(liveCollab?.approvedIds || []);
  const seeds = Array.isArray(liveCollab?.seeds) ? liveCollab.seeds : [];

  const relevant = responsesList.filter((r) => Number(r?.roundId || 0) === roundId);
  const distinctUids = new Set();
  const pendingList = [];
  const teacherAuthorMap = {};

  // Helper to record private teacher attribution
  const trackAuthor = (itemId, resp) => {
    if (!itemId) return;
    if (!teacherAuthorMap[itemId]) teacherAuthorMap[itemId] = [];
    const name = String(resp.displayName || 'Student').slice(0, 40);
    if (!teacherAuthorMap[itemId].some((x) => x.uid === resp.uid)) {
      teacherAuthorMap[itemId].push({ uid: resp.uid, displayName: name });
    }
  };

  // --- MODE: POLL / SPECTRUM ---
  if (mode === 'poll') {
    const opts = Array.isArray(liveCollab?.options) ? liveCollab.options : ['A', 'B', 'C', 'D'];
    const counts = opts.map(() => 0);
    let totalVotes = 0;
    for (const r of relevant) {
      if (typeof r.choice === 'number' && r.choice >= 0 && r.choice < opts.length) {
        counts[r.choice]++;
        totalVotes++;
        distinctUids.add(r.uid);
      }
    }
    return {
      summary: { n: distinctUids.size, counts, totalVotes, items: [], dots: [], centroid: null, ts: Date.now() },
      pendingList: [],
      teacherAuthorMap: {}
    };
  }

  // --- MODE: 2x2 MATRIX ---
  if (mode === 'matrix') {
    const dots = [];
    let sx = 0;
    let sy = 0;
    for (const r of relevant) {
      if (Array.isArray(r.xy) && r.xy.length === 2) {
        const x = Math.max(0, Math.min(100, Math.round(Number(r.xy[0]) || 0)));
        const y = Math.max(0, Math.min(100, Math.round(Number(r.xy[1]) || 0)));
        if (dots.length < 40) dots.push([x, y]);
        sx += x;
        sy += y;
        distinctUids.add(r.uid);
      }
    }
    const centroid = dots.length > 0 ? [Math.round(sx / dots.length), Math.round(sy / dots.length)] : null;
    return {
      summary: { n: distinctUids.size, dots, centroid, counts: [], totalVotes: 0, items: [], ts: Date.now() },
      pendingList: [],
      teacherAuthorMap: {}
    };
  }

  // --- MODE: CLOUD OR BOARD ---
  const itemsById = new Map(); // id -> { id, text, key, count, col, pinned, isSeed, isTrap, author, voterUids }

  const ensureItem = (id, init) => {
    if (!itemsById.has(id)) {
      itemsById.set(id, {
        id,
        text: init.text,
        key: init.key || id,
        count: init.count ?? 0,
        col: Number(init.col || 0),
        pinned: pinnedSet.has(id),
        isSeed: !!init.isSeed,
        isTrap: !!init.isTrap,
        author: init.author || '',
        voterUids: new Set()
      });
    }
    return itemsById.get(id);
  };

  // Seed entries auto-appear when < 5 distinct active respondents (solo/small class rescue!)
  const realResponderCount = new Set(
    relevant
      .filter((r) => (Array.isArray(r.entries) && r.entries.length > 0) || (Array.isArray(r.echoIds) && r.echoIds.length > 0))
      .map((r) => r.uid)
  ).size;

  if (realResponderCount < 5) {
    for (const s of seeds) {
      if (hiddenSet.has(s.id)) continue;
      ensureItem(s.id, {
        text: cleanCollabText(s.text, mode === 'cloud' ? 40 : 120),
        key: mode === 'cloud' ? canonicalizeWord(s.text).key : s.id,
        count: 0,
        col: Number(s.col || 0),
        isSeed: true,
        isTrap: !!s.isTrap,
        author: ''
      });
    }
  }

  // Pass 1: Collect entries from all respondents
  for (const r of relevant) {
    const entries = Array.isArray(r.entries) ? r.entries.slice(0, 3) : [];
    const echos = Array.isArray(r.echoIds) ? r.echoIds.slice(0, 8) : [];
    if (entries.length || echos.length) distinctUids.add(r.uid);

    for (const ent of entries) {
      const text = cleanCollabText(ent?.text, mode === 'cloud' ? 40 : 120);
      if (!text) continue;
      const isChip = !!ent?.isChip;
      const col = Math.max(0, Math.min(1, Number(ent?.col || 0)));

      let itemId;
      let canonKey = '';
      let displayText = text;
      if (mode === 'cloud') {
        const c = canonicalizeWord(text);
        if (!c.key) continue;
        canonKey = c.key;
        displayText = c.display;
        // Zero-API Levenshtein-1 fuzzy merge into any existing live cloud key
        let matchedId = null;
        for (const [eid, ex] of itemsById.entries()) {
          if (levenshtein1(ex.key, canonKey)) {
            matchedId = eid;
            break;
          }
        }
        itemId = matchedId || slugId('w', canonKey);
      } else {
        itemId = String(ent?.id || slugId('b', `${r.uid.slice(0, 6)}_${text.slice(0, 12)}`)).slice(0, 64);
      }

      if (hiddenSet.has(itemId)) continue;
      if (containsBlockedText(text)) continue;

      trackAuthor(itemId, r);

      // Risk-Tiered Hybrid Moderation: chips always instant-live; typed free-text held when holdMode ON unless approved
      if (!isChip && holdMode && !approvedSet.has(itemId)) {
        if (!pendingList.some((p) => p.id === itemId)) {
          pendingList.push({
            id: itemId,
            text: displayText,
            col,
            uid: r.uid,
            displayName: String(r.displayName || 'Student').slice(0, 40)
          });
        }
        continue;
      }

      const item = ensureItem(itemId, {
        text: displayText,
        key: canonKey || itemId,
        count: 0,
        col,
        isSeed: false,
        author: r.anon === false ? String(r.displayName || '').slice(0, 32) : ''
      });
      if (!item.voterUids.has(r.uid)) {
        item.voterUids.add(r.uid);
        item.count++;
      }
      // Show author only if respondent explicitly opted out of anon
      if (mode === 'board' && r.anon === false && !item.author) {
        item.author = String(r.displayName || '').slice(0, 32);
      }
    }
  }

  // Pass 2: Apply idempotent Tap-to-Echo (+1) votes (1 vote per UID per item!)
  for (const r of relevant) {
    const echos = Array.isArray(r.echoIds) ? r.echoIds.slice(0, 8) : [];
    for (const eid of echos) {
      if (hiddenSet.has(eid)) continue;
      const item = itemsById.get(eid);
      if (item && !item.voterUids.has(r.uid)) {
        item.voterUids.add(r.uid);
        item.count++;
        trackAuthor(eid, r);
      }
    }
  }

  // Clean public items (strip voterUids & private identity)
  let list = [...itemsById.values()].map((it) => ({
    id: it.id,
    text: it.text.slice(0, mode === 'cloud' ? 38 : 115),
    count: it.count,
    col: it.col,
    pinned: pinnedSet.has(it.id),
    isSeed: it.isSeed,
    isTrap: it.isTrap,
    author: mode === 'board' ? (it.author || '') : ''
  }));

  // Grow-in-place stability: preserve previous order unless forceResort or frozen
  const prevOrder = new Map(((prevSummary && prevSummary.items) || []).map((it, idx) => [it.id, idx]));
  if (forceResort || !prevOrder.size || liveCollab?.frozen) {
    list.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || b.count - a.count || a.text.localeCompare(b.text));
  } else {
    list.sort((a, b) => {
      if (a.pinned !== b.pinned) return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);
      const pa = prevOrder.has(a.id) ? prevOrder.get(a.id) : 9999;
      const pb = prevOrder.has(b.id) ? prevOrder.get(b.id) : 9999;
      if (pa !== pb) return pa - pb;
      return b.count - a.count;
    });
  }

  list = list.slice(0, 40);

  return {
    summary: {
      n: distinctUids.size,
      items: list,
      dots: [],
      centroid: null,
      counts: [],
      totalVotes: 0,
      ts: Date.now()
    },
    pendingList: pendingList.slice(0, 40),
    teacherAuthorMap
  };
}
