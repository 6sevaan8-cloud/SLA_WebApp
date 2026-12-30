import { SLA_COURSES } from '../data/courses.js?v=258';
import { esc } from './views-shift.js?v=59';

export function filterCourses(search = '', statusFilter = 'ALL', trackFilter = 'ALL', allowedCodes = null) {
  const q = String(search || '').trim().toLowerCase();
  const allowedSet = Array.isArray(allowedCodes)
    ? new Set(allowedCodes.map((x) => String(x).toUpperCase()))
    : null;

  const filtered = SLA_COURSES.filter((c) => {
    if (allowedSet && !allowedSet.has(c.code.toUpperCase())) return false;
    if (statusFilter === 'LIVE' && !c.active) return false;
    if (statusFilter === 'SOON' && c.active) return false;
    if (trackFilter !== 'ALL' && c.track !== trackFilter) return false;
    if (!q) return true;
    const haystack = [c.code, c.title, c.titleAr, c.track, ...(c.keywords || [])]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });

  // Always keep courses in strict alphabetical order by course code
  return filtered.sort((a, b) => a.code.localeCompare(b.code));
}

export function renderRootLoginHtml(state) {
  const mode = state.authTab === 'TEACHER' ? 'TEACHER' : 'STUDENT';
  const sub = state.studentAuthSubTab || 'SIGN_IN';
  return `
    <div class="auth-wrap-compact">
      <div class="card">
        <div style="text-align:center;margin-bottom:14px;">
          <div style="font-weight:900;font-size:1.35rem;color:var(--navy);">🏫 SLA</div>
        </div>

        <div class="auth-tabs-compact" style="grid-template-columns:1fr 1fr;">
          <button type="button" class="btn ${mode === 'STUDENT' ? 'cyan' : 'ghost'}" onclick="window.AIS.setAuthTab('STUDENT')">Student</button>
          <button type="button" class="btn ${mode === 'TEACHER' ? 'purple' : 'ghost'}" onclick="window.AIS.setAuthTab('TEACHER')">Teacher</button>
        </div>

        ${
          state.authError
            ? `<div style="margin-bottom:10px;padding:9px 11px;border-radius:9px;background:var(--err-soft);border:1px solid #FECACA;color:#991B1B;font-weight:700;font-size:0.86rem;">
                ${esc(state.authError)}
              </div>`
            : ''
        }

        ${
          mode === 'TEACHER'
            ? `<div style="padding:6px 0;">
                <button type="button" class="btn purple lg" style="width:100%;" ${state.authBusy ? 'disabled' : ''} onclick="window.AIS.handleTeacherGoogleAuth()">
                  Sign In with Google
                </button>
              </div>`
            : `<form onsubmit="event.preventDefault();window.AIS.handleRosterStudentAuth(${sub === 'ACTIVATE'});">
                <div style="display:flex;gap:6px;margin-bottom:12px;">
                  <button type="button" class="track-pill ${sub === 'SIGN_IN' ? 'active' : ''}" style="flex:1;" onclick="window.AIS.setStudentAuthSubTab('SIGN_IN')">Sign In</button>
                  <button type="button" class="track-pill ${sub === 'ACTIVATE' ? 'active' : ''}" style="flex:1;" onclick="window.AIS.setStudentAuthSubTab('ACTIVATE')">First Time</button>
                </div>

                <label class="field-label">Student Number or Email</label>
                <input id="inpStudentNumber" class="input" type="text" placeholder="JD2616049 or name@email.com" autocomplete="username" style="margin-bottom:4px;">
                <div style="font-size:0.78rem;color:var(--muted);margin-bottom:10px;">
                  Enter your SLA ID (auto-adds <code>@student.sla.edu.sa</code>) or your full email
                </div>

                <label class="field-label">6-Character PIN (letters &amp; numbers)</label>
                <input id="inpPin" class="input" type="password" maxlength="24" placeholder="e.g. A4B9K2" autocomplete="${sub === 'ACTIVATE' ? 'new-password' : 'current-password'}">

                <button type="submit" class="btn ${sub === 'ACTIVATE' ? 'ok' : 'cyan'} lg" style="width:100%;margin-top:14px;" ${state.authBusy ? 'disabled' : ''}>
                  ${state.authBusy ? 'Checking...' : sub === 'ACTIVATE' ? 'Activate & Send Email →' : 'Sign In →'}
                </button>
              </form>`
        }
      </div>
      <div class="card" style="margin-top:14px;text-align:center;padding:16px 18px;">
        <div style="font-weight:800;font-size:1.02rem;color:var(--navy);">📋 ILP Portal (خطة التعلم الفردية)</div>
        <div style="font-size:0.84rem;color:var(--muted);margin-top:4px;">
          Individual Learning Plan — Trainee Form &amp; Counsellor Dashboard
        </div>
        <a href="/ilp" class="btn purple" style="width:100%;margin-top:10px;text-decoration:none;display:inline-flex;justify-content:center;">
          Open ILP Portal →
        </a>
      </div>
    </div>
  `;
}

export function renderCourseCardsHtml(state) {
  const isStudent = state.user && !state.isTeacher;
  const isRestrictedTeacher = state.isTeacher && !state.isAdmin;
  const enrollments = Array.isArray(state.studentEnrollments) ? state.studentEnrollments : [];
  const allowedCodes = isStudent
    ? enrollments.map((e) => e.courseCode)
    : isRestrictedTeacher
    ? Array.isArray(state.teacherCourses) ? state.teacherCourses : []
    : null;
  const cohortByCode = Object.fromEntries(
    enrollments.map((e) => [String(e.courseCode || '').toUpperCase(), e.cohortName || ''])
  );

  const list = filterCourses(state.courseSearch, state.courseStatusFilter, state.courseTrackFilter, allowedCodes);

  if (!list.length) {
    return `
      <div class="card" style="text-align:center;padding:24px 16px;">
        <div style="font-weight:700;margin-bottom:8px;">${isRestrictedTeacher ? 'No courses assigned to your teacher account yet.' : 'No courses found.'}</div>
        ${!isRestrictedTeacher ? '<button class="btn cyan" onclick="window.AIS.resetCourseFilters()">Show All</button>' : ''}
      </div>
    `;
  }

  return `
    <div class="course-grid minimal">
      ${list
        .map((c) => {
          const isLive = !!c.active;
          const accent = esc(c.accent || (isLive ? 'cyan' : 'warn'));
          const cohortBadge = isStudent ? cohortByCode[c.code.toUpperCase()] || '' : '';
          return `
            <button type="button" class="course-tile accent-${accent} ${isLive ? '' : 'is-soon'}" onclick="window.AIS.selectCourse('${esc(c.code)}')">
              <div class="course-tile-top">
                <span class="course-icon" aria-hidden="true">${c.icon}</span>
                <span class="course-code">${esc(c.code)}</span>
                ${
                  cohortBadge
                    ? `<span class="badge badge-info" style="margin-left:auto;">${esc(cohortBadge)}</span>`
                    : !isLive
                    ? '<span class="badge badge-warn" style="margin-left:auto;">Soon</span>'
                    : ''
                }
              </div>
              <div class="course-title">${esc(c.title)}</div>
              ${c.titleAr ? `<div class="course-title-ar" dir="rtl">${esc(c.titleAr)}</div>` : ''}
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

export function renderHomeLandingHtml(state) {
  const isStudent = state.user && !state.isTeacher;
  const isRestrictedTeacher = state.isTeacher && !state.isAdmin;
  const totalVisible = isStudent
    ? (state.studentEnrollments || []).length
    : isRestrictedTeacher
    ? (state.teacherCourses || []).length
    : SLA_COURSES.length;
  const showSearch = totalVisible > 3;

  return `
    <div class="landing-shell minimal">
      ${
        showSearch
          ? `<div class="landing-bar">
              <div class="search-wrap">
                <span class="search-icon" aria-hidden="true">🔍</span>
                <input
                  id="courseSearchInput"
                  class="input search-input"
                  type="search"
                  placeholder="Search courses..."
                  value="${esc(state.courseSearch || '')}"
                  oninput="window.AIS.updateCourseSearch(this.value)"
                  aria-label="Search SLA courses"
                />
                <button
                  id="courseSearchClearBtn"
                  type="button"
                  class="search-clear"
                  style="display:${state.courseSearch ? 'inline-flex' : 'none'};"
                  onclick="window.AIS.resetCourseFilters()"
                  title="Clear"
                >✕</button>
              </div>
            </div>`
          : ''
      }

      <section id="courseGridMount" aria-live="polite">
        ${renderCourseCardsHtml(state)}
      </section>

      <section style="margin-top:16px;">
        <div class="card accent-cyan" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;padding:16px 18px;">
          <div style="min-width:220px;flex:1;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span style="font-size:1.35rem;">📚</span>
              <strong style="font-size:1.08rem;color:var(--navy);">Extra Study — English for Different Purposes</strong>
              <span class="badge badge-ok">Open to All Students</span>
            </div>
            <div style="font-size:0.86rem;color:var(--muted);">
              📐 <strong>STEP Grammar</strong> (30 units + Arabic help) &bull;
              🚢 <strong>Logistics English</strong> (16 units + offline roleplays) &bull;
              🎓 <strong>IELTS Lab</strong> (4 skills + exam traps)
            </div>
            <div dir="rtl" style="font-size:0.85rem;color:var(--cyan);font-weight:700;margin-top:3px;">
              مذاكرة إضافية مع شرح بالعربية وحفظ التقدم ومواد ورقية مخصصة
            </div>
          </div>
          <button type="button" class="btn cyan lg" onclick="window.AIS.openExtraStudy()">
            ${state.isTeacher ? 'Open Extra Study & Tracker →' : 'Open Extra Study →'}
          </button>
        </div>
      </section>

      <section style="margin-top:14px;">
        <div class="card accent-purple" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;padding:16px 18px;">
          <div style="min-width:220px;flex:1;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span style="font-size:1.35rem;">📋</span>
              <strong style="font-size:1.08rem;color:var(--navy);">ILP Portal (خطة التعلم الفردية)</strong>
              <span class="badge badge-purple">SLA-TA-F-016 &amp; 017</span>
            </div>
            <div style="font-size:0.86rem;color:var(--muted);">
              Individual Learning Plan — S.M.A.R.T. Goal Setting, Trimester Progress Reviews &amp; Counsellor Dashboard
            </div>
            <div dir="rtl" style="font-size:0.85rem;color:var(--purple);font-weight:700;margin-top:3px;">
              خطة التعلم الفردية — تحديد الأهداف الذكية ومراجعة التقدم الفصلي
            </div>
          </div>
          <a href="/ilp" class="btn purple lg" style="text-decoration:none;">
            Open ILP Portal →
          </a>
        </div>
      </section>
    </div>
  `;
}

export function renderCoursePlaceholderHtml(courseMeta) {
  const note = courseMeta.placeholderNote || 'This course is coming soon. Please check back once the syllabus is ready.';
  return `
    <div class="auth-wrap-compact">
      <div class="card accent-warn" style="text-align:center;padding:28px 22px;">
        <div style="font-size:2.6rem;">${courseMeta.icon}</div>
        <h1 style="margin:6px 0 2px;font-size:1.6rem;">${esc(courseMeta.code)}</h1>
        <div style="font-weight:800;font-size:1.08rem;color:var(--ink);">${esc(courseMeta.title)}</div>
        ${courseMeta.titleAr ? `<div dir="rtl" style="color:var(--cyan);font-size:0.95rem;margin-top:3px;">${esc(courseMeta.titleAr)}</div>` : ''}
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:14px 0 12px;">
          <span class="badge badge-warn">Placeholder — Spec Pending</span>
          ${courseMeta.term ? `<span class="badge badge-info">📅 ${esc(courseMeta.term)}</span>` : ''}
          ${courseMeta.expectedCohortSize ? `<span class="badge badge-purple">👤 ${esc(courseMeta.expectedCohortSize)}</span>` : ''}
        </div>
        <p style="color:var(--muted);font-size:0.92rem;line-height:1.5;margin:8px auto 18px;max-width:440px;">${esc(note)}</p>
        <button class="btn cyan" onclick="window.AIS.goHome()">← All Courses</button>
      </div>
    </div>
  `;
}
