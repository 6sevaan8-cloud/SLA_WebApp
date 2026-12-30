import { SLA_COURSES, SLA_MAJORS } from '../data/courses.js?v=259';
import { esc } from './views-shift.js?v=59';

const OWNER_EMAIL = '6sevaan8@gmail.com';

function courseGroupingBadge(c) {
  if (c && c.grouping === 'major') {
    return `<span style="font-size:0.68rem;padding:1px 6px;border-radius:999px;background:#FEF3C7;color:#92400E;font-weight:800;border:1px solid #FCD34D;">Major</span>`;
  }
  return '';
}

function renderStaffTabHtml(state, sortedCourses) {
  const staff = [...(state.staffList || [])].sort(
    (a, b) =>
      String(a.role || '').localeCompare(String(b.role || '')) ||
      String(a.displayName || '').localeCompare(String(b.displayName || ''))
  );
  const rolePick = state.adminRolePick === 'admin' ? 'admin' : 'teacher';

  return `
    <div class="card accent-purple">
      <h2 style="margin:0 0 10px;font-size:1.05rem;">Add / Update Admin or Teacher</h2>
      <form onsubmit="event.preventDefault();window.AIS.saveStaffMember();">
        <div class="grid-3" style="gap:10px;margin-bottom:12px;">
          <div>
            <label class="field-label">Google Email</label>
            <input id="admEmailInput" class="input" type="email" placeholder="name@gmail.com" required />
          </div>
          <div>
            <label class="field-label">Full Name</label>
            <input id="admNameInput" class="input" type="text" placeholder="e.g. Mr. Tariq" required />
          </div>
          <div>
            <label class="field-label">Role</label>
            <select id="admRoleSelect" class="select" onchange="window.AIS.setAdminRolePick(this.value)">
              <option value="teacher" ${rolePick === 'teacher' ? 'selected' : ''}>👨‍🏫 Teacher</option>
              <option value="admin" ${rolePick === 'admin' ? 'selected' : ''}>🛡️ Admin</option>
            </select>
          </div>
        </div>

        ${
          rolePick === 'teacher'
            ? `<div style="margin-bottom:12px;">
                <label class="field-label">Assigned Courses (they will see only these)</label>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
                  ${sortedCourses
                    .map(
                      (c) => `
                    <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border:1.5px solid var(--bdr);border-radius:999px;background:#F8FAFC;font-size:0.84rem;font-weight:700;cursor:pointer;">
                      <input type="checkbox" name="admCourse" value="${esc(c.code)}" />
                      ${c.icon} ${esc(c.code)}
                    </label>
                  `
                    )
                    .join('')}
                </div>
              </div>`
            : `<div style="margin-bottom:12px;font-size:0.84rem;color:var(--purple);font-weight:700;">
                🛡️ Admins automatically have full access to all courses and role management.
              </div>`
        }

        <button type="submit" class="btn purple">Save Staff Member</button>
      </form>
    </div>

    <div class="card">
      <h2 style="margin:0 0 10px;font-size:1.05rem;">Staff Directory (${staff.length + 1})</h2>
      <div style="overflow-x:auto;">
        <table class="ops-table">
          <thead>
            <tr><th>Name</th><th>Google Email</th><th>Role</th><th>Courses</th><th></th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Platform Owner</strong></td>
              <td style="font-size:0.84rem;color:var(--muted);">${esc(state.ownerEmail || OWNER_EMAIL)}</td>
              <td><span class="badge badge-purple">🛡️ Owner Admin</span></td>
              <td><span class="badge badge-ok">All Courses</span></td>
              <td></td>
            </tr>
            ${staff
              .map((m) => {
                const isAdm = m.role === 'admin';
                const coursesHtml = isAdm
                  ? '<span class="badge badge-ok">All Courses</span>'
                  : (m.courses || []).length
                  ? [...m.courses]
                      .sort((a, b) => a.localeCompare(b))
                      .map((cc) => `<span class="badge badge-info" style="margin-right:4px;">${esc(cc)}</span>`)
                      .join('')
                  : '<span style="color:var(--muted);font-size:0.8rem;">None assigned</span>';
                return `
                <tr>
                  <td><strong>${esc(m.displayName || '')}</strong></td>
                  <td style="font-size:0.84rem;color:var(--muted);">${esc(m.email || '')}</td>
                  <td><span class="badge ${isAdm ? 'badge-purple' : 'badge-info'}">${isAdm ? '🛡️ Admin' : '👨‍🏫 Teacher'}</span></td>
                  <td>${coursesHtml}</td>
                  <td style="text-align:right;">
                    <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;color:var(--err);" onclick="window.AIS.removeStaffMember('${esc(m.email)}')">Remove</button>
                  </td>
                </tr>
              `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderStudentsTabHtml(state, sortedCourses) {
  const allRows = state.adminAllStudents || [];

  // Build unique cohort & major summary across all courses
  const cohortEmailsMap = new Map();
  const majorEmailsMap = new Map();
  for (const r of allRows) {
    const cn = String(r.cohortName || '').trim();
    const mj = String(r.major || '').trim().toUpperCase();
    const em = String(r.email || '').toLowerCase();
    if (!em) continue;
    if (cn) {
      if (!cohortEmailsMap.has(cn)) cohortEmailsMap.set(cn, new Set());
      cohortEmailsMap.get(cn).add(em);
    }
    if (mj) {
      if (!majorEmailsMap.has(mj)) majorEmailsMap.set(mj, new Set());
      majorEmailsMap.get(mj).add(em);
    }
  }
  const cohortNames = Array.from(cohortEmailsMap.keys()).sort((a, b) => a.localeCompare(b));
  const majorCodes = Array.from(majorEmailsMap.keys()).sort((a, b) => a.localeCompare(b));

  // Group rows by email so each student appears once
  const byEmail = new Map();
  for (const r of allRows) {
    const em = String(r.email || '').toLowerCase();
    if (!em) continue;
    if (!byEmail.has(em)) {
      byEmail.set(em, {
        email: em,
        studentNumber: r.studentNumber || '',
        fullName: r.fullName || '',
        major: '',
        cohorts: new Set(),
        enrollments: [] // { courseCode, cohortId, cohortName }
      });
    }
    const entry = byEmail.get(em);
    if (!entry.studentNumber && r.studentNumber) entry.studentNumber = r.studentNumber;
    if (!entry.fullName && r.fullName) entry.fullName = r.fullName;
    if (r.major) entry.major = String(r.major).trim().toUpperCase();
    if (r.cohortName) entry.cohorts.add(r.cohortName);
    entry.enrollments.push({
      courseCode: r.courseCode,
      cohortId: r.cohortId,
      cohortName: r.cohortName
    });
  }

  const allGrouped = Array.from(byEmail.values()).sort((a, b) =>
    String(a.studentNumber || '').localeCompare(String(b.studentNumber || ''))
  );

  const search = String(state.adminStudentSearch || '').trim().toLowerCase();
  const courseFilter = state.adminStudentCourseFilter || 'ALL';
  const cohortFilter = state.adminStudentCohortFilter || 'ALL';
  const majorFilter = state.adminStudentMajorFilter || 'ALL';

  const filtered = allGrouped.filter((st) => {
    if (courseFilter !== 'ALL' && !st.enrollments.some((e) => e.courseCode === courseFilter)) return false;
    if (cohortFilter !== 'ALL' && !st.cohorts.has(cohortFilter)) return false;
    if (majorFilter !== 'ALL' && st.major !== majorFilter) return false;
    if (search) {
      const hay = `${st.studentNumber} ${st.fullName} ${st.email} ${st.major} ${Array.from(st.cohorts).join(' ')}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  const maxShown = 200;
  const shown = filtered.slice(0, maxShown);
  const busy = !!state.adminBusy;

  return `
    <datalist id="adminCohortsList">
      ${cohortNames.map((cn) => `<option value="${esc(cn)}"></option>`).join('')}
    </datalist>

    <div class="card accent-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h2 style="margin:0;font-size:1.05rem;">Add 1 Student (Single Enrollment)</h2>
        <span class="badge badge-info">Custom email &amp; cohort are optional</span>
      </div>
      <form onsubmit="event.preventDefault();window.AIS.adminAddSingleStudent();">
        <div class="grid-2" style="gap:10px;margin-bottom:12px;">
          <div>
            <label class="field-label">Full Name</label>
            <input id="admSingleName" class="input" type="text" placeholder="e.g. Mohammed Majed" required />
          </div>
          <div>
            <label class="field-label">Student Number <span style="font-weight:400;color:var(--muted);">(optional if email given)</span></label>
            <input id="admSingleNum" class="input" type="text" placeholder="e.g. JD2616049" />
          </div>
          <div>
            <label class="field-label">Custom Email <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
            <input id="admSingleEmail" class="input" type="email" placeholder="Leave blank for ID@student.sla.edu.sa" />
          </div>
          <div>
            <label class="field-label">Cohort <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
            <input id="admSingleCohort" class="input" type="text" list="adminCohortsList" maxlength="40" placeholder="e.g. C16 M1 (blank = General)" />
            <div style="font-size:0.74rem;color:var(--muted);margin-top:3px;">For Major (*215) courses, use one shared group name (e.g. <code>AISC Major</code>) so all cohorts in that major share one live room.</div>
          </div>
          <div>
            <label class="field-label">Major <span style="font-weight:400;color:var(--muted);">(optional)</span></label>
            <select id="admSingleMajor" class="select">
              <option value="">None / Not set</option>
              ${SLA_MAJORS.map((m) => `<option value="${esc(m.code)}">${esc(m.code)} — ${esc(m.name)}</option>`).join('')}
            </select>
          </div>
        </div>
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:4px;">
            <label class="field-label" style="margin:0;">Enroll in Courses</label>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;" onclick="window.AIS.toggleAllAdminSingleCourses(true)">Select All</button>
              <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;" onclick="window.AIS.toggleAllAdminSingleCourses(false)">Clear</button>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${sortedCourses
              .map(
                (c) => `
              <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border:1.5px solid var(--bdr);border-radius:999px;background:#F8FAFC;font-size:0.84rem;font-weight:700;cursor:pointer;">
                <input type="checkbox" name="admSingleCourse" value="${esc(c.code)}" />
                ${c.icon} ${esc(c.code)} ${courseGroupingBadge(c)}
              </label>
            `
              )
              .join('')}
          </div>
        </div>
        <button type="submit" class="btn cyan" ${busy ? 'disabled' : ''}>
          ${busy ? 'Adding...' : '+ Add Student'}
        </button>
      </form>
    </div>

    <div class="card accent-ok">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h2 style="margin:0;font-size:1.05rem;">Bulk Upload Students (Multi-Course)</h2>
        <span class="badge badge-ok">Paste once → enroll into all checked courses</span>
      </div>

      <div style="margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:4px;">
          <label class="field-label" style="margin:0;">1. Select Courses</label>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;" onclick="window.AIS.selectAdminCoursesByGrouping('cohort')">Shared (Cohort) Courses</button>
            <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;" onclick="window.AIS.selectAdminCoursesByGrouping('major')">Major (*215) Courses</button>
            <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;" onclick="window.AIS.toggleAllAdminCourses(true)">Select All</button>
            <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.76rem;" onclick="window.AIS.toggleAllAdminCourses(false)">Clear</button>
          </div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${sortedCourses
            .map(
              (c) => `
            <label style="display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border:1.5px solid var(--bdr);border-radius:999px;background:#F8FAFC;font-size:0.84rem;font-weight:700;cursor:pointer;">
              <input type="checkbox" name="admStudentCourse" value="${esc(c.code)}" onchange="window.AIS.previewAdminRoster()" />
              ${c.icon} ${esc(c.code)} ${courseGroupingBadge(c)}
            </label>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="grid-2" style="gap:10px;margin-bottom:10px;">
        <div>
          <label class="field-label">2. Default Cohort <span style="font-weight:400;color:var(--muted);">(for Cohort courses if sheet has no Cohort column)</span></label>
          <input id="admDefaultCohort" class="input" type="text" maxlength="40" placeholder="e.g. C16 M1" oninput="window.AIS.previewAdminRoster()" />
        </div>
        <div>
          <label class="field-label">Major Group Prefix <span style="font-weight:400;color:var(--muted);">(optional, e.g. C16 → "C16 AISC")</span></label>
          <input id="admMajorGroupPrefix" class="input" type="text" maxlength="24" placeholder='Blank → "AISC Major"' oninput="window.AIS.previewAdminRoster()" />
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:0.84rem;font-weight:700;cursor:pointer;color:var(--navy);">
          <input type="checkbox" id="admAutoRouteMajors" checked onchange="window.AIS.previewAdminRoster()" />
          Auto-route Major (*215) courses using the Major column (groups students by Major instead of Cohort)
        </label>
      </div>

      <div style="margin-bottom:10px;">
        <label class="field-label">3. Paste from Excel / Google Sheets OR Upload CSV</label>
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <input id="admRosterFileInput" type="file" accept=".csv,.tsv,.txt" style="font-size:0.82rem;" onchange="window.AIS.loadAdminRosterFile(this)" />
          <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.downloadRosterTemplate()">⬇ Download CSV Template</button>
        </div>
        <textarea
          id="admBulkRosterTextarea"
          class="textarea"
          style="min-height:140px;font-family:monospace;font-size:0.85rem;"
          placeholder="Paste from Excel / Sheets (Cohort, Major, Student #, Name — or legacy 2/3-col):&#10;C16 M1, AISC, JD2616049, Mohammed Majed&#10;C16 M2, LSCM, JD2616023, Ibrahim Alnamlah&#10;C16 M1, HSE, JD2616055, Khalid Alharbi"
          oninput="window.AIS.previewAdminRoster()"
        ></textarea>
      </div>

      <div id="adminRosterPreview" style="margin-bottom:12px;font-size:0.84rem;color:var(--muted);min-height:20px;">
        Paste rows or load a CSV file to see a live count before uploading.
      </div>

      <button type="button" class="btn ok" ${busy ? 'disabled' : ''} onclick="window.AIS.adminBulkUploadStudents()">
        ${busy ? 'Uploading...' : 'Upload & Enroll Students'}
      </button>
    </div>

    ${
      cohortNames.length || majorCodes.length
        ? `<div class="card accent-cyan">
            <h2 style="margin:0 0 8px;font-size:1.02rem;">Copy Existing Cohort or Major Group to More Courses</h2>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px;">
              <select id="admCopyCohortSelect" class="select" style="width:auto;min-width:220px;">
                ${
                  cohortNames.length
                    ? `<optgroup label="Cohorts (Shared Classes)">
                        ${cohortNames
                          .map(
                            (cn) => `<option value="${esc(cn)}">${esc(cn)} (${cohortEmailsMap.get(cn).size} student${cohortEmailsMap.get(cn).size === 1 ? '' : 's'})</option>`
                          )
                          .join('')}
                      </optgroup>`
                    : ''
                }
                ${
                  majorCodes.length
                    ? `<optgroup label="Majors (Program Groups)">
                        ${majorCodes
                          .map(
                            (mc) => `<option value="major:${esc(mc)}">🎓 ${esc(mc)} Major (${majorEmailsMap.get(mc).size} student${majorEmailsMap.get(mc).size === 1 ? '' : 's'})</option>`
                          )
                          .join('')}
                      </optgroup>`
                    : ''
                }
              </select>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${sortedCourses
                  .map(
                    (c) => `
                  <label style="display:inline-flex;align-items:center;gap:5px;padding:5px 10px;border:1.5px solid var(--bdr);border-radius:999px;background:#F8FAFC;font-size:0.82rem;font-weight:700;cursor:pointer;">
                    <input type="checkbox" name="admCopyCourse" value="${esc(c.code)}" />
                    ${esc(c.code)} ${courseGroupingBadge(c)}
                  </label>
                `
                  )
                  .join('')}
              </div>
            </div>
            <div style="font-size:0.78rem;color:var(--muted);margin-bottom:10px;">Tip: Major (*215) courses usually group students by Major (not Cohort).</div>
            <button type="button" class="btn cyan" ${busy ? 'disabled' : ''} onclick="window.AIS.adminCopyCohortToCourses()">
              ${busy ? 'Enrolling...' : 'Enroll Selected Group in Checked Courses'}
            </button>
          </div>`
        : ''
    }

    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <h2 style="margin:0;font-size:1.05rem;">
          Student Directory (${allGrouped.length} unique &bull; ${allRows.length} enrollment${allRows.length === 1 ? '' : 's'})
        </h2>
        <button type="button" class="btn ghost" style="padding:5px 10px;font-size:0.8rem;" onclick="window.AIS.refreshAdminAllRosters()">↻ Refresh</button>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <input
          id="admStudentSearchInput"
          class="input"
          style="flex:1;min-width:180px;padding:7px 10px;"
          type="text"
          placeholder="Search student #, name, email, or cohort..."
          value="${esc(state.adminStudentSearch || '')}"
          oninput="window.AIS.setAdminStudentFilter('search', this.value)"
        />
        <select class="select" style="width:auto;padding:7px 10px;" onchange="window.AIS.setAdminStudentFilter('course', this.value)">
          <option value="ALL" ${courseFilter === 'ALL' ? 'selected' : ''}>All Courses</option>
          ${sortedCourses
            .map((c) => `<option value="${esc(c.code)}" ${courseFilter === c.code ? 'selected' : ''}>${esc(c.code)}</option>`)
            .join('')}
        </select>
        <select class="select" style="width:auto;padding:7px 10px;" onchange="window.AIS.setAdminStudentFilter('cohort', this.value)">
          <option value="ALL" ${cohortFilter === 'ALL' ? 'selected' : ''}>All Cohorts</option>
          ${cohortNames
            .map((cn) => `<option value="${esc(cn)}" ${cohortFilter === cn ? 'selected' : ''}>${esc(cn)}</option>`)
            .join('')}
        </select>
        <select class="select" style="width:auto;padding:7px 10px;" onchange="window.AIS.setAdminStudentFilter('major', this.value)">
          <option value="ALL" ${majorFilter === 'ALL' ? 'selected' : ''}>All Majors</option>
          ${majorCodes
            .map(
              (mc) => `<option value="${esc(mc)}" ${majorFilter === mc ? 'selected' : ''}>🎓 ${esc(mc)} (${majorEmailsMap.get(mc).size})</option>`
            )
            .join('')}
        </select>
      </div>

      ${
        shown.length
          ? `<div style="font-size:0.8rem;color:var(--muted);margin-bottom:6px;">
              Showing ${shown.length} of ${filtered.length} matching student${filtered.length === 1 ? '' : 's'}
            </div>
            <div style="overflow-x:auto;">
              <table class="ops-table">
                <thead>
                  <tr>
                    <th>Student #</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Major</th>
                    <th>Cohort(s)</th>
                    <th>Enrolled Courses</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  ${shown
                    .map((st) => {
                      const majorBadge = st.major
                        ? `<span class="badge badge-warn" style="background:#FEF3C7;color:#92400E;border-color:#FCD34D;">🎓 ${esc(st.major)}</span>`
                        : '<span style="color:var(--muted);font-size:0.8rem;">—</span>';
                      const cohortBadges = Array.from(st.cohorts)
                        .sort((a, b) => a.localeCompare(b))
                        .map((cn) => `<span class="badge badge-info" style="margin-right:4px;">${esc(cn)}</span>`)
                        .join('');
                      const courseBadges = [...st.enrollments]
                        .sort((a, b) => a.courseCode.localeCompare(b.courseCode))
                        .map(
                          (en) => `
                        <span class="badge badge-ok" style="margin-right:4px;margin-bottom:2px;display:inline-flex;align-items:center;gap:4px;">
                          ${esc(en.courseCode)}
                          <button type="button" title="Remove from ${esc(en.courseCode)}" style="background:none;border:none;color:#065F46;font-weight:900;cursor:pointer;padding:0 2px;line-height:1;" onclick="window.AIS.adminRemoveStudentEnrollment('${esc(st.email)}', '${esc(en.courseCode)}')">×</button>
                        </span>`
                        )
                        .join('');
                      return `
                        <tr>
                          <td><strong>${esc(st.studentNumber)}</strong></td>
                          <td>${esc(st.fullName)}</td>
                          <td style="font-size:0.82rem;color:var(--muted);">${esc(st.email)}</td>
                          <td>${majorBadge}</td>
                          <td>${cohortBadges || '<span style="color:var(--muted);font-size:0.8rem;">—</span>'}</td>
                          <td>${courseBadges}</td>
                          <td style="text-align:right;">
                            <button type="button" class="btn ghost" style="padding:3px 8px;font-size:0.74rem;color:var(--err);" onclick="window.AIS.adminRemoveStudentAllCourses('${esc(st.email)}')">Remove All</button>
                          </td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
          : `<div style="color:var(--muted);font-size:0.9rem;">No students found. Upload a roster above to get started.</div>`
      }
    </div>
  `;
}

export function renderAdminPanelHtml(state) {
  const sortedCourses = [...SLA_COURSES].sort((a, b) => a.code.localeCompare(b.code));
  const adminTab = state.adminTab === 'STUDENTS' ? 'STUDENTS' : 'STAFF';

  return `
    <div class="landing-shell minimal">
      <div class="card hero" style="padding:16px 18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <h1 style="margin:0;font-size:1.35rem;">⚙️ Platform Admin</h1>
            <div style="font-size:0.86rem;color:#BAE6FD;margin-top:2px;">
              Manage staff roles, courses, and bulk student enrollments.
            </div>
          </div>
          <button type="button" class="btn ghost" onclick="window.AIS.closeAdminPanel()">← Back</button>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          <button
            type="button"
            class="track-pill ${adminTab === 'STAFF' ? 'active' : ''}"
            onclick="window.AIS.setAdminTab('STAFF')"
          >👨‍🏫 Staff &amp; Roles</button>
          <button
            type="button"
            class="track-pill ${adminTab === 'STUDENTS' ? 'active' : ''}"
            onclick="window.AIS.setAdminTab('STUDENTS')"
          >🎓 Students &amp; Cohorts</button>
        </div>
      </div>

      ${
        state.adminMsg
          ? `<div class="card" style="padding:10px 14px;background:${state.adminMsgErr ? 'var(--err-soft)' : 'var(--ok-soft)'};border-color:${state.adminMsgErr ? '#FECACA' : '#A7F3D0'};color:${state.adminMsgErr ? '#991B1B' : '#065F46'};font-weight:700;font-size:0.88rem;">
              ${esc(state.adminMsg)}
            </div>`
          : ''
      }

      ${adminTab === 'STUDENTS' ? renderStudentsTabHtml(state, sortedCourses) : renderStaffTabHtml(state, sortedCourses)}
    </div>
  `;
}
