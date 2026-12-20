import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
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
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.1.0/firebase-firestore.js';

export const FIREBASE_CONFIG = {
  projectId: 'ais215jan27',
  appId: '1:713891569328:web:1352c3e55f6f24abffa575',
  storageBucket: 'ais215jan27.firebasestorage.app',
  apiKey: 'AIzaSyCBQe-IubsxPiPy35MvSzwDYHsNAes35IU',
  authDomain: 'ais215jan27.firebaseapp.com',
  messagingSenderId: '713891569328'
};

export const TEACHER_EMAIL = '6sevaan8@gmail.com';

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
  serverTimestamp
};

export function normalizeTraineeId(raw) {
  return String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '');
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
 * Fast, Unique Student Account Login or Instant First-Time Registration
 * - Returning student: Trainee ID + 4-digit PIN logs straight into their exact Firebase account!
 * - First-time student: Creates their unique account so another student cannot casually jump into it.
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
        // Smart 1-step fallback: if they filled Name + ID + PIN on Login tab and ID doesn't exist yet, try creating!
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
      throw new Error('Incorrect Trainee ID or personal PIN. If this is your first day, enter your Full Name or switch to "First-Time Quick Setup".');
    }
  }

  // Ensure user profile doc exists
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

/**
 * Instructor Google Sign-In (enforced in firestore.rules for 6sevaan8@gmail.com)
 */
export async function teacherGoogleLogin() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await signInWithPopup(auth, provider);
  if (cred.user.email === TEACHER_EMAIL) {
    await setDoc(
      doc(db, 'admins', cred.user.uid),
      {
        uid: cred.user.uid,
        email: cred.user.email,
        displayName: (cred.user.displayName || 'AIS215 Instructor').slice(0, 90),
        role: 'instructor',
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );
  }
  return cred.user;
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
