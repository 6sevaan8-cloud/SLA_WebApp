import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  deleteUser,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  signInAnonymously,
  signOut,
  setPersistence,
  browserLocalPersistence
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  onSnapshot,
  getDocs,
  writeBatch,
  arrayUnion,
  arrayRemove,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';

export const FIREBASE_CONFIG = {
  projectId: 'ais215jan27',
  appId: '1:713891569328:web:570fd9a4814eeef7ffa575',
  storageBucket: 'ais215jan27.firebasestorage.app',
  apiKey: 'AIzaSyBX_xSMoEWrE4RB4ltkIXZ6DsHIioSQZ68',
  authDomain: 'slaksa.firebaseapp.com',
  messagingSenderId: '713891569328'
};

export const TEACHER_EMAIL = '6sevaan8@gmail.com';
export const SLA_STUDENT_EMAIL_DOMAIN = 'student.sla.edu.sa';

export const app = initializeApp(FIREBASE_CONFIG);
export const auth = getAuth(app);
export const db = getFirestore(app);

// Ensure long-lived browser persistence so returning students never re-type on their own phone/PC
setPersistence(auth, browserLocalPersistence).catch(() => {});

export {
  onAuthStateChanged,
  signOut,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  onSnapshot,
  getDocs,
  writeBatch,
  arrayUnion,
  arrayRemove,
  serverTimestamp
};

export function normalizeTraineeId(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '');
}

export function isValidEmailAddress(raw) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(raw || '').trim());
}

export function normalizeStudentNumber(raw) {
  let s = String(raw || '').trim();
  const domainSuffix = '@' + SLA_STUDENT_EMAIL_DOMAIN;
  if (s.toLowerCase().endsWith(domainSuffix)) {
    s = s.slice(0, -domainSuffix.length);
  } else if (s.includes('@')) {
    s = s.split('@')[0];
  }
  const clean = s.replace(/[^a-zA-Z0-9_-]/g, '');
  if (!clean || clean.length < 2) {
    throw new Error('Enter your SLA student number or email address.');
  }
  return clean.toUpperCase();
}

export function slaStudentEmail(studentNumber) {
  const s = String(studentNumber || '').trim().toLowerCase();
  if (s.includes('@')) {
    if (!isValidEmailAddress(s)) {
      throw new Error('Enter a valid email address (example: name@gmail.com).');
    }
    return s;
  }
  const domainSuffix = '@' + SLA_STUDENT_EMAIL_DOMAIN;
  const cleanLower = normalizeStudentNumber(studentNumber).toLowerCase();
  return `${cleanLower}${domainSuffix}`;
}

export function validateSixCharAlphanumericPin(pin) {
  const clean = String(pin || '').trim();
  if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,24}$/.test(clean)) {
    throw new Error('PIN must be at least 6 characters with letters and numbers (example: A4B9K2).');
  }
  return clean;
}

export function traineeSyntheticEmail(traineeId) {
  const clean = normalizeTraineeId(traineeId);
  if (!clean || clean.length < 2) throw new Error('Enter a Trainee ID or username (at least 2 letters/digits).');
  return `${clean}@ais215.sla.app`;
}

export function traineeSyntheticPassword(pin) {
  const cleanPin = String(pin || '').trim();
  if (cleanPin.length < 4) throw new Error('Choose at least a 4-character personal PIN/passcode.');
  return `SLA27#${cleanPin}`;
}

/**
 * Look up a student's preloaded roster record in `/rosters/{courseCode}/students/{emailLower}`
 */
export async function checkCourseRosterEnrollment(courseCode, email) {
  const code = String(courseCode || '').trim().toUpperCase();
  const emailLower = String(email || '').trim().toLowerCase();
  if (!code || !emailLower) return null;
  try {
    const snap = await getDoc(doc(db, 'rosters', code, 'students', emailLower));
    if (!snap.exists()) return null;
    const data = snap.data();
    if (data.active === false) return null;
    return data;
  } catch (_) {
    return null;
  }
}

/**
 * Find ALL courses where this student's `@student.sla.edu.sa` email is preloaded.
 */
export async function findAllStudentEnrollments(courseCodes, email) {
  const codes = Array.isArray(courseCodes) ? courseCodes : [];
  const emailLower = String(email || '').trim().toLowerCase();
  if (!codes.length || !emailLower) return [];
  const results = await Promise.all(
    codes.map(async (code) => {
      const data = await checkCourseRosterEnrollment(code, emailLower);
      return data ? { ...data, courseCode: String(code).toUpperCase() } : null;
    })
  );
  return results
    .filter(Boolean)
    .sort((a, b) => a.courseCode.localeCompare(b.courseCode));
}

/**
 * Roster-Locked SLA Student Auth (`<studentNumber>@student.sla.edu.sa` + 6-char alphanumeric PIN)
 * - Supports both single-course (`/ais215`) and unified root login (`/` across all courseCodes).
 * - Unauthorized sign-ups are immediately deleted and blocked.
 */
export async function slaRosterStudentAuth({ courseCode, courseCodes, studentNumber, pin, isActivation }) {
  const singleCode = courseCode ? String(courseCode).trim().toUpperCase() : '';
  const allCodes = Array.isArray(courseCodes) && courseCodes.length ? courseCodes : (singleCode ? [singleCode] : ['AIS215']);
  const rawInput = String(studentNumber || '').trim();
  const email = slaStudentEmail(rawInput);
  const cleanNum = rawInput.includes('@')
    ? email.split('@')[0].replace(/[^a-zA-Z0-9_-]/g, '').toUpperCase().slice(0, 40) || 'STUDENT'
    : normalizeStudentNumber(rawInput);
  const validPin = validateSixCharAlphanumericPin(pin);
  const password = `SLA#${validPin}`;

  const resolveEnrollments = async () => {
    if (singleCode) {
      const one = await checkCourseRosterEnrollment(singleCode, email);
      return one ? [{ ...one, courseCode: singleCode }] : [];
    }
    return findAllStudentEnrollments(allCodes, email);
  };

  let cred;
  if (isActivation) {
    try {
      cred = await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        throw new Error('This account is already activated. Switch to "Sign In".');
      }
      throw new Error(err.message || 'Could not activate account. Check your student number/email and PIN.');
    }

    const enrollments = await resolveEnrollments();
    if (!enrollments.length) {
      try {
        await deleteUser(cred.user);
      } catch (_) {
        await signOut(auth).catch(() => {});
      }
      throw new Error(
        singleCode
          ? `Your account (${email}) is not on the ${singleCode} class list. Ask your teacher.`
          : `Your account (${email}) is not on any SLA class list. Ask your teacher.`
      );
    }
    const roster = enrollments[0];

    await updateProfile(cred.user, { displayName: roster.fullName });
    await setDoc(
      doc(db, 'users', cred.user.uid),
      {
        uid: cred.user.uid,
        traineeId: roster.studentNumber || cleanNum,
        displayName: String(roster.fullName || cleanNum).slice(0, 75),
        email,
        cohortId: roster.cohortId || '',
        cohortName: roster.cohortName || '',
        role: 'student',
        xp: 0,
        streak: 0,
        eraRank: 'Cadet Operator',
        completedSessions: [],
        practiceStats: {},
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );

    try {
      await sendEmailVerification(cred.user);
    } catch (_) {}

    return { user: cred.user, roster, enrollments, needsVerification: !cred.user.emailVerified };
  }

  // Returning student Sign In
  try {
    cred = await signInWithEmailAndPassword(auth, email, password);
  } catch (_) {
    throw new Error('Wrong student number/email or PIN. First time here? Tap "First Time".');
  }

  const enrollments = await resolveEnrollments();
  if (!enrollments.length) {
    await signOut(auth).catch(() => {});
    throw new Error(
      singleCode
        ? `Your account (${email}) is not on the ${singleCode} class list. Ask your teacher.`
        : `Your account (${email}) is not on any SLA class list. Ask your teacher.`
    );
  }
  const roster = enrollments[0];

  const uRef = doc(db, 'users', cred.user.uid);
  const snap = await getDoc(uRef);
  if (!snap.exists()) {
    await setDoc(uRef, {
      uid: cred.user.uid,
      traineeId: roster.studentNumber || cleanNum,
      displayName: String(roster.fullName || cleanNum).slice(0, 75),
      email,
      cohortId: roster.cohortId || '',
      cohortName: roster.cohortName || '',
      role: 'student',
      xp: 0,
      streak: 0,
      eraRank: 'Cadet Operator',
      completedSessions: [],
      practiceStats: {},
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } else {
    await updateDoc(uRef, {
      traineeId: roster.studentNumber || cleanNum,
      displayName: String(roster.fullName || snap.data().displayName || cleanNum).slice(0, 75),
      cohortId: roster.cohortId || snap.data().cohortId || '',
      cohortName: roster.cohortName || snap.data().cohortName || '',
      updatedAt: serverTimestamp()
    }).catch(() => {});
  }

  try {
    await cred.user.reload();
  } catch (_) {}

  const curUser = auth.currentUser || cred.user;
  return { user: curUser, roster, enrollments, needsVerification: !curUser.emailVerified };
}

export async function resendStudentVerification() {
  if (!auth.currentUser) throw new Error('Sign in first to resend the verification email.');
  await sendEmailVerification(auth.currentUser);
}

export async function refreshEmailVerificationStatus() {
  if (!auth.currentUser) return false;
  await auth.currentUser.reload();
  return !!auth.currentUser.emailVerified;
}

/**
 * Open Student Account Login or Registration (used ONLY on non-roster-locked courses)
 */
export async function studentLoginOrRegister({ traineeId, pin, displayName, isNewAccount }) {
  const cleanId = normalizeTraineeId(traineeId);
  const email = traineeSyntheticEmail(cleanId);
  const password = traineeSyntheticPassword(pin);
  const cleanName = String(displayName || '').trim();

  let cred;
  if (isNewAccount) {
    if (cleanName.length < 2) throw new Error('Please enter your full name for first-time account setup.');
    cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName: cleanName });
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid: cred.user.uid,
      traineeId: cleanId,
      displayName: cleanName.slice(0, 75),
      email,
      role: 'student',
      xp: 0,
      streak: 0,
      eraRank: 'Cadet Operator',
      completedSessions: [],
      practiceStats: {},
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } else {
    try {
      cred = await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      if (
        (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-credential') &&
        cleanName.length >= 2
      ) {
        try {
          cred = await createUserWithEmailAndPassword(auth, email, password);
          await updateProfile(cred.user, { displayName: cleanName });
          await setDoc(doc(db, 'users', cred.user.uid), {
            uid: cred.user.uid,
            traineeId: cleanId,
            displayName: cleanName.slice(0, 75),
            email,
            role: 'student',
            xp: 0,
            streak: 0,
            eraRank: 'Cadet Operator',
            completedSessions: [],
            practiceStats: {},
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
          return cred.user;
        } catch (createErr) {
          if (createErr.code === 'auth/email-already-in-use') {
            throw new Error('Incorrect PIN for this Trainee ID. Enter your personal PIN (or add a suffix like -2 to create a fresh ID).');
          }
          throw createErr;
        }
      }
      throw new Error('Incorrect Trainee ID or personal PIN. If this is your first day, enter your Full Name or switch to "New Student".');
    }
  }

  const uRef = doc(db, 'users', cred.user.uid);
  const snap = await getDoc(uRef);
  if (!snap.exists()) {
    await setDoc(uRef, {
      uid: cred.user.uid,
      traineeId: cleanId,
      displayName: (cleanName || cred.user.displayName || cleanId).slice(0, 75),
      email,
      role: 'student',
      xp: 0,
      streak: 0,
      eraRank: 'Cadet Operator',
      completedSessions: [],
      practiceStats: {},
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  } else if (cleanName.length >= 2 && cleanName !== snap.data().displayName) {
    await updateDoc(uRef, {
      displayName: cleanName.slice(0, 75),
      updatedAt: serverTimestamp()
    });
  }

  return cred.user;
}

export async function checkSubstituteTeacher(email) {
  const emailLower = String(email || '').trim().toLowerCase();
  if (!emailLower) return null;
  try {
    const snap = await getDoc(doc(db, 'substitutes', emailLower));
    if (!snap.exists()) return null;
    const data = snap.data();
    return data.active === true ? data : null;
  } catch (_) {
    return null;
  }
}

export async function checkStaffAccount(email) {
  const emailLower = String(email || '').trim().toLowerCase();
  if (!emailLower) return null;
  try {
    const snap = await getDoc(doc(db, 'staff', emailLower));
    if (snap.exists() && snap.data().active === true) {
      const d = snap.data();
      return {
        email: emailLower,
        displayName: d.displayName || emailLower,
        role: d.role === 'admin' ? 'admin' : 'teacher',
        courses: Array.isArray(d.courses) ? d.courses.map((c) => String(c).toUpperCase()) : []
      };
    }
  } catch (_) {}
  // Fallback for legacy /substitutes docs
  const legacy = await checkSubstituteTeacher(emailLower);
  if (legacy) {
    return {
      email: emailLower,
      displayName: legacy.displayName || emailLower,
      role: 'teacher',
      courses: ['AIS215']
    };
  }
  return null;
}

/**
 * Instructor / Admin Google Sign-In
 */
export async function teacherGoogleLogin() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  const emailLower = String(cred.user.email || '').trim().toLowerCase();
  if (emailLower === TEACHER_EMAIL.toLowerCase()) {
    await setDoc(
      doc(db, 'admins', cred.user.uid),
      {
        uid: cred.user.uid,
        email: cred.user.email,
        displayName: (cred.user.displayName || 'SLA Admin').slice(0, 90),
        role: 'admin',
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
    return { user: cred.user, role: 'admin', isAdmin: true, isTeacher: true, isMainTeacher: true, isSubstitute: false, courses: [] };
  }
  const staff = await checkStaffAccount(emailLower);
  if (staff) {
    return {
      user: cred.user,
      role: staff.role,
      isAdmin: staff.role === 'admin',
      isTeacher: true,
      isMainTeacher: staff.role === 'admin',
      isSubstitute: staff.role === 'teacher',
      courses: staff.courses || []
    };
  }
  return { user: cred.user, role: null, isAdmin: false, isTeacher: false, isMainTeacher: false, isSubstitute: false, courses: [] };
}

export async function guestQuickDemoLogin(displayName = 'Demo Trainee') {
  const cred = await signInAnonymously(auth);
  const demoId = 'demo_' + cred.user.uid.slice(0, 5).toLowerCase();
  const uRef = doc(db, 'users', cred.user.uid);
  const snap = await getDoc(uRef);
  if (!snap.exists()) {
    await setDoc(uRef, {
      uid: cred.user.uid,
      traineeId: demoId,
      displayName: displayName.slice(0, 75),
      role: 'guest',
      xp: 0,
      streak: 0,
      eraRank: 'Cadet Operator',
      completedSessions: [],
      practiceStats: {},
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
  }
  return cred.user;
}

// Sound & Chime Synthesizer (Zero external audio dependencies for game effects)
let soundEnabled = true;
export function toggleSound() {
  soundEnabled = !soundEnabled;
  return soundEnabled;
}
export function isSoundEnabled() {
  return soundEnabled;
}

export function playTone(kind = 'ok') {
  if (!soundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;
    if (kind === 'ok') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (kind === 'warn' || kind === 'twist') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(349.23, now + 0.12);
      osc.frequency.setValueAtTime(440, now + 0.24);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    } else if (kind === 'err') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(175, now + 0.14);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.31);
    } else if (kind === 'fanfare') {
      osc.type = 'triangle';
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        osc.frequency.setValueAtTime(f, now + i * 0.09);
      });
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.56);
    }
  } catch (_) {}
}
