/**
 * Live Classroom Random-Interaction Mixer + Unlimited Practice + Online Mock Exam Engine
 * Pure ES module (zero Firebase imports — safe for Node unit tests and browser).
 */

const CODE_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 unambiguous chars (no 0/O/1/I)

/**
 * Deterministic 2-char speakable check-in code per student UID (e.g. "K7", "M4").
 */
export function studentCode(uid) {
  const s = String(uid || 'anon');
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const u = h >>> 0;
  return CODE_ALPHA[u % CODE_ALPHA.length] + CODE_ALPHA[(u >>> 5) % CODE_ALPHA.length];
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pairKey(a, b) {
  return [String(a), String(b)].sort().join('|');
}

function fallbackMixerPrompts(ses) {
  const title = ses?.title || 'today\'s lesson';
  const baseQ = ses?.liveJigsaw?.mission || `Ask your partner 1 workplace question using ${title}.`;
  return [
    { q: baseQ, clue: 'Answer in 2 clear sentences using today\'s rule.' },
    { q: `Give 1 real Jeddah or Riyadh work example for ${ses?.code || 'this lesson'}.`, clue: 'Ask 1 follow-up question: Why? / When? / Where?' },
    { q: `Spot and fix 1 common mistake from ${title}.`, clue: 'Agree on the right sentence together and say it aloud.' },
    { q: `Tell your partner 1 thing you must or should do on a morning shift.`, clue: 'Reply politely and add 1 extra tip.' }
  ];
}

/**
 * Build random non-repeating Speed-Talk Pairs (or 1 trio if odd count).
 */
export function buildSpeedPairsMixer({ onlineStudents = [], ses = {}, round = 1, prevPairs = [] } = {}) {
  const students = onlineStudents.filter((s) => s && s.uid);
  const prevSet = new Set(prevPairs || []);
  const prompts = Array.isArray(ses?.mixerPrompts) && ses.mixerPrompts.length ? ses.mixerPrompts : fallbackMixerPrompts(ses);

  // Try up to 16 shuffles to minimize repeat pairs from prior rounds
  let bestGroups = [];
  let bestRepeats = Infinity;
  for (let attempt = 0; attempt < 16; attempt += 1) {
    const pool = shuffle(students);
    const groups = [];
    for (let i = 0; i < pool.length; i += 2) {
      if (i + 3 === pool.length) {
        groups.push([pool[i], pool[i + 1], pool[i + 2]]);
        break;
      }
      if (i + 1 < pool.length) groups.push([pool[i], pool[i + 1]]);
      else groups.push([pool[i]]);
    }
    let repeats = 0;
    for (const g of groups) {
      for (let a = 0; a < g.length; a += 1) {
        for (let b = a + 1; b < g.length; b += 1) {
          if (prevSet.has(pairKey(g[a].uid, g[b].uid))) repeats += 1;
        }
      }
    }
    if (repeats < bestRepeats) {
      bestRepeats = repeats;
      bestGroups = groups;
      if (repeats === 0) break;
    }
  }

  const nextHistory = new Set(prevPairs || []);
  const assignments = {};
  const pairsSummary = [];

  bestGroups.forEach((group, gIdx) => {
    const pObj = prompts[(gIdx + round - 1) % prompts.length] || prompts[0];
    const promptQ = typeof pObj === 'string' ? pObj : (pObj?.q || pObj?.question || '');
    const promptClue = typeof pObj === 'string'
      ? 'Answer in 2 clear sentences and give 1 Saudi workplace example.'
      : (pObj?.clue || pObj?.followUp || 'Answer in 2 clear English sentences.');
    for (let a = 0; a < group.length; a += 1) {
      for (let b = a + 1; b < group.length; b += 1) {
        nextHistory.add(pairKey(group[a].uid, group[b].uid));
      }
    }
    group.forEach((member, mIdx) => {
      const others = group.filter((_, oi) => oi !== mIdx);
      const isSolo = group.length === 1;
      const isA = mIdx === 0;
      assignments[member.uid] = {
        pairNum: gIdx + 1,
        myName: member.displayName || member.name || 'Student',
        myCode: studentCode(member.uid),
        partnerNames: isSolo ? ['Your Instructor (1-on-1)'] : others.map((o) => o.displayName || o.name || 'Classmate'),
        partnerCodes: isSolo ? ['T1'] : others.map((o) => studentCode(o.uid)),
        isSoloMode: isSolo,
        role: isSolo
          ? 'Solo 1-on-1 Speaker'
          : isA
          ? 'Partner A (Ask First)'
          : mIdx === 1
          ? 'Partner B (Answer + Clue)'
          : 'Partner C (Coach & Check)',
        prompt: isA ? promptQ : promptClue,
        followUp: isSolo
          ? 'Talk directly with your instructor and answer the follow-up question aloud!'
          : isA
          ? 'Listen carefully, then swap roles!'
          : `Check your partner's sentence: does it use today's rule?`
      };
    });
    pairsSummary.push({
      pairNum: gIdx + 1,
      names: group.map((g) => g.displayName || g.name || 'Student'),
      codes: group.map((g) => studentCode(g.uid)),
      prompt: promptQ
    });
  });

  return {
    active: true,
    mode: 'SPEED_PAIRS',
    round: Number(round) || 1,
    sessionCode: ses?.code || '',
    startedAt: Date.now(),
    pairHistory: Array.from(nextHistory).slice(-180),
    assignments,
    pairsSummary,
    doneUids: []
  };
}

function fallbackHalfSentences(ses) {
  const pillars = ses?.stage1?.pillars || [];
  const pairs = pillars.slice(0, 4).map((p) => {
    const title = String(p.title || 'Key Rule').trim();
    const desc = String(p.body || p.desc || 'check the workplace rule.').split(/—|Example:/i)[0].trim();
    return [`In ${ses?.code || 'class'}, ${title} means...`, `...${desc.slice(0, 68)}`];
  });
  while (pairs.length < 4) {
    pairs.push([
      'Could you please tell me...',
      '...what time the morning shift starts?'
    ]);
  }
  return pairs;
}

/**
 * Split half-sentences across online students so everyone walks around speaking aloud to find their match.
 */
export function buildHalfMatchMixer({ onlineStudents = [], ses = {} } = {}) {
  const students = shuffle(onlineStudents.filter((s) => s && s.uid));
  const rawPairs = Array.isArray(ses?.halfSentences) && ses.halfSentences.length >= 2
    ? ses.halfSentences
    : fallbackHalfSentences(ses);

  // Use enough distinct sentence pairs for half the class (or repeat cleanly if class > 2 * pairs)
  const pairCount = Math.max(1, Math.ceil(students.length / 2));
  const pickedPairs = [];
  for (let i = 0; i < pairCount; i += 1) {
    pickedPairs.push(rawPairs[i % rawPairs.length]);
  }

  // Create slots: LEFT / RIGHT for each pair
  const slots = [];
  pickedPairs.forEach((p, idx) => {
    slots.push({ pairId: idx + 1, side: 'LEFT', text: p[0], fullSentence: `${p[0].replace(/\.{3}$/, '')} ${p[1].replace(/^\.{3}/, '')}`.replace(/\s+/g, ' ').trim() });
    slots.push({ pairId: idx + 1, side: 'RIGHT', text: p[1], fullSentence: `${p[0].replace(/\.{3}$/, '')} ${p[1].replace(/^\.{3}/, '')}`.replace(/\s+/g, ' ').trim() });
  });
  const usableSlots = shuffle(slots.slice(0, students.length));

  // Map pairId + side -> partner's 2-char code (for verification)
  const codeByPairSide = new Map();
  students.forEach((st, i) => {
    const sl = usableSlots[i];
    if (!codeByPairSide.has(sl.pairId)) codeByPairSide.set(sl.pairId, { LEFT: [], RIGHT: [] });
    codeByPairSide.get(sl.pairId)[sl.side].push({ code: studentCode(st.uid), name: st.displayName || st.name || 'Classmate' });
  });

  const isSolo = students.length === 1;
  let instructorHalf = '';
  const assignments = {};
  students.forEach((st, i) => {
    const sl = usableSlots[i];
    const otherSide = sl.side === 'LEFT' ? 'RIGHT' : 'LEFT';
    const matches = (codeByPairSide.get(sl.pairId)?.[otherSide] || []);
    // If odd student left alone, allow matching same pairId any other code
    const fallbackMatches = matches.length
      ? matches
      : (codeByPairSide.get(sl.pairId)?.[sl.side] || []).filter((x) => x.code !== studentCode(st.uid));
    if (isSolo) {
      const pairObj = pickedPairs[0] || rawPairs[0];
      instructorHalf = sl.side === 'LEFT' ? pairObj[1] : pairObj[0];
    }
    assignments[st.uid] = {
      pairId: sl.pairId,
      side: sl.side,
      myName: st.displayName || st.name || 'Student',
      myCode: studentCode(st.uid),
      text: sl.text,
      fullSentence: sl.fullSentence,
      isSoloMode: isSolo,
      matchCodes: isSolo ? ['T1'] : fallbackMatches.map((m) => m.code),
      matchNames: isSolo ? ['Your Instructor'] : fallbackMatches.map((m) => m.name)
    };
  });

  return {
    active: true,
    mode: 'HALF_MATCH',
    round: 1,
    sessionCode: ses?.code || '',
    startedAt: Date.now(),
    isSoloMode: isSolo,
    instructorHalf,
    assignments,
    matchedUids: []
  };
}

function fallbackBingoPrompts(ses) {
  return [
    'Find someone who wakes up before 6:30 AM.',
    'Find someone who can give 1 polite workplace question.',
    'Find someone who worked or trained near a port or warehouse.',
    'Find someone who can name 2 key words from today\'s lesson.'
  ];
}

/**
 * 2x2 "Find Someone Who..." live speaking Bingo with classmate code verification.
 */
export function buildFindSomeoneBingoMixer({ onlineStudents = [], ses = {} } = {}) {
  const students = onlineStudents.filter((s) => s && s.uid);
  const pool = Array.isArray(ses?.bingoPrompts) && ses.bingoPrompts.length >= 4
    ? ses.bingoPrompts
    : fallbackBingoPrompts(ses);

  const smallClassMode = students.length <= 3;
  const validCodes = {};
  students.forEach((st) => {
    validCodes[studentCode(st.uid)] = st.displayName || st.name || 'Classmate';
  });
  if (smallClassMode) {
    validCodes.T1 = 'Instructor';
  }

  const assignments = {};
  students.forEach((st) => {
    assignments[st.uid] = {
      myName: st.displayName || st.name || 'Student',
      myCode: studentCode(st.uid),
      cells: shuffle(pool).slice(0, 4)
    };
  });

  return {
    active: true,
    mode: 'BINGO',
    round: 1,
    sessionCode: ses?.code || '',
    startedAt: Date.now(),
    smallClassMode,
    validCodes,
    assignments,
    bingoUids: []
  };
}

/**
 * 15-second hot-potato Word Bomb prompt pushed to all student phones simultaneously.
 */
export function buildWordBombMixer({ ses = {}, wordBombs = [], round = 1 } = {}) {
  const list = (Array.isArray(wordBombs) && wordBombs.length)
    ? wordBombs
    : [`Name 3 English words about ${ses?.title || 'workplace English'}!`];
  const prompt = list[Math.floor(Math.random() * list.length)];
  return {
    active: true,
    mode: 'WORD_BOMB',
    round: Number(round) || 1,
    sessionCode: ses?.code || '',
    startedAt: Date.now(),
    seconds: 15,
    prompt: typeof prompt === 'string' ? prompt : (prompt.prompt || String(prompt))
  };
}

// Safe contextual name/city variation so repeated practice always feels fresh without altering grammar/answers
const CITY_SWAPS = [
  ['Jeddah', 'Dammam'],
  ['Riyadh', 'Yanbu'],
  ['Dammam', 'Jeddah'],
  ['Yanbu', 'Riyadh']
];

function applyLightContextSwap(stem, variantSeed) {
  let out = String(stem || '');
  if (!out || variantSeed % 2 === 0) return out;
  const swap = CITY_SWAPS[variantSeed % CITY_SWAPS.length];
  if (out.includes(swap[0])) {
    out = out.replace(swap[0], swap[1]);
  }
  return out;
}

function shuffleMcqOptions(q, variantSeed = 0) {
  const origOpts = Array.isArray(q.options) ? q.options : [];
  const tagged = origOpts.map((text, idx) => ({ text, isRight: idx === Number(q.answer) }));
  const mixed = shuffle(tagged);
  return {
    ...q,
    stem: applyLightContextSwap(q.stem, variantSeed),
    options: mixed.map((o) => o.text),
    answer: Math.max(0, mixed.findIndex((o) => o.isRight)),
    variantTag: variantSeed % 2 === 1 ? 'Fresh Variant' : 'Practice Set'
  };
}

function normStemKey(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function extractUnitNumbersFromLabel(label) {
  const out = new Set();
  const text = String(label || '');
  const rangeRe = /\bUnits?\s+(\d+)\s*[–\-&]\s*(\d+)\b/gi;
  let m;
  while ((m = rangeRe.exec(text)) !== null) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    if (Number.isFinite(a) && Number.isFinite(b) && a <= b && b - a <= 20) {
      for (let i = a; i <= b; i += 1) out.add(i);
    }
  }
  const singleRe = /\bUnits?\s+(\d+)[A-Z]?\b/gi;
  while ((m = singleRe.exec(text)) !== null) {
    const n = Number(m[1]);
    if (Number.isFinite(n)) out.add(n);
  }
  return out;
}

function matchPracticeBankToSession(practiceBank = [], session = null) {
  const mcqs = practiceBank.filter((q) => q.type === 'MCQ' && Array.isArray(q.options) && q.options.length >= 4);
  const ref = String(session?.unitRef || '');
  if (!ref || !mcqs.length) return [];

  // 1) Check exact sub-units (e.g. OHS113 "Unit 3A", "Unit 5B") when present in the bank
  const subMatches = [];
  const subRe = /\bUnits?\s+(\d+[A-Z])\b/gi;
  let m;
  while ((m = subRe.exec(ref)) !== null) {
    subMatches.push(m[1].toUpperCase());
  }
  if (subMatches.length) {
    const subSet = new Set(subMatches.map((s) => `unit ${s.toLowerCase()}`));
    const exactSub = mcqs.filter((q) => subSet.has(String(q.unit || '').trim().toLowerCase()));
    if (exactSub.length) return exactSub;
  }

  // 2) Match parent unit numbers (handles ranges like "Units 7–9", "Units 4–7", and "Unit 6&7")
  const targetNums = extractUnitNumbersFromLabel(ref);
  if (!targetNums.size) return [];

  return mcqs.filter((q) => {
    const qNums = extractUnitNumbersFromLabel(q.unit);
    for (const n of qNums) {
      if (targetNums.has(n)) return true;
    }
    return false;
  });
}

const FOCUS_STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'this', 'that', 'from', 'your', 'into', 'when', 'what', 'which',
  'about', 'every', 'always', 'never', 'unit', 'lesson', 'core', 'step', 'rule', 'work', 'team',
  'staff', 'are', 'was', 'were', 'has', 'have', 'had', 'not', 'but', 'you', 'they', 'their',
  'them', 'then', 'than', 'also', 'only', 'just', 'more', 'most', 'very', 'can', 'use', 'used',
  'using', 'make', 'makes', 'help', 'helps', 'stop', 'stops', 'one', 'two', 'three', 'four',
  'five', 'all', 'any', 'who', 'why', 'how', 'where', 'our', 'out', 'over', 'before', 'after',
  'each', 'both', 'same', 'first', 'next', 'last', 'keep', 'good', 'best', 'bad', 'right',
  'wrong', 'real', 'time', 'day', 'daily', 'new', 'old', 'shift', 'port', 'warehouse', 'workplace',
  'saudi', 'jeddah', 'riyadh', 'dammam', 'yanbu', 'neom', 'slot', 'idea', 'point', 'check',
  'part', 'parts', 'ways', 'way', 'kind', 'type', 'types', 'vs', 'etc', 'show', 'shows', 'give',
  'gives', 'clear', 'action', 'main', 'key', 'trap', 'traps', 'fix', 'fixes', 'note', 'notes'
]);

const SPECIAL_DOMAIN_PATTERNS = [
  'v-ing', 'verb-ing', 'v3', 'am/is/are', 'have/has/had', 'do/does/did', 'for/since',
  '5x5', 'ppe', 'hrsd', 'pdca', 'rpa', 'iot', 'rfid', 'esim', 'gps', 'sku', '7 c',
  'hitl', 'kpi', 'swot', 'smart', 'gantt', 'agv', 'api', 'etl', 'pdf', 'csv', 'b2b',
  'ltir', 'trir', 'ptw', 'ssow', 'loto', 'pat', 'rcd', 'puwer', 'coshh', 'ghs', 'sds',
  'lev', 'tile', 'dse', 'havs', 'wbv', 'aie', 'esg', 'capa', 'ert', 'roi', 'mwan', 'gosi',
  'iso 14001', 'iso 45001', 'ilo-osh'
];

export function splitPillarRuleAndExample(body) {
  const clean = String(body || '').replace(/\s+/g, ' ').trim();
  if (!clean) return { rule: '', example: '' };
  const m = clean.match(/^(.*?)\s*(?:[—–\-]\s*(?:e\.g\.|example)|(?:e\.g\.|\bexample\s*:))\s*:?\s*(.+)$/i);
  if (m && m[1].trim().length >= 8 && m[2].trim().length >= 4) {
    const example = m[2].trim().replace(/^["']|["']$/g, '').trim();
    return { rule: m[1].trim(), example };
  }
  return { rule: clean, example: '' };
}

function tokenizeForFocus(text) {
  const lower = String(text || '').toLowerCase();
  const out = new Set();
  for (const pat of SPECIAL_DOMAIN_PATTERNS) {
    if (lower.includes(pat)) out.add(pat);
  }
  const words = lower.match(/[a-z0-9][a-z0-9\-/']{1,}/g) || [];
  for (let w of words) {
    w = w.replace(/^['\-/]+|['\-/]+$/g, '');
    if (w.length < 3) continue;
    if (FOCUS_STOPWORDS.has(w)) continue;
    out.add(w);
    if (w.length >= 5 && w.endsWith('s') && !w.endsWith('ss')) out.add(w.slice(0, -1));
  }
  return out;
}

function scoreQuestionForPillar(qText, pillars = [], targetIdx = 0) {
  const lower = String(qText || '').toLowerCase();
  if (!lower || !pillars[targetIdx]) return { targetScore: 0, bestOtherScore: 0 };

  const titleSets = pillars.map((p) => tokenizeForFocus(p.title));
  const bodySets = pillars.map((p) => tokenizeForFocus(p.body));
  const docFreq = new Map();
  pillars.forEach((_, idx) => {
    const union = new Set([...titleSets[idx], ...bodySets[idx]]);
    union.forEach((tok) => docFreq.set(tok, (docFreq.get(tok) || 0) + 1));
  });

  const qTokens = tokenizeForFocus(lower);
  const scores = pillars.map((_, idx) => {
    let sc = 0;
    for (const tok of titleSets[idx]) {
      const hit = qTokens.has(tok) || (tok.includes(' ') || tok.includes('/') ? lower.includes(tok) : false);
      if (hit) sc += (docFreq.get(tok) || 1) === 1 ? 2.5 : 0.9;
    }
    for (const tok of bodySets[idx]) {
      if (titleSets[idx].has(tok)) continue;
      const hit = qTokens.has(tok) || (tok.includes(' ') || tok.includes('/') ? lower.includes(tok) : false);
      if (hit) sc += (docFreq.get(tok) || 1) === 1 ? 1.5 : 0.6;
    }
    return sc;
  });

  const targetScore = scores[targetIdx] || 0;
  let bestOtherScore = 0;
  scores.forEach((sc, idx) => {
    if (idx !== targetIdx && sc > bestOtherScore) bestOtherScore = sc;
  });
  return { targetScore, bestOtherScore };
}

function buildRuleCheckItem(pillars, targetIdx, round, unitLabel) {
  const target = pillars[targetIdx];
  const parsedPillars = pillars.map((p) => ({ title: p.title, ...splitPillarRuleAndExample(p.body) }));
  const reverse = round % 2 === 1;
  const seed = Math.floor(Math.random() * 10000);
  if (!reverse) {
    const opts = parsedPillars.map((pp) => pp.rule || pp.title);
    const base = {
      id: `focus_rule_${unitLabel}_${targetIdx}_${round}`,
      kindLabel: '💡 Rule Check',
      unit: `${unitLabel} • Point ${targetIdx + 1}`,
      stem: `Which rule best explains "${target.title}"?`,
      options: opts,
      answer: targetIdx,
      coaching: `${target.title}: ${target.body}`
    };
    return shuffleMcqOptions(base, seed);
  }
  const targetParsed = parsedPillars[targetIdx];
  const opts = parsedPillars.map((pp) => pp.title);
  const base = {
    id: `focus_rule_rev_${unitLabel}_${targetIdx}_${round}`,
    kindLabel: '💡 Rule Check',
    unit: `${unitLabel} • Point ${targetIdx + 1}`,
    stem: `Which lesson point matches this rule: "${targetParsed.rule}"?`,
    options: opts,
    answer: targetIdx,
    coaching: `${target.title}: ${target.body}`
  };
  return shuffleMcqOptions(base, seed);
}

function buildContrastCheckItem(pillars, targetIdx, round, variantOffset, unitLabel) {
  const target = pillars[targetIdx];
  const targetParsed = splitPillarRuleAndExample(target.body);
  const others = pillars
    .map((p, idx) => ({ p, idx, parsed: splitPillarRuleAndExample(p.body) }))
    .filter((o) => o.idx !== targetIdx);

  const isYes = (round + variantOffset) % 2 === 0 || !others.length;
  if (isYes) {
    const shown = targetParsed.example ? `"${targetParsed.example}"` : `"${targetParsed.rule}"`;
    return {
      id: `focus_contrast_y_${unitLabel}_${targetIdx}_${round}_${variantOffset}`,
      kindLabel: '🔍 Spot the Mix-Up',
      unit: `${unitLabel} • Point ${targetIdx + 1}`,
      stem: `Does this match "${target.title}"? — ${shown}`,
      options: [
        `✅ Yes — this is ${target.title}`,
        '❌ No — this belongs to a different point'
      ],
      answer: 0,
      coaching: `Yes! ${target.title}: ${target.body}`,
      variantTag: 'Check Understanding'
    };
  }

  const pick = others[(Math.floor((round + variantOffset) / 2) + variantOffset) % others.length];
  const shown = pick.parsed.example ? `"${pick.parsed.example}"` : `"${pick.parsed.rule}"`;
  return {
    id: `focus_contrast_n_${unitLabel}_${targetIdx}_${round}_${variantOffset}`,
    kindLabel: '🔍 Spot the Mix-Up',
    unit: `${unitLabel} • Point ${targetIdx + 1}`,
    stem: `Does this match "${target.title}"? — ${shown}`,
    options: [
      `✅ Yes — this is ${target.title}`,
      `❌ No — this is actually ${pick.p.title}`
    ],
    answer: 1,
    coaching: `Good catch! That is "${pick.p.title}", not "${target.title}". ${target.title}: ${targetParsed.rule}`,
    variantTag: 'Mix-Up Trap'
  };
}

/**
 * Build a focused single-point learning & practice drill (100% focused on ONE teaching point).
 */
export function buildSinglePointDrill(session, pillarIdx, practiceBank = [], { round = 0, count = 4 } = {}) {
  const pillars = Array.isArray(session?.stage1?.pillars) ? session.stage1.pillars : [];
  const idx = Number(pillarIdx);
  if (!Number.isInteger(idx) || idx < 0 || idx >= pillars.length) return [];

  const target = pillars[idx];
  const targetParsed = splitPillarRuleAndExample(target.body);
  const defaultCoaching = `${target.title}: ${targetParsed.rule || target.body}`;
  const unitLabel = session?.code ? `Lesson ${session.code}` : 'This Lesson';
  const items = [];
  items.push(buildRuleCheckItem(pillars, idx, round, unitLabel));
  if (count >= 2) {
    items.push(buildContrastCheckItem(pillars, idx, round, 0, unitLabel));
  }

  // Collect strictly point-matched workplace MCQs from arenaItems, cases, and matching unit PRACTICE_150Q
  const seen = new Set();
  const candidates = [];
  const pushCandidate = (q, fallbackUnit) => {
    if (!q || !Array.isArray(q.options) || q.options.length < 4) return;
    const ansIdx = typeof q.answer === 'number' ? q.answer : typeof q.ans === 'number' ? q.ans : -1;
    if (ansIdx < 0 || ansIdx >= q.options.length) return;
    const key = normStemKey(q.stem);
    if (!key || seen.has(key)) return;
    seen.add(key);
    const fullText = `${q.stem || ''} ${q.options[ansIdx] || ''} ${q.rationale || q.coaching || ''}`;
    const { targetScore, bestOtherScore } = scoreQuestionForPillar(fullText, pillars, idx);
    if (targetScore > 0 && targetScore >= bestOtherScore) {
      candidates.push({
        strictWin: targetScore > bestOtherScore ? 1 : 0,
        margin: targetScore - bestOtherScore,
        targetScore,
        item: {
          id: q.id || `sp_${session?.code || 'L'}_${idx}_${candidates.length}`,
          kindLabel: '🎯 Apply This Point',
          unit: q.unit || fallbackUnit,
          stem: q.stem,
          options: q.options,
          answer: ansIdx,
          coaching: String(q.coaching || q.rationale || '').trim() || defaultCoaching
        }
      });
    }
  };

  (Array.isArray(session?.arenaItems) ? session.arenaItems : []).forEach((it) => pushCandidate(it, unitLabel));
  (Array.isArray(session?.cases) ? session.cases : []).forEach((it) => pushCandidate(it, unitLabel));
  matchPracticeBankToSession(practiceBank, session).forEach((q) => pushCandidate(q, q.unit || unitLabel));

  candidates.sort((a, b) => b.strictWin - a.strictWin || b.margin - a.margin || b.targetScore - a.targetScore);

  const seed = Math.floor(Math.random() * 10000);
  const need = Math.max(0, count - items.length);
  const pickedFromBank = [];
  if (candidates.length > 0 && need > 0) {
    const start = (round * need) % candidates.length;
    const take = Math.min(need, candidates.length);
    for (let i = 0; i < take; i += 1) {
      const chosen = candidates[(start + i) % candidates.length].item;
      pickedFromBank.push(shuffleMcqOptions(chosen, seed + i));
    }
  }
  items.push(...pickedFromBank);

  // Fill any remaining slots ONLY with distinct contrast / reverse-rule checks on THIS SAME point
  let fillStep = 1;
  while (items.length < count) {
    if (fillStep % 2 === 1) {
      items.push(buildContrastCheckItem(pillars, idx, round, fillStep, unitLabel));
    } else {
      items.push(buildRuleCheckItem(pillars, idx, round + 1, unitLabel));
    }
    fillStep += 1;
  }

  return items.slice(0, count);
}

/**
 * Generate unlimited randomized MCQ drills across 4 explicit scopes:
 * - 'LESSON'  : active/selected lesson's arenaItems + matching unit MCQs (or 1 single point when pillarIdx is set)
 * - 'MIDTERM' : Pre-Midterm units only
 * - 'FINAL'   : Post-Midterm units only (non-cumulative)
 * - 'COURSE'  : Whole course (all units)
 */
export function buildUnlimitedPracticeSet(
  practiceBank = [],
  { scope = '', session = null, pillarIdx = null, exam = 'ALL', count = 5, round = 0 } = {}
) {
  const allMcqs = practiceBank.filter((q) => q.type === 'MCQ' && Array.isArray(q.options) && q.options.length >= 4);

  let resolvedScope = String(scope || '').trim().toUpperCase();
  if (!resolvedScope) {
    const legacy = String(exam || 'ALL').trim().toUpperCase();
    if (legacy === 'MIDTERM') resolvedScope = 'MIDTERM';
    else if (legacy === 'FINAL') resolvedScope = 'FINAL';
    else resolvedScope = 'COURSE';
  } else if (resolvedScope === 'ALL') {
    resolvedScope = 'COURSE';
  }

  if (resolvedScope === 'LESSON' && session && typeof pillarIdx === 'number' && Number.isInteger(pillarIdx) && pillarIdx >= 0) {
    return buildSinglePointDrill(session, pillarIdx, allMcqs, { round, count });
  }

  let pool = [];
  if (resolvedScope === 'LESSON' && session) {
    const seenStems = new Set();
    const arenaItems = Array.isArray(session.arenaItems) ? session.arenaItems : [];
    arenaItems.forEach((it, idx) => {
      if (!it || !Array.isArray(it.options) || it.options.length < 4 || typeof it.ans !== 'number') return;
      const key = normStemKey(it.stem);
      if (!key || seenStems.has(key)) return;
      seenStems.add(key);
      pool.push({
        id: it.id || `arena_${session.code || 'L'}_${idx}`,
        unit: `Lesson ${session.code || ''}`.trim(),
        exam: session.exam || 'Lesson',
        type: 'MCQ',
        stem: it.stem,
        options: it.options,
        answer: it.ans,
        coaching: it.rationale || ''
      });
    });

    const unitMcqs = matchPracticeBankToSession(allMcqs, session);
    unitMcqs.forEach((q) => {
      const key = normStemKey(q.stem);
      if (!key || seenStems.has(key)) return;
      seenStems.add(key);
      pool.push(q);
    });

    if (!pool.length) pool = allMcqs;
  } else if (resolvedScope === 'MIDTERM') {
    pool = allMcqs.filter((q) => String(q.exam || '').trim().toLowerCase() === 'midterm');
  } else if (resolvedScope === 'FINAL') {
    pool = allMcqs.filter((q) => String(q.exam || '').trim().toLowerCase() !== 'midterm');
  } else {
    pool = allMcqs;
  }

  const seed = Math.floor(Math.random() * 10000);
  return shuffle(pool)
    .slice(0, Math.min(count, pool.length))
    .map((q, idx) => shuffleMcqOptions(q, seed + idx));
}

/**
 * Build a full 40-mark timed Online Mock Exam mirroring the offline exam structure
 * (20 unit-balanced MCQs x 1m + 5 short written x 2m + 2 applied written x 5m = 27 Qs / 40 Marks),
 * strictly drawing from the firewall-clean practice bank (0% real exam stem overlap).
 */
export function buildOnlineMockExam(practiceBank = [], { exam = 'Midterm' } = {}) {
  const pool = practiceBank.filter((q) => q.exam === exam);
  const mcqs = shuffle(pool.filter((q) => q.type === 'MCQ' && Array.isArray(q.options) && q.options.length >= 4));
  const written = shuffle(pool.filter((q) => q.type !== 'MCQ'));
  const seed = Math.floor(Math.random() * 10000);

  // Unit-balanced MCQ selection (spread across units first, then top up to 20)
  const byUnit = new Map();
  mcqs.forEach((q) => {
    const u = q.unit || 'General';
    if (!byUnit.has(u)) byUnit.set(u, []);
    byUnit.get(u).push(q);
  });
  const chosenMcqs = [];
  const usedIds = new Set();
  const unitKeys = shuffle(Array.from(byUnit.keys()));
  let round = 0;
  while (chosenMcqs.length < 20 && round < 10) {
    for (const u of unitKeys) {
      if (chosenMcqs.length >= 20) break;
      const list = byUnit.get(u);
      if (round < list.length && !usedIds.has(list[round].id)) {
        usedIds.add(list[round].id);
        chosenMcqs.push(shuffleMcqOptions(list[round], seed + chosenMcqs.length));
      }
    }
    round += 1;
  }

  // Prefer marks-matched written questions (2m short + 5m applied), falling back cleanly
  const shortWritten = written.filter((q) => Number(q.marks) <= 3);
  const longWritten = written.filter((q) => Number(q.marks) > 3);
  const chosenShort = [];
  const chosenLong = [];
  const usedW = new Set();

  for (const q of [...shortWritten, ...written]) {
    if (chosenShort.length >= 5) break;
    if (!usedW.has(q.id)) {
      usedW.add(q.id);
      chosenShort.push({ ...q, marks: 2 });
    }
  }
  for (const q of [...longWritten, ...written]) {
    if (chosenLong.length >= 2) break;
    if (!usedW.has(q.id)) {
      usedW.add(q.id);
      chosenLong.push({ ...q, marks: 5 });
    }
  }

  return {
    id: `MOCK_${exam.toUpperCase()}_${Date.now()}`,
    exam,
    startedAt: Date.now(),
    secondsLeft: 45 * 60,
    submitted: false,
    mcqs: chosenMcqs,
    written: [...chosenShort, ...chosenLong],
    mcqPicks: {},
    writtenDrafts: {},
    writtenSelfScore: {},
    mcqScore: 0,
    totalMarks: chosenMcqs.length + chosenShort.length * 2 + chosenLong.length * 5
  };
}
