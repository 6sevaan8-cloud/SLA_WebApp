// Synchronous Whole-Class Multiplayer Game Show Engine
// Supports 3 rotating live modes once per lesson:
// 1. BLITZ — Kahoot-Style Speed & Streak Arena (Top-5 + Winning Hub Pod Podium)
// 2. ROGUE_AI — "Catch the Rogue AI" Live Human-in-the-Loop Showdown
// 3. RAID — Saudi Corridor Crisis Raid (Whole class & rival pods keep corridor SLA >= 95%)

export const ARENA_MODES = {
  BLITZ: {
    id: 'BLITZ',
    icon: '⚡',
    title: 'Speed & Streak Arena',
    subtitle: 'Kahoot-style live showdown • Fast accuracy + streak fire boosts your Hub Pod!',
    secondsPerQ: 20
  },
  ROGUE_AI: {
    id: 'ROGUE_AI',
    icon: '🚨',
    title: 'Catch the Rogue AI',
    subtitle: 'Live 2027 Human-in-the-Loop Governor duel • Approve safe AI fast & override dangerous traps!',
    secondsPerQ: 18
  },
  RAID: {
    id: 'RAID',
    icon: '🏗️',
    title: 'Saudi Hub Crisis Raid',
    subtitle: 'Rival Hub Pods & whole class battle live to push Jeddah–Riyadh–NEOM Corridor SLA above 95%!',
    secondsPerQ: 20
  }
};

export const TILE_SHAPES = ['▲', '◆', '●', '■'];

/**
 * Select the ordered round items for the session & chosen Arena Mode.
 * - In Ramadan 60m mode, automatically trims to 5 crisp rounds so pacing stays tight!
 * - In ROGUE_AI mode, puts Rogue AI Governor rounds up front alongside trap-busting cases.
 */
export function buildArenaDeck(sessionObj, modeId = 'BLITZ', ramadanMode = false) {
  const raw = [...(sessionObj.arenaItems || [])];
  if (modeId === 'ROGUE_AI') {
    raw.sort((a, b) => (a.kind === 'ROGUE_AI' ? -1 : 1) - (b.kind === 'ROGUE_AI' ? -1 : 1));
  }
  const limit = ramadanMode ? Math.min(5, raw.length) : Math.min(8, raw.length);
  return raw.slice(0, limit);
}

/**
 * Build the anti-cheat public question payload written into /rooms/{roomCode}.arena.questionPrompt
 * (NEVER includes `ans` or `rationale` while `roundOpen == true` so browser DevTools cannot peek!)
 */
export function buildPublicQuestionPrompt(item, qIndex, totalQ, modeId) {
  return {
    id: item.id,
    qIndex,
    totalQ,
    mode: modeId,
    kind: item.kind,
    tag: item.tag,
    stem: item.stem,
    options: item.options
  };
}

/**
 * Authoritative Smartboard Scoring Calculator (run when teacher closes/reveals a round)
 * Computes speed bonus, streak multiplier, Top-5 leaderboard (zero bottom-rank shaming!),
 * Hub Pod team averages, and Corridor Raid SLA delta.
 */
export function scoreArenaRound({
  item,
  qIndex,
  modeId,
  roundAnswers,
  prevScores = {},
  prevStreaks = {},
  podLookup = {},
  prevRaidSla = 76
}) {
  const nextScores = { ...prevScores };
  const nextStreaks = { ...prevStreaks };
  const optionCounts = [0, 0, 0, 0];
  let correctCount = 0;
  const maxMs = (ARENA_MODES[modeId]?.secondsPerQ || 20) * 1000;

  roundAnswers.forEach((ansDoc) => {
    if (Number(ansDoc.qIndex) !== Number(qIndex)) return;
    const choice = Number(ansDoc.choice);
    if (choice >= 0 && choice < 4) optionCounts[choice]++;

    const uid = ansDoc.uid;
    const isRight = choice === item.ans;
    if (isRight) {
      correctCount++;
      const streak = (nextStreaks[uid] || 0) + 1;
      nextStreaks[uid] = streak;
      const elapsed = Math.max(400, Math.min(maxMs, Number(ansDoc.responseMs) || 8000));
      const speedRatio = 1 - elapsed / (maxMs * 1.25);
      const basePts = modeId === 'ROGUE_AI' && item.kind === 'ROGUE_AI' ? 750 : 600;
      const speedBonus = Math.round(Math.max(120, 400 * speedRatio));
      const streakBonus = Math.min(300, (streak - 1) * 75);
      const earned = basePts + speedBonus + streakBonus;

      const prev = nextScores[uid] || {
        uid,
        displayName: ansDoc.displayName || 'Trainee',
        traineeId: ansDoc.traineeId || '',
        score: 0,
        correct: 0
      };
      nextScores[uid] = {
        ...prev,
        displayName: ansDoc.displayName || prev.displayName,
        score: prev.score + earned,
        correct: prev.correct + 1,
        lastEarned: earned,
        streak
      };
    } else {
      nextStreaks[uid] = 0;
      if (!nextScores[uid]) {
        nextScores[uid] = {
          uid,
          displayName: ansDoc.displayName || 'Trainee',
          traineeId: ansDoc.traineeId || '',
          score: 0,
          correct: 0,
          lastEarned: 0,
          streak: 0
        };
      } else {
        nextScores[uid] = { ...nextScores[uid], lastEarned: 0, streak: 0 };
      }
    }
  });

  // Top-5 Operators only (celebrate excellence without shaming bottom ranks!)
  const sortedPlayers = Object.values(nextScores).sort((a, b) => b.score - a.score);
  const leaderboardTop = sortedPlayers.slice(0, 5);

  // Aggregate by Hub Pod so A2 & B1 teammates pull together as a real logistics squad!
  const podTotals = {};
  sortedPlayers.forEach((p) => {
    const podInfo = podLookup[p.uid] || { podName: 'Corridor Squad', hubBadge: '🚛 SLA' };
    const key = podInfo.podName;
    if (!podTotals[key]) {
      podTotals[key] = { podName: podInfo.podName, hubBadge: podInfo.hubBadge, total: 0, count: 0 };
    }
    podTotals[key].total += p.score;
    podTotals[key].count += 1;
  });

  const podLeaderboard = Object.values(podTotals)
    .map((pt) => ({
      ...pt,
      avgScore: pt.count > 0 ? Math.round(pt.total / pt.count) : 0
    }))
    .sort((a, b) => b.avgScore - a.avgScore)
    .slice(0, 5);

  // Corridor Raid SLA adjustment
  const totalAns = roundAnswers.filter((a) => Number(a.qIndex) === Number(qIndex)).length;
  const accRatio = totalAns > 0 ? correctCount / totalAns : 0.5;
  const slaDelta = Math.round((accRatio - 0.45) * 12);
  const nextRaidSla = Math.max(40, Math.min(100, prevRaidSla + slaDelta));

  return {
    nextScores,
    nextStreaks,
    leaderboardTop,
    podLeaderboard,
    optionCounts,
    correctCount,
    totalAns,
    nextRaidSla,
    revealPayload: {
      ans: item.ans,
      rationale: item.rationale,
      optionCounts,
      correctCount,
      totalAns
    }
  };
}
