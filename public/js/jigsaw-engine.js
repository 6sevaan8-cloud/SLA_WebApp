// Dynamic Online-Only Partial Info-Gap / Jigsaw Allocator & Self-Healing Pod Engine
// Strictly groups ONLY the N students online in the live classroom room right now.

export const SAUDI_POD_NAMES = [
  { name: 'Jeddah Islamic Port Pod', badge: '🚢 JED-PORT' },
  { name: 'Riyadh Dry Port Pod', badge: '🚆 RYD-DRY' },
  { name: 'Dammam Gulf Corridor Pod', badge: '🏗️ DMM-HUB' },
  { name: 'Yanbu Industrial Pod', badge: '⚙️ YNB-IND' },
  { name: 'NEOM Smart Gate Pod', badge: '⚡ NEO-GATE' },
  { name: 'King Khalid Air Cargo Pod', badge: '✈️ RUH-AIR' },
  { name: 'Jazan South Terminal Pod', badge: '⚓ JAZ-PORT' },
  { name: 'Tabuk North Relay Pod', badge: '🚛 TBK-LANE' },
  { name: 'Madinah Cold-Chain Pod', badge: '❄️ MED-COLD' },
  { name: 'Jubail Petro-Logistics Pod', badge: '🏭 JUB-OPS' }
];

/**
 * Partition N currently online students into balanced pod sizes with ZERO stranded 1-person pods (whenever N >= 2).
 * - Standard 90m mode: targets pods of 4 and 3 (e.g. N=11 -> [4,4,3], N=10 -> [4,3,3], N=7 -> [4,3], N=5 -> [3,2]).
 * - Ramadan 60m mode: targets fast pairs/triads of 2 and 3 (e.g. N=7 -> [3,2,2], N=6 -> [2,2,2], N=5 -> [3,2]).
 */
export function computeDynamicPodSizes(n, ramadanMode = false) {
  if (n <= 0) return [];
  if (n <= 3) return [n];
  if (ramadanMode) {
    const sizes = [];
    let rem = n;
    if (rem % 2 === 1) {
      sizes.push(3);
      rem -= 3;
    }
    while (rem > 0) {
      sizes.push(2);
      rem -= 2;
    }
    return sizes;
  }

  if (n === 4) return [4];
  if (n === 5) return [3, 2];
  // Any n >= 6 can be expressed strictly as 4s and 3s!
  // Let n = 4*a + 3*b, maximize 4s cleanly:
  for (let fours = Math.floor(n / 4); fours >= 0; fours--) {
    const rem = n - 4 * fours;
    if (rem % 3 === 0) {
      const threes = rem / 3;
      return [...Array(fours).fill(4), ...Array(threes).fill(3)];
    }
  }
  return [n];
}

/**
 * Merge 1 or more role definitions into a single asymmetric packet for a student seat
 * so 100% of all 4 role clues exist inside every pod regardless of pod size (1, 2, 3, or 4)!
 */
export function mergeRolesForSeat(roles, roleIndices) {
  const picked = roleIndices.map((idx) => roles[idx]).filter(Boolean);
  const primary = picked[0];
  if (picked.length === 1) {
    return {
      roleKey: primary.key,
      badge: primary.badge,
      color: primary.color,
      title: primary.title,
      facts: [...primary.facts],
      spokenStarter: primary.spokenStarter,
      verifyPrompt: primary.verifyPrompt,
      verifyOptions: primary.verifyOptions,
      verifyAns: primary.verifyAns,
      arHint: primary.arHint || '',
      stretchTrap: primary.stretchTrap || roles[2]?.stretchTrap || '',
      stretchAns: primary.stretchAns || roles[2]?.stretchAns || ''
    };
  }

  const combinedFacts = [];
  picked.forEach((r) => {
    (r.facts || []).forEach((f) => combinedFacts.push(f));
  });

  return {
    roleKey: picked.map((r) => r.key).join('+'),
    badge: picked.map((r) => r.badge.split('•')[0].trim()).join(' + '),
    color: primary.color,
    title: picked.map((r) => r.title).join(' & '),
    facts: combinedFacts.slice(0, roleIndices.length === 4 ? 6 : 5),
    spokenStarter: primary.spokenStarter,
    verifyPrompt: primary.verifyPrompt,
    verifyOptions: primary.verifyOptions,
    verifyAns: primary.verifyAns,
    arHint: picked.map((r) => r.arHint).filter(Boolean).join(' • '),
    stretchTrap: picked.find((r) => r.stretchTrap)?.stretchTrap || roles[2]?.stretchTrap || '',
    stretchAns: picked.find((r) => r.stretchAns)?.stretchAns || roles[2]?.stretchAns || ''
  };
}

/**
 * Build complete Firestore Pod Documents from ONLY the currently online students.
 */
export function buildDynamicJigsawPods(onlineStudents, sessionObj, ramadanMode = false) {
  const roles = sessionObj.liveJigsaw.roles;
  // Shuffle deterministically-fairly with Fisher-Yates so students mix with fresh colleagues
  const shuffled = [...onlineStudents];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const sizes = computeDynamicPodSizes(shuffled.length, ramadanMode);
  const pods = [];
  let cursor = 0;

  sizes.forEach((sz, pIdx) => {
    const group = shuffled.slice(cursor, cursor + sz);
    cursor += sz;
    const meta = SAUDI_POD_NAMES[pIdx % SAUDI_POD_NAMES.length];
    const podId = `pod_${pIdx + 1}`;

    // Map seat index -> role indices so 100% of [0,1,2,3] are covered!
    let seatMap;
    if (sz === 1) seatMap = [[0, 1, 2, 3]];
    else if (sz === 2) seatMap = [[0, 2], [1, 3]];
    else if (sz === 3) seatMap = [[0], [1], [2, 3]];
    else if (sz === 4) seatMap = [[0], [1], [2], [3]];
    else {
      seatMap = group.map((_, idx) => [idx % 4]);
    }

    const assignments = {};
    const members = group.map((stu, sIdx) => {
      const packet = mergeRolesForSeat(roles, seatMap[sIdx]);
      assignments[stu.uid] = packet;
      return {
        uid: stu.uid,
        displayName: (stu.displayName || 'Trainee').slice(0, 75),
        traineeId: (stu.traineeId || '').slice(0, 36),
        roleKey: packet.roleKey,
        roleTitle: packet.title.slice(0, 90)
      };
    });

    const isSoloMode = shuffled.length === 1;
    const isMicroSquad = shuffled.length >= 2 && shuffled.length <= 3;

    pods.push({
      podId,
      podName: isSoloMode ? '1-on-1 Coaching Deck (Solo)' : `${meta.name} #${pIdx + 1}`,
      hubBadge: isSoloMode ? '🎯 SOLO-COACH' : isMicroSquad ? '🤝 MICRO-SQUAD' : meta.badge,
      isSoloMode,
      isMicroSquad,
      soloPartnerPrompt: isSoloMode
        ? 'Share your clue aloud with your instructor, then choose the best plan together.'
        : '',
      memberUids: group.map((g) => g.uid),
      members,
      assignments,
      unlockOverride: false,
      mergedFacts: [],
      loggedUids: [],
      podDecision: null,
      decisionByUid: null,
      decisionByName: null,
      solved: false
    });
  });

  return pods;
}

/**
 * Compute merged facts when Teacher clicks 1-Click "Heal / Merge Stalled Seat"
 * so remaining podmates immediately receive any unlogged seat's facts and unlock consensus!
 */
export function buildHealedPodPayload(podDoc, loggedUidsSet) {
  const missingFacts = [];
  const assignments = podDoc.assignments || {};
  (podDoc.memberUids || []).forEach((uid) => {
    if (!loggedUidsSet.has(uid) && assignments[uid]?.facts) {
      assignments[uid].facts.forEach((f) => missingFacts.push(`[Recovered Station Intel] ${f}`));
    }
  });
  return {
    unlockOverride: true,
    mergedFacts: missingFacts.slice(0, 8)
  };
}
