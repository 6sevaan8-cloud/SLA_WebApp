import { SLA_MAJORS, findCourseByCode, resolveMajor } from '../data/courses.js?v=259';
import { esc } from './views-shift.js?v=59';

const STUDENT_DOMAIN = 'student.sla.edu.sa';

/**
 * Deterministic Firestore cohort doc ID (<= 64 chars): e.g. ais215_c16-m1
 */
export function makeCohortId(courseCode, cohortName) {
  const code = String(courseCode || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 20);
  const slug = String(cohortName || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  return `${code}_${slug}`.slice(0, 64);
}

/**
 * Split one CSV/TSV/semicolon line cleanly, honoring double-quoted commas.
 */
function splitRosterLine(line) {
  const sep = line.includes('\t')
    ? '\t'
    : line.includes(',')
    ? ','
    : ';';
  if (sep !== ',') {
    return line.split(sep).map((c) => c.trim().replace(/^["']|["']$/g, ''));
  }
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur.trim().replace(/^["']|["']$/g, ''));
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim().replace(/^["']|["']$/g, ''));
  return out;
}

function isEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(val || '').trim());
}

function looksLikeStudentId(val) {
  const s = String(val || '').trim();
  if (!s) return false;
  if (isEmail(s)) return true;
  if (s.includes(' ')) return false;
  return /^[A-Za-z]{0,6}\d{4,}$/.test(s);
}

function looksLikeHeaderRow(parts) {
  const joined = parts.map((p) => p.toLowerCase());
  const hasName = joined.some((p) => /\b(full\s*)?name\b/.test(p));
  const hasId = joined.some((p) => /^(student|trainee|id|email|no\.?)(\s*(number|no\.?|id|#))?$/.test(p) || /student\s*(id|no|number|#)|trainee\s*id/.test(p));
  const hasCohort = joined.some((p) => /^(cohort|class|section|group)(\s*(name|id|code))?$/.test(p));
  const hasMajor = joined.some((p) => /\b(major|program|speciali[sz]ation|diploma|track)\b/.test(p));
  return (hasName && (hasId || hasCohort || hasMajor)) || (hasId && (hasCohort || hasMajor)) || (hasCohort && hasMajor);
}

function cleanStudentNumber(raw) {
  let id = String(raw || '').trim();
  if (id.toLowerCase().endsWith('@' + STUDENT_DOMAIN)) {
    id = id.slice(0, -('@' + STUDENT_DOMAIN).length);
  } else if (isEmail(id)) {
    id = id.split('@')[0];
  }
  return id.replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase().slice(0, 40);
}

/**
 * Validate and normalize a single student form entry.
 * Supports custom email (instead of @student.sla.edu.sa) and optional cohort (defaults to fallbackCohort or 'General').
 */
export function resolveSingleStudentInput({ studentNumber, fullName, email, cohortName, major, fallbackCohort = 'General' }) {
  const cleanName = String(fullName || '').trim().replace(/\s+/g, ' ').slice(0, 100);
  if (cleanName.length < 2) {
    throw new Error('Enter the student Full Name.');
  }
  const rawEmail = String(email || '').trim().toLowerCase();
  if (rawEmail && !isEmail(rawEmail)) {
    throw new Error('Enter a valid email address (example: name@gmail.com) or leave it blank.');
  }
  const rawNum = cleanStudentNumber(studentNumber);
  if (!rawEmail && rawNum.length < 2) {
    throw new Error('Enter a Student Number or a custom Email Address.');
  }
  const resolvedEmail = rawEmail || `${rawNum.toLowerCase()}@${STUDENT_DOMAIN}`;
  const resolvedNum = rawNum || resolvedEmail.split('@')[0].replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase().slice(0, 40) || 'STUDENT';
  const resolvedCohort = String(cohortName || fallbackCohort || 'General').trim().replace(/\s+/g, ' ').slice(0, 40) || 'General';
  const rawMajor = String(major || '').trim();
  const cleanMajor = rawMajor ? (resolveMajor(rawMajor)?.code || rawMajor.toUpperCase().slice(0, 40)) : '';
  return {
    studentNumber: resolvedNum,
    fullName: cleanName,
    email: resolvedEmail.slice(0, 120),
    cohortName: resolvedCohort,
    major: cleanMajor
  };
}

/**
 * Parse pasted Excel / Google Sheets / CSV lines into deduplicated roster entries.
 * Supports:
 *   - 2-column: "JD2616049, Mohammed Majed" OR "ahmed@gmail.com, Ahmed Ali" (uses defaultCohortName)
 *   - 3-column: "C16 M1, JD2616049, Mohammed Majed" OR "JD2616049, Mohammed Majed, C16 M1"
 *   - 4-column (with Major): "C16 M1, AISC, JD2616049, Mohammed Majed"
 *     OR "C16 M1, JD2616049, Mohammed Majed, AISC"
 *     OR "JD2616049, Mohammed Majed, C16 M1, AISC"
 *   - 4-column (with Email): "C16 M1, JD2616049, Mohammed Majed, mohammed@gmail.com"
 *   - 5-column (with Major + Email): "C16 M1, AISC, JD2616049, Mohammed Majed, mohammed@gmail.com"
 *   - Tab-separated (Excel/Sheets paste), comma-separated (with quotes), or semicolon-separated
 *   - Header rows auto-detected and skipped ("Cohort, Major, Student Number, Full Name, Email", etc.)
 */
export function parseBulkRosterText(rawText, defaultCohortName = '') {
  const lines = String(rawText || '').split(/\r?\n/);
  const map = new Map();
  const fallbackCohort = String(defaultCohortName || '').trim().replace(/\s+/g, ' ').slice(0, 40);

  let headerChecked = false;
  let colMap = null; // { cohortIdx, majorIdx, idIdx, nameIdx, emailIdx }

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const parts = splitRosterLine(trimmed);
    if (parts.length < 2) continue;

    if (!headerChecked) {
      headerChecked = true;
      if (looksLikeHeaderRow(parts)) {
        const lower = parts.map((p) => p.toLowerCase());
        const cohortIdx = lower.findIndex((p) => /cohort|class|section|group/.test(p));
        const majorIdx = lower.findIndex((p) => /\b(major|program|speciali[sz]ation|diploma|track)\b/.test(p));
        const emailIdx = lower.findIndex((p) => /e-?mail/.test(p));
        const idIdx = lower.findIndex((p) => /student\s*(id|no|number|#)|trainee\s*id|^(id|number|no\.?)$/.test(p));
        const nameIdx = lower.findIndex((p) => /name/.test(p));
        colMap = { cohortIdx, majorIdx, idIdx, nameIdx, emailIdx };
        continue;
      }
    }

    let rawId = '';
    let rawEmail = '';
    let fullName = '';
    let cohortName = fallbackCohort;
    let rawMajor = '';

    if (colMap && colMap.nameIdx >= 0 && (colMap.idIdx >= 0 || colMap.emailIdx >= 0)) {
      rawId = colMap.idIdx >= 0 ? parts[colMap.idIdx] || '' : '';
      rawEmail = colMap.emailIdx >= 0 ? parts[colMap.emailIdx] || '' : '';
      fullName = parts[colMap.nameIdx] || '';
      if (colMap.cohortIdx >= 0 && parts[colMap.cohortIdx]) {
        cohortName = parts[colMap.cohortIdx];
      }
      if (colMap.majorIdx >= 0 && parts[colMap.majorIdx]) {
        rawMajor = parts[colMap.majorIdx];
      }
    } else if (parts.length >= 4 && !(parts.length === 4 && isEmail(parts[3]))) {
      const m1 = resolveMajor(parts[1]);
      const m3 = resolveMajor(parts[3]);
      if (m1 && looksLikeStudentId(parts[2])) {
        // Cohort, Major, ID, Name (, Email)
        cohortName = parts[0] || fallbackCohort;
        rawMajor = parts[1] || '';
        rawId = parts[2] || '';
        fullName = parts[3] || '';
        if (parts.length >= 5 && isEmail(parts[4])) rawEmail = parts[4];
      } else if (looksLikeStudentId(parts[1]) && m3) {
        // Cohort, ID, Name, Major (, Email)
        cohortName = parts[0] || fallbackCohort;
        rawId = parts[1] || '';
        fullName = parts[2] || '';
        rawMajor = parts[3] || '';
        if (parts.length >= 5 && isEmail(parts[4])) rawEmail = parts[4];
      } else if (looksLikeStudentId(parts[0]) && m3) {
        // ID, Name, Cohort, Major (, Email)
        rawId = parts[0] || '';
        fullName = parts[1] || '';
        cohortName = parts[2] || fallbackCohort;
        rawMajor = parts[3] || '';
        if (parts.length >= 5 && isEmail(parts[4])) rawEmail = parts[4];
      } else if (parts.length >= 5 && isEmail(parts[4])) {
        // Fallback 5-col with email at end: Cohort, Major, ID, Name, Email
        cohortName = parts[0] || fallbackCohort;
        rawMajor = parts[1] || '';
        rawId = parts[2] || '';
        fullName = parts[3] || '';
        rawEmail = parts[4] || '';
      } else {
        // Fallback 4-col with Cohort, Major, ID, Name
        cohortName = parts[0] || fallbackCohort;
        rawMajor = parts[1] || '';
        rawId = parts[2] || '';
        fullName = parts.slice(3).join(' ');
      }
    } else if (parts.length === 4 && isEmail(parts[3])) {
      cohortName = parts[0] || fallbackCohort;
      rawId = parts[1] || '';
      fullName = parts[2] || '';
      rawEmail = parts[3] || '';
    } else if (parts.length >= 3) {
      const p0Id = looksLikeStudentId(parts[0]);
      const p1Id = looksLikeStudentId(parts[1]);
      if (p1Id && !p0Id) {
        // Cohort, StudentNumber/Email, Full Name
        cohortName = parts[0] || fallbackCohort;
        rawId = parts[1] || '';
        fullName = parts.slice(2).join(' ');
      } else if (p0Id && !p1Id) {
        // StudentNumber/Email, Full Name, Cohort/Email
        rawId = parts[0] || '';
        fullName = parts[1] || '';
        if (isEmail(parts[2])) {
          rawEmail = parts[2];
        } else {
          cohortName = parts[2] || fallbackCohort;
        }
      } else {
        // Default 3-col fallback: Cohort, StudentNumber, Full Name
        cohortName = parts[0] || fallbackCohort;
        rawId = parts[1] || '';
        fullName = parts.slice(2).join(' ');
      }
    } else {
      // 2-column: StudentNumber/Email, Full Name
      rawId = parts[0] || '';
      fullName = parts.slice(1).join(' ');
    }

    const emailCandidate = rawEmail.trim().toLowerCase() || (isEmail(rawId) ? rawId.trim().toLowerCase() : '');
    const cleanNum = cleanStudentNumber(rawId || emailCandidate);
    const cleanName = String(fullName || '').trim().replace(/\s+/g, ' ').slice(0, 100);
    const cleanCohort = String(cohortName || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    const cleanMajorRaw = String(rawMajor || '').trim().replace(/\s+/g, ' ').slice(0, 80);
    const resolvedMajor = cleanMajorRaw ? resolveMajor(cleanMajorRaw) : null;

    // Secondary guard against stray header rows in the middle of pasted data
    if (/^(student|trainee|id|email|no\.?)$/i.test(cleanNum) && /name/i.test(cleanName)) continue;
    if ((!emailCandidate && cleanNum.length < 2) || cleanName.length < 2) continue;

    const email = (emailCandidate && isEmail(emailCandidate))
      ? emailCandidate.slice(0, 120)
      : `${cleanNum.toLowerCase()}@${STUDENT_DOMAIN}`;
    map.set(email, {
      studentNumber: cleanNum || 'STUDENT',
      fullName: cleanName,
      email,
      cohortName: cleanCohort,
      majorRaw: cleanMajorRaw,
      majorCode: resolvedMajor ? resolvedMajor.code : '',
      majorCourseCode: resolvedMajor ? resolvedMajor.courseCode : '',
      majorActive: resolvedMajor ? !!resolvedMajor.active : false
    });
  }

  return Array.from(map.values());
}

/**
 * Summary stats for live preview badges when pasting/uploading rosters.
 */
export function summarizeParsedRoster(rows) {
  const list = Array.isArray(rows) ? rows : [];
  const cohortSet = new Set();
  const majorCounts = {};
  const activeMap = new Map();
  const inactiveMap = new Map();
  const unmatchedSet = new Set();
  let missingCohortCount = 0;
  let hasMajors = false;

  for (const r of list) {
    if (r.cohortName) cohortSet.add(r.cohortName);
    else missingCohortCount += 1;

    if (r.majorRaw) hasMajors = true;
    if (r.majorCode) {
      majorCounts[r.majorCode] = (majorCounts[r.majorCode] || 0) + 1;
      const targetMap = r.majorActive ? activeMap : inactiveMap;
      const existing = targetMap.get(r.majorCode) || {
        majorCode: r.majorCode,
        courseCode: r.majorCourseCode,
        count: 0
      };
      existing.count += 1;
      targetMap.set(r.majorCode, existing);
    } else if (r.majorRaw) {
      unmatchedSet.add(r.majorRaw);
    }
  }
  const cohorts = Array.from(cohortSet).sort((a, b) => a.localeCompare(b));
  const activeMajorRoutes = Array.from(activeMap.values()).sort((a, b) =>
    String(a.courseCode).localeCompare(String(b.courseCode))
  );
  const inactiveMajors = Array.from(inactiveMap.values()).sort((a, b) =>
    String(a.courseCode).localeCompare(String(b.courseCode))
  );
  const unmatchedMajors = Array.from(unmatchedSet).sort((a, b) => a.localeCompare(b));
  return {
    count: list.length,
    cohorts,
    missingCohortCount,
    hasMajors,
    majorCounts,
    activeMajorRoutes,
    inactiveMajors,
    unmatchedMajors
  };
}

/**
 * Clean, Fast Teacher-Only Cohort & Preloaded Roster Manager View
 */
export function renderRosterManagerHtml(state) {
  const courseCode = state.activeCourse || 'AIS215';
  const courseMeta = findCourseByCode(courseCode);
  const isMajorCourse = courseMeta?.grouping === 'major';
  const cohorts = [...(state.cohortsList || [])].sort((a, b) =>
    String(a.cohortName || '').localeCompare(String(b.cohortName || ''))
  );
  const activeCohortId = state.activeCohortId || '';
  const activeCohort = cohorts.find((c) => c.cohortId === activeCohortId) || null;

  const allStudents = state.rosterStudents || [];
  const filtered = activeCohort
    ? allStudents.filter((s) => s.cohortId === activeCohort.cohortId)
    : allStudents;
  const sorted = [...filtered].sort((a, b) =>
    String(a.studentNumber || '').localeCompare(String(b.studentNumber || ''))
  );
  const hasAnyMajor = sorted.some((s) => !!s.major);

  return `
    <div class="card hero" style="padding:16px 18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <h1 style="margin:0;font-size:1.35rem;">👥 ${esc(courseCode)} Cohorts &amp; Roster</h1>
          ${
            isMajorCourse
              ? `<div style="margin-top:4px;"><span class="badge badge-warn" style="background:#FEF3C7;color:#92400E;border-color:#FCD34D;">🎓 Major Class (${esc(courseMeta.majorCode || courseCode)})</span></div>`
              : ''
          }
          <div style="font-size:0.86rem;color:#BAE6FD;margin-top:2px;">
            Preloaded students sign in with their Student Number (<code>@student.sla.edu.sa</code>) or a custom email.
          </div>
        </div>
        <span class="badge badge-info" style="background:rgba(255,255,255,0.16);color:#fff;border-color:rgba(255,255,255,0.3);">
          ${cohorts.length} cohort${cohorts.length === 1 ? '' : 's'} &bull; ${allStudents.length} student${allStudents.length === 1 ? '' : 's'}
        </span>
      </div>
    </div>

    ${
      state.rosterMsg
        ? `<div class="card" style="padding:10px 14px;background:${state.rosterMsgErr ? 'var(--err-soft)' : 'var(--ok-soft)'};border-color:${state.rosterMsgErr ? '#FECACA' : '#A7F3D0'};color:${state.rosterMsgErr ? '#991B1B' : '#065F46'};font-weight:700;font-size:0.88rem;">
            ${esc(state.rosterMsg)}
          </div>`
        : ''
    }

    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <h2 style="margin:0;font-size:1.05rem;">1. Cohorts (Classes)</h2>
        <form style="display:flex;gap:6px;flex-wrap:wrap;" onsubmit="event.preventDefault();window.AIS.createCohort();">
          <input id="newCohortNameInput" class="input" style="width:150px;padding:7px 10px;" maxlength="32" placeholder="${isMajorCourse ? `e.g. ${esc(courseMeta.majorCode || 'AISC')} Major` : 'e.g. C16 M1'}" />
          <button type="submit" class="btn cyan" style="padding:7px 12px;">+ Add Cohort</button>
        </form>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="track-pill ${!activeCohort ? 'active' : ''}" onclick="window.AIS.selectTeacherCohort('')">
          All (${allStudents.length})
        </button>
        ${cohorts
          .map((c) => {
            const cnt = allStudents.filter((s) => s.cohortId === c.cohortId).length;
            return `<button type="button" class="track-pill ${activeCohortId === c.cohortId ? 'active' : ''}" onclick="window.AIS.selectTeacherCohort('${esc(c.cohortId)}')">
              ${esc(c.cohortName)} (${cnt})
            </button>`;
          })
          .join('')}
      </div>

      ${
        activeCohort
          ? `<div style="margin-top:10px;padding-top:10px;border-top:1px solid #E2E8F0;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:0.84rem;color:var(--muted);">
              <span>Active teaching cohort: <strong style="color:var(--navy);">${esc(activeCohort.cohortName)}</strong> (used for new rooms &amp; lesson unlocks)</span>
              <button type="button" class="btn ghost" style="padding:4px 9px;font-size:0.78rem;color:var(--err);" onclick="window.AIS.deleteCohort('${esc(activeCohort.cohortId)}', '${esc(activeCohort.cohortName)}')">Delete Cohort</button>
            </div>`
          : ''
      }
    </div>

    <datalist id="courseCohortsList">
      ${cohorts.map((c) => `<option value="${esc(c.cohortName)}"></option>`).join('')}
    </datalist>

    ${
      activeCohort
        ? `<div class="grid-2" style="margin-bottom:16px;">
            <div class="card accent-ok" style="margin-bottom:0;">
              <h2 style="margin:0 0 6px;font-size:1.02rem;">2. Bulk Preload → ${esc(activeCohort.cohortName)}</h2>
              <p style="margin:0 0 8px;font-size:0.84rem;color:var(--muted);">
                Paste <code>StudentNumber, Full Name</code> (or email) one per line, or load a CSV file:
              </p>
              <input id="rosterCsvFileInput" type="file" accept=".csv,.txt" style="margin-bottom:8px;font-size:0.82rem;" onchange="window.AIS.loadRosterCsvFile(this)" />
              <textarea id="bulkRosterTextarea" class="textarea" style="min-height:110px;font-family:monospace;font-size:0.85rem;" placeholder="JD2616049, Mohammed Majed&#10;JD2616023, Ibrahim Alnamlah"></textarea>
              <button type="button" class="btn ok" style="width:100%;margin-top:10px;" onclick="window.AIS.bulkImportRoster()">
                Preload Students to ${esc(activeCohort.cohortName)}
              </button>
            </div>

            <div class="card" style="margin-bottom:0;">
              <h2 style="margin:0 0 6px;font-size:1.02rem;">Quick Add 1 Student</h2>
              <form onsubmit="event.preventDefault();window.AIS.addSingleRosterStudent();">
                <label class="field-label">Full Name</label>
                <input id="singleStudentName" class="input" type="text" placeholder="e.g. Mohammed Majed" required style="margin-bottom:8px;" />
                <label class="field-label">Student Number <span style="font-weight:400;color:var(--muted);">(optional if email given)</span></label>
                <input id="singleStudentNum" class="input" type="text" placeholder="e.g. JD2616049" style="margin-bottom:8px;" />
                <label class="field-label">Email Address <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
                <input id="singleStudentEmail" class="input" type="email" placeholder="Leave blank for ID@student.sla.edu.sa" style="margin-bottom:8px;" />
                <label class="field-label">Cohort <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
                <input id="singleStudentCohort" class="input" type="text" list="courseCohortsList" maxlength="40" value="${esc(activeCohort.cohortName)}" placeholder="Leave blank for General" style="margin-bottom:10px;" />
                <button type="submit" class="btn cyan" style="width:100%;">+ Add Student</button>
              </form>
            </div>
          </div>`
        : `<div class="card accent-cyan" style="margin-bottom:16px;">
            <h2 style="margin:0 0 6px;font-size:1.02rem;">Quick Add 1 Student → ${esc(courseCode)}</h2>
            <div style="font-size:0.84rem;color:var(--muted);margin-bottom:10px;">
              Select a cohort above for bulk preload, or add a single student directly here (email &amp; cohort are optional).
            </div>
            <form onsubmit="event.preventDefault();window.AIS.addSingleRosterStudent();">
              <div class="grid-2" style="gap:10px;margin-bottom:10px;">
                <div>
                  <label class="field-label">Full Name</label>
                  <input id="singleStudentName" class="input" type="text" placeholder="e.g. Mohammed Majed" required />
                </div>
                <div>
                  <label class="field-label">Student Number <span style="font-weight:400;color:var(--muted);">(optional if email given)</span></label>
                  <input id="singleStudentNum" class="input" type="text" placeholder="e.g. JD2616049" />
                </div>
                <div>
                  <label class="field-label">Email Address <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
                  <input id="singleStudentEmail" class="input" type="email" placeholder="Leave blank for ID@student.sla.edu.sa" />
                </div>
                <div>
                  <label class="field-label">Cohort <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
                  <input id="singleStudentCohort" class="input" type="text" list="courseCohortsList" maxlength="40" placeholder="Leave blank for General" />
                </div>
              </div>
              <button type="submit" class="btn cyan">+ Add Student</button>
            </form>
          </div>`
    }

    <div class="card">
      <h2 style="margin:0 0 10px;font-size:1.02rem;">
        ${activeCohort ? `${esc(activeCohort.cohortName)} Students (${sorted.length})` : `All Preloaded Students (${sorted.length})`}
      </h2>
      ${
        sorted.length
          ? `<div style="overflow-x:auto;">
              <table class="ops-table">
                <thead>
                  <tr>
                    <th>Student #</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Cohort</th>
                    ${hasAnyMajor ? '<th>Major</th>' : ''}
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${sorted
                    .map(
                      (s) => `
                    <tr>
                      <td><strong>${esc(s.studentNumber)}</strong></td>
                      <td>${esc(s.fullName)}</td>
                      <td style="font-size:0.82rem;color:var(--muted);">${esc(s.email)}</td>
                      <td><span class="badge badge-info">${esc(s.cohortName)}</span></td>
                      ${
                        hasAnyMajor
                          ? `<td>${s.major ? `<span class="badge badge-warn" style="background:#FEF3C7;color:#92400E;border-color:#FCD34D;">🎓 ${esc(s.major)}</span>` : '<span style="color:var(--muted);font-size:0.8rem;">—</span>'}</td>`
                          : ''
                      }
                      <td style="text-align:right;">
                        <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;color:var(--err);" onclick="window.AIS.removeRosterStudent('${esc(s.email)}', '${esc(s.cohortId)}')">Remove</button>
                      </td>
                    </tr>
                  `
                    )
                    .join('')}
                </tbody>
              </table>
            </div>`
          : `<div style="color:var(--muted);font-size:0.9rem;">No students preloaded yet.</div>`
      }
    </div>
  `;
}
