/**
 * PunPlookLoma (ปันปลูกโลมา) — Firebase v10+ Modular Authentication & Firestore Service
 *
 * วิธีตั้งค่าใช้งานจริงกับ Firebase Console (https://console.firebase.google.com/):
 * 1. สร้างโปรเจกต์ใหม่ -> เพิ่ม Web App (</>) -> คัดลอกค่า firebaseConfig มาวางแทนที่ด้านล่าง
 * 2. ไปที่เมนู Authentication > Sign-in method -> เปิดใช้งาน "Google" และ "Email/Password"
 *    - สำหรับ GitHub: สร้าง OAuth App ที่ https://github.com/settings/developers แล้วนำ Authorization callback URL
 *      จาก Firebase (https://YOUR_PROJECT_ID.firebaseapp.com/__/auth/handler) ไปใส่ จากนั้นนำ Client ID / Client Secret กลับมาใส่ใน Firebase
 * 3. ไปที่ Authentication > Settings > Authorized domains -> เพิ่มโดเมนจริงของคุณ เช่น dulyapungronsang.github.io
 * 4. ไปที่เมนู Firestore Database -> กด Create database และวางกฎความปลอดภัย (Rules) ชุดเดียวครบทุกฟีเจอร์ดังนี้:
 *
 *    rules_version = '2';
 *    service cloud.firestore {
 *      match /databases/{database}/documents {
 *        // ข้อมูลส่วนตัวนักเรียน: exam_history, bookmarks, wrong_questions, stats/streak_data
 *        match /users/{userId}/{document=**} {
 *          allow read, write: if request.auth != null && request.auth.uid == userId;
 *        }
 *
 *        // กระดานจัดอันดับคนขยัน (อ่านได้ทุกคน แก้ไขได้เฉพาะสถิติของบัญชีตัวเอง)
 *        match /leaderboard/{userId} {
 *          allow read: if true;
 *          allow write: if request.auth != null && request.auth.uid == userId;
 *        }
 *
 *        // ห้องแชทพูดคุย (อ่านได้ทุกคน ส่งได้เมื่อล็อกอิน ความยาว 1-300 ตัวอักษร ห้ามแก้ไข/ลบข้อความคนอื่น)
 *        match /chat_rooms/{roomId}/messages/{messageId} {
 *          allow read: if true;
 *          allow create: if request.auth != null
 *                        && request.resource.data.uid == request.auth.uid
 *                        && request.resource.data.text is string
 *                        && request.resource.data.text.size() > 0
 *                        && request.resource.data.text.size() <= 300;
 *          allow update, delete: if false;
 *        }
 *      }
 *    }
 *
 * หมายเหตุ: หากยังไม่ได้ใส่ API Key จริง ระบบจะทำงานใน "โหมดทดลอง (Mock Preview Mode)" โดยอัตโนมัติ
 * เพื่อให้สามารถทดสอบระบบล็อกอิน บันทึกคะแนน แก้ไขชื่อโปรไฟล์ และดูกราฟสถิติได้ทันที
 */

const firebaseConfig = (() => {
  const base = {
    apiKey: 'AIzaSyC4Rd4CS0wBsHFE_jttc2Dk0pt2eH11Ki4',
    authDomain: 'punplookloma-app.firebaseapp.com',
    projectId: 'punplookloma-app',
    storageBucket: 'punplookloma-app.firebasestorage.app',
    messagingSenderId: '648227839229',
    appId: '1:648227839229:web:71a7c0281943b6ab40b294',
  };
  try {
    const raw = localStorage.getItem('punplook_firebase_config_v1');
    if (raw) {
      const ov = JSON.parse(raw);
      if (ov && typeof ov === 'object' && ov.apiKey && ov.projectId) {
        return { ...base, ...ov };
      }
    }
  } catch { /* ignore */ }
  return base;
})();

// ตรวจสอบว่าได้ใส่ค่า Firebase Key จริงแล้วหรือยัง
const IS_FIREBASE_CONFIGURED =
  Boolean(firebaseConfig.apiKey) &&
  !firebaseConfig.apiKey.startsWith('YOUR_') &&
  !firebaseConfig.projectId.startsWith('YOUR_');

const DEMO_USER_STORAGE_KEY = 'punplookloma_demo_user';
const DEMO_ACCOUNTS_STORAGE_KEY = 'punplookloma_demo_accounts';
const DEMO_PROFILE_META_KEY = 'punplookloma_demo_profile_meta';
const DEMO_HISTORY_STORAGE_KEY = 'punplookloma_demo_exam_history';
const DEMO_BOOKMARKS_STORAGE_KEY = 'punplookloma_demo_bookmarks';
const DEMO_WRONG_STORAGE_KEY = 'punplookloma_demo_wrong_questions';
const DEMO_STREAK_STORAGE_KEY = 'punplookloma_demo_streak';
const DEMO_LEADERBOARD_ME_KEY = 'punplookloma_demo_leaderboard_me';
const DEMO_CHAT_PREFIX = 'punplookloma_demo_chat_';

// ข้อมูลรายการที่บันทึกไว้ตัวอย่างเริ่มต้นสำหรับโหมดทดลอง (Mock Preview Mode)
const DEFAULT_MOCK_BOOKMARKS = [
  {
    itemId: 'exam_mixed_01',
    itemType: 'exam',
    title: 'ชุดจำลองรวม คณิตศาสตร์ประยุกต์ & สอวน. คอมพิวเตอร์ ม.ปลาย',
    subject: 'คณิตศาสตร์ & คอมพิวเตอร์',
    gradeLevel: 'ม.ปลาย',
    savedAtISO: '2026-12-15T15:00:00+07:00',
  },
  {
    itemId: 'book_math_01',
    itemType: 'summary',
    title: 'สรุปสูตรคณิตศาสตร์ ม.ปลาย ฉบับสมบูรณ์',
    subject: 'คณิตศาสตร์',
    gradeLevel: 'ม.4–ม.6 (A-Level)',
    savedAtISO: '2026-12-14T20:15:00+07:00',
  },
];

// ข้อมูลสถิติตัวอย่างเริ่มต้นสำหรับทดสอบหน้าโปรไฟล์และ Subject Mastery ทันทีในโหมดทดลอง
const DEFAULT_MOCK_HISTORY = [
  {
    id: 'mock_att_1',
    examId: 'exam_mixed_01',
    examTitle: 'ชุดจำลองรวม คณิตศาสตร์ประยุกต์ & สอวน. คอมพิวเตอร์ ม.ปลาย',
    subject: 'คอมพิวเตอร์',
    score: 5,
    totalQuestions: 5,
    percentage: 100,
    timeSpentSeconds: 512,
    answers: { q_math_1: 'ข', q_math_2: 'ข', q_math_3: 'ค', q_cs_1: 'ก', q_cs_2: 'ค' },
    completedAtISO: '2026-12-15T14:20:00+07:00',
  },
  {
    id: 'mock_att_2',
    examId: 'exam_math_01',
    examTitle: 'ตะลุยโจทย์ A-Level คณิตศาสตร์ประยุกต์ 1 (ชุดคัดเน้น 3 หัวข้อหลัก)',
    subject: 'คณิตศาสตร์',
    score: 3,
    totalQuestions: 3,
    percentage: 100,
    timeSpentSeconds: 385,
    answers: { q_math_1: 'ข', q_math_2: 'ข', q_math_3: 'ค' },
    completedAtISO: '2026-12-14T19:10:00+07:00',
  },
  {
    id: 'mock_att_3',
    examId: 'mock_phys_68',
    examTitle: 'ข้อสอบจำลอง A-Level ฟิสิกส์ (กลศาสตร์และไฟฟ้ากระแส)',
    subject: 'ฟิสิกส์',
    score: 2,
    totalQuestions: 2,
    percentage: 100,
    timeSpentSeconds: 265,
    answers: { q_phys_1: 'ข', q_phys_2: 'ข' },
    completedAtISO: '2026-12-12T16:45:00+07:00',
  },
  {
    id: 'mock_att_4',
    examId: 'mock_chem_68',
    examTitle: 'ชุดฝึกปริมาณสารสัมพันธ์และเคมีอินทรีย์ ม.ปลาย',
    subject: 'เคมี',
    score: 1,
    totalQuestions: 2,
    percentage: 50,
    timeSpentSeconds: 210,
    answers: { q_chem_1: 'ข', q_chem_2: 'ข' },
    completedAtISO: '2026-12-10T20:05:00+07:00',
  },
  {
    id: 'mock_att_5',
    examId: 'mock_bio_68',
    examTitle: 'ทบทวนชีววิทยา ม.ปลาย (พันธุศาสตร์และระบบเซลล์พืช)',
    subject: 'ชีววิทยา',
    score: 2,
    totalQuestions: 2,
    percentage: 100,
    timeSpentSeconds: 185,
    answers: { q_bio_1: 'ก', q_bio_2: 'ค' },
    completedAtISO: '2026-12-08T18:30:00+07:00',
  },
  {
    id: 'mock_att_6',
    examId: 'mock_eng_tgat1',
    examTitle: 'ชุดซ้อมมือ TGAT1 & A-Level ภาษาอังกฤษ (Grammar & Speaking)',
    subject: 'ภาษาอังกฤษ',
    score: 3,
    totalQuestions: 3,
    percentage: 100,
    timeSpentSeconds: 290,
    answers: { q_eng_1: 'ค', q_eng_2: 'ข', q_eng_3: 'ก' },
    completedAtISO: '2026-12-06T11:15:00+07:00',
  },
];

// แปลรหัสข้อผิดพลาดของ Firebase Auth เป็นข้อความภาษาไทยที่เข้าใจง่าย
function translateFirebaseError(err) {
  const code = err?.code || '';
  if (code.includes('invalid-email')) return 'รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
  if (code.includes('user-not-found') || code.includes('invalid-credential') || code.includes('wrong-password')) {
    return 'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง';
  }
  if (code.includes('email-already-in-use')) return 'อีเมลนี้ถูกใช้งานแล้ว กรุณาเข้าสู่ระบบแทนการสมัครใหม่';
  if (code.includes('account-exists-with-different-credential')) {
    return 'อีเมลนี้เคยลงทะเบียนไว้ด้วยวิธีอื่นแล้ว (เช่น Google) กรุณาเข้าสู่ระบบด้วยวิธีเดิม';
  }
  if (code.includes('operation-not-allowed')) {
    return 'ยังไม่ได้เปิดใช้งานผู้ให้บริการล็อกอินนี้ใน Firebase Console (Authentication > Sign-in method)';
  }
  if (code.includes('unauthorized-domain')) {
    return 'โดเมนนี้ยังไม่ได้เพิ่มใน Authorized domains ของ Firebase Console';
  }
  if (code.includes('popup-blocked')) {
    return 'เบราว์เซอร์บล็อกหน้าต่างป๊อปอัป กรุณาอนุญาต Pop-up แล้วลองใหม่อีกครั้ง';
  }
  if (code.includes('weak-password')) return 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร';
  if (code.includes('popup-closed-by-user') || code.includes('cancelled-popup-request')) {
    return 'ยกเลิกการเข้าสู่ระบบ';
  }
  if (code.includes('network-request-failed')) return 'เชื่อมต่ออินเทอร์เน็ตไม่สำเร็จ กรุณาตรวจสอบสัญญาณแล้วลองใหม่';
  if (code.includes('too-many-requests')) return 'มีการพยายามเข้าสู่ระบบหลายครั้งเกินไป กรุณารอสักครู่แล้วลองใหม่';
  return err?.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อระบบยืนยันตัวตน';
}

function hashDemoSecret(raw) {
  let h = 2166136261;
  const str = String(raw || '');
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'h_' + (h >>> 0).toString(16);
}

const PunPlookFirebase = (() => {
  let sdk = null;
  let auth = null;
  let db = null;
  let storage = null;
  let storageSdk = null;
  let currentUser = null;
  let failedLoginCount = 0;
  let loginLockUntil = 0;
  const authListeners = new Set();

  function checkLoginLockout() {
    const now = Date.now();
    if (now < loginLockUntil) {
      const sec = Math.ceil((loginLockUntil - now) / 1000);
      return `กรอกข้อมูลผิดติดต่อกันหลายครั้ง กรุณารออีก ${sec} วินาทีแล้วลองใหม่เพื่อความปลอดภัย`;
    }
    return null;
  }

  function recordLoginFailure() {
    failedLoginCount += 1;
    if (failedLoginCount >= 5) {
      loginLockUntil = Date.now() + 15000;
      failedLoginCount = 0;
    }
  }

  function resetLoginFailures() {
    failedLoginCount = 0;
    loginLockUntil = 0;
  }

  function notifyListeners(user) {
    currentUser = user;
    authListeners.forEach((cb) => cb(user));
  }

  function ensureDemoHistorySeeded() {
    if (!localStorage.getItem(DEMO_HISTORY_STORAGE_KEY)) {
      localStorage.setItem(DEMO_HISTORY_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_HISTORY));
    }
  }

  function ensureDemoBookmarksSeeded() {
    if (!localStorage.getItem(DEMO_BOOKMARKS_STORAGE_KEY)) {
      localStorage.setItem(DEMO_BOOKMARKS_STORAGE_KEY, JSON.stringify(DEFAULT_MOCK_BOOKMARKS));
    }
  }

  function readDemo(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeDemo(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  /** ใช้ Firestore จริงเมื่อใส่ Key แล้ว และผู้ใช้ไม่ใช่บัญชีทดลอง */
  function useFirestore() {
    return Boolean(IS_FIREBASE_CONFIGURED && db && sdk && currentUser && !currentUser.isDemo);
  }

  // ตัวอย่าง "ข้อที่เคยทำผิด" สำหรับโหมดทดลอง สร้างจากคลังโจทย์จริงเพื่อให้เฉลยตรงกัน
  function ensureDemoWrongSeeded() {
    if (localStorage.getItem(DEMO_WRONG_STORAGE_KEY)) return;
    if (typeof QUESTION_BANK === 'undefined' || typeof MOCK_EXAMS === 'undefined') return;

    const seeds = [
      { examId: 'exam_math_01', position: 2, count: 2, mastered: false, daysAgo: 1 },
      { examId: 'exam_cs_01', position: 1, count: 1, mastered: false, daysAgo: 3 },
      { examId: 'exam_foundation_01', position: 2, count: 1, mastered: true, daysAgo: 6 },
    ];

    const list = seeds
      .map((s) => {
        const exam = MOCK_EXAMS.find((e) => e.id === s.examId);
        const q = exam && QUESTION_BANK[exam.questionIds[s.position - 1]];
        if (!q) return null;
        const correctIdx = CHOICE_KEYS.indexOf(q.correctKey);
        const wrongKey = CHOICE_KEYS[(correctIdx + 1) % 4];
        return {
          ...buildWrongQuestionRecord(exam, q, s.position, wrongKey),
          mistakeCount: s.count,
          isMastered: s.mastered,
          lastMissedAtISO: new Date(Date.now() - s.daysAgo * 86400000).toISOString(),
        };
      })
      .filter(Boolean);

    writeDemo(DEMO_WRONG_STORAGE_KEY, list);
  }

  // ตัวอย่าง Streak: ฝึกต่อเนื่อง 4 วันถึงเมื่อวาน วันนี้ยังไม่ได้เริ่ม
  function ensureDemoStreakSeeded() {
    if (localStorage.getItem(DEMO_STREAK_STORAGE_KEY)) return;
    const today = getBangkokDateKey();
    const weeklyActivity = {};
    for (let i = 1; i <= 4; i += 1) weeklyActivity[shiftDateKey(today, -i)] = true;
    writeDemo(DEMO_STREAK_STORAGE_KEY, {
      currentStreak: 4,
      longestStreak: 9,
      lastPracticeDate: shiftDateKey(today, -1),
      lastGoalMetDate: shiftDateKey(today, -1),
      dailyGoalQuestions: 10,
      todayCompletedQuestions: 12,
      weeklyActivity,
    });
  }

  // -------------------------------------------------------------------------
  // Cookie-Based Fast Auto-Login & Remembered Profile Helpers (30 วัน)
  // เก็บเฉพาะข้อมูลโปรไฟล์ที่ไม่ใช่ความลับ (ไม่เก็บรหัสผ่านใน Cookie!)
  // -------------------------------------------------------------------------
  const COOKIE_SESSION_KEY = 'punplook_auth_session';
  const COOKIE_LAST_PROFILE_KEY = 'punplook_last_profile';
  const COOKIE_MAX_DAYS = 30;

  function setAuthCookie(name, obj, days = COOKIE_MAX_DAYS) {
    try {
      const encoded = encodeURIComponent(JSON.stringify(obj));
      if (encoded.length > 3500) return; // ป้องกันเกินขีดจำกัดขนาด Cookie 4KB
      const maxAge = Math.max(0, Math.floor(days * 86400));
      const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${name}=${encoded}; path=/; max-age=${maxAge}; SameSite=Lax${secureFlag}`;
    } catch {
      // ignore cookie errors (e.g. restricted sandbox)
    }
  }

  function getAuthCookie(name) {
    try {
      const prefix = `${name}=`;
      const parts = document.cookie ? document.cookie.split(';') : [];
      for (const part of parts) {
        const trimmed = part.trim();
        if (trimmed.startsWith(prefix)) {
          return JSON.parse(decodeURIComponent(trimmed.slice(prefix.length)));
        }
      }
    } catch {
      return null;
    }
    return null;
  }

  function deleteAuthCookie(name) {
    try {
      const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
      document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax${secureFlag}`;
    } catch {
      // ignore
    }
  }

  function buildSafeCookieProfile(userObj) {
    return {
      uid: userObj.uid,
      displayName: userObj.displayName || 'นักเรียนปันปลูกโลมา',
      email: userObj.email || '',
      photoURL: userObj.photoURL || '',
      providerId: userObj.providerId || 'password',
      isAnonymous: Boolean(userObj.isAnonymous),
      isDemo: Boolean(userObj.isDemo),
      savedAtISO: new Date().toISOString(),
    };
  }

  function saveUserCookies(userObj, rememberMe = true) {
    if (!userObj) return;
    const safeProfile = buildSafeCookieProfile(userObj);
    if (rememberMe) {
      setAuthCookie(COOKIE_SESSION_KEY, safeProfile, COOKIE_MAX_DAYS);
      setAuthCookie(COOKIE_LAST_PROFILE_KEY, safeProfile, COOKIE_MAX_DAYS);
    } else {
      deleteAuthCookie(COOKIE_SESSION_KEY);
    }
  }

  function getRememberedProfile() {
    const fromCookie = getAuthCookie(COOKIE_LAST_PROFILE_KEY);
    if (fromCookie?.uid) return fromCookie;
    try {
      const raw = localStorage.getItem(COOKIE_LAST_PROFILE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return null;
  }

  function clearRememberedProfile() {
    deleteAuthCookie(COOKIE_SESSION_KEY);
    deleteAuthCookie(COOKIE_LAST_PROFILE_KEY);
    try {
      localStorage.removeItem(COOKIE_LAST_PROFILE_KEY);
    } catch {
      // ignore
    }
  }

  async function quickReloginFromCookie() {
    const profile = getRememberedProfile();
    if (!profile) return { ok: false, error: 'ไม่พบข้อมูลบัญชีที่จดจำไว้ใน Cookie' };
    if (IS_FIREBASE_CONFIGURED && auth && sdk) {
      if (profile.providerId === 'google.com') return loginWithGoogle(true);
      return { ok: false, reason: 'require_password', email: profile.email || '' };
    }
    persistDemoSession(profile, true);
    notifyListeners(profile);
    return { ok: true, isDemo: true, provider: profile.providerId, user: profile };
  }

  // โหลด Firebase v10+ Modular SDK จาก Official CDN เมื่อมีการตั้งค่า Key จริง
  async function init() {
    if (IS_FIREBASE_CONFIGURED) {
      try {
        const [appMod, authMod, fsMod, stMod] = await Promise.all([
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js'),
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js'),
          import('https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js').catch(() => null),
        ]);

        const app = appMod.initializeApp(firebaseConfig);
        auth = authMod.getAuth(app);
        db = fsMod.getFirestore(app);
        sdk = { ...authMod, ...fsMod };
        if (stMod && firebaseConfig.storageBucket) {
          storageSdk = stMod;
          try {
            storage = stMod.getStorage(app);
          } catch {
            storage = null;
          }
        }

        sdk.onAuthStateChanged(auth, (fbUser) => {
          if (fbUser) {
            const userPayload = {
              uid: fbUser.uid,
              displayName:
                fbUser.displayName ||
                (fbUser.isAnonymous ? 'นักเรียนทดลองด่วน (Guest)' : fbUser.email?.split('@')[0]) ||
                'นักเรียนปันปลูกโลมา',
              email: fbUser.email || (fbUser.isAnonymous ? 'บัญชีทดลองด่วน (ยังไม่ได้ผูกอีเมล)' : ''),
              photoURL: fbUser.photoURL || '',
              isAnonymous: Boolean(fbUser.isAnonymous),
              providerId: fbUser.providerData?.[0]?.providerId || (fbUser.isAnonymous ? 'anonymous' : 'password'),
              isDemo: false,
            };
            saveUserCookies(userPayload, true);
            try {
              localStorage.setItem(COOKIE_LAST_PROFILE_KEY, JSON.stringify(buildSafeCookieProfile(userPayload)));
            } catch {
              // ignore
            }
            notifyListeners(userPayload);
          } else {
            notifyListeners(null);
          }
        });
        return;
      } catch (err) {
        console.warn('โหลด Firebase SDK ไม่สำเร็จ สลับไปใช้โหมดทดลอง:', err);
      }
    }

    // Fallback: โหมดทดลอง (Mock Preview Mode) เมื่อยังไม่ได้ใส่ Firebase Key
    ensureDemoHistorySeeded();
    ensureDemoBookmarksSeeded();
    ensureDemoWrongSeeded();
    ensureDemoStreakSeeded();
    try {
      const saved =
        localStorage.getItem(DEMO_USER_STORAGE_KEY) || sessionStorage.getItem(DEMO_USER_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        notifyListeners(parsed);
        return;
      }
      // Fast Auto-Login จาก Cookie หากผู้ใช้เคยติ๊ก "จดจำการเข้าสู่ระบบ"
      const cookieUser = getAuthCookie(COOKIE_SESSION_KEY);
      if (cookieUser?.uid) {
        localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(cookieUser));
        notifyListeners(cookieUser);
        return;
      }
      notifyListeners(null);
    } catch {
      notifyListeners(null);
    }
  }

  function persistDemoSession(userObj, rememberMe = true) {
    localStorage.removeItem(DEMO_USER_STORAGE_KEY);
    sessionStorage.removeItem(DEMO_USER_STORAGE_KEY);
    const targetStore = rememberMe ? localStorage : sessionStorage;
    targetStore.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(userObj));
    saveUserCookies(userObj, rememberMe);
    if (rememberMe) {
      try {
        localStorage.setItem(COOKIE_LAST_PROFILE_KEY, JSON.stringify(buildSafeCookieProfile(userObj)));
      } catch {
        // ignore
      }
    }
  }

  async function applyFirebasePersistence(rememberMe = true) {
    if (IS_FIREBASE_CONFIGURED && auth && sdk?.setPersistence) {
      const mode = rememberMe ? sdk.browserLocalPersistence : sdk.browserSessionPersistence;
      if (mode) await sdk.setPersistence(auth, mode);
    }
  }

  function onAuthChange(callback) {
    authListeners.add(callback);
    callback(currentUser);
    return () => authListeners.delete(callback);
  }

  async function loginWithGoogle(rememberMe = true) {
    if (IS_FIREBASE_CONFIGURED && auth && sdk) {
      try {
        await applyFirebasePersistence(rememberMe);
        const provider = new sdk.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await sdk.signInWithPopup(auth, provider);
        return { ok: true, provider: 'google.com' };
      } catch (err) {
        return { ok: false, error: translateFirebaseError(err) };
      }
    }

    // โหมดทดลอง Google Login
    ensureDemoHistorySeeded();
    const accounts = readDemo(DEMO_ACCOUNTS_STORAGE_KEY, {});
    const existing = accounts['student@punplookloma.edu'];
    const demoUser = {
      uid: 'demo_student_google',
      displayName: existing?.displayName || 'นักเรียนตัวอย่าง (Google)',
      email: 'student@punplookloma.edu',
      photoURL: '',
      providerId: 'google.com',
      isDemo: true,
    };
    persistDemoSession(demoUser, rememberMe);
    notifyListeners(demoUser);
    return { ok: true, provider: 'google.com', isDemo: true };
  }

  async function loginAsGuest() {
    if (IS_FIREBASE_CONFIGURED && auth && sdk?.signInAnonymously) {
      try {
        await applyFirebasePersistence(true);
        await sdk.signInAnonymously(auth);
        return { ok: true };
      } catch {
        // หากโปรเจกต์ยังไม่ได้เปิด Anonymous Sign-in ใน Console ให้สลับเข้าโหมดทดลองด่วนอัตโนมัติ
      }
    }

    ensureDemoHistorySeeded();
    const guestUser = {
      uid: 'demo_guest_quick',
      displayName: 'น้องโลมา (ทดลองด่วน)',
      email: 'โหมดผู้เรียนด่วน • ข้อมูลบันทึกในเครื่องนี้',
      photoURL: '',
      isAnonymous: true,
      providerId: 'anonymous',
      isDemo: true,
    };
    persistDemoSession(guestUser, true);
    notifyListeners(guestUser);
    return { ok: true };
  }

  async function loginWithEmail(email, password, rememberMe = true) {
    const lockMsg = checkLoginLockout();
    if (lockMsg) return { ok: false, error: lockMsg };

    const normEmail = String(email || '').trim().toLowerCase();
    if (IS_FIREBASE_CONFIGURED && auth && sdk) {
      try {
        await applyFirebasePersistence(rememberMe);
        await sdk.signInWithEmailAndPassword(auth, normEmail, password);
        resetLoginFailures();
        return { ok: true };
      } catch (err) {
        recordLoginFailure();
        return { ok: false, error: translateFirebaseError(err) };
      }
    }

    ensureDemoHistorySeeded();
    const accounts = readDemo(DEMO_ACCOUNTS_STORAGE_KEY, {});
    const found = accounts[normEmail];
    if (found && found.passwordHash && found.passwordHash !== hashDemoSecret(password)) {
      recordLoginFailure();
      const nextLock = checkLoginLockout();
      return { ok: false, error: nextLock || 'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง' };
    }
    resetLoginFailures();

    const uid = found?.uid || 'demo_' + btoa(encodeURIComponent(normEmail)).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12);
    const displayName = found?.displayName || normEmail.split('@')[0];
    if (!found) {
      accounts[normEmail] = {
        uid,
        email: normEmail,
        displayName,
        passwordHash: hashDemoSecret(password),
        createdAtISO: new Date().toISOString(),
      };
      writeDemo(DEMO_ACCOUNTS_STORAGE_KEY, accounts);
    }

    const demoUser = {
      uid,
      displayName,
      email: normEmail,
      photoURL: '',
      providerId: 'password',
      isDemo: true,
    };
    persistDemoSession(demoUser, rememberMe);
    notifyListeners(demoUser);
    return { ok: true };
  }

  async function registerWithEmail(displayName, email, password, profileMeta = {}, rememberMe = true) {
    const normEmail = String(email || '').trim().toLowerCase();
    const cleanName = String(displayName || '').trim() || normEmail.split('@')[0];

    if (IS_FIREBASE_CONFIGURED && auth && sdk) {
      try {
        await applyFirebasePersistence(rememberMe);
        const cred = await sdk.createUserWithEmailAndPassword(auth, normEmail, password);
        if (cleanName) {
          await sdk.updateProfile(cred.user, { displayName: cleanName });
        }
        notifyListeners({
          uid: cred.user.uid,
          displayName: cleanName,
          email: cred.user.email || normEmail,
          photoURL: cred.user.photoURL || '',
          providerId: 'password',
          isDemo: false,
        });
        if (profileMeta.gradeLevel || profileMeta.targetExam) {
          await saveUserProfileMeta(profileMeta);
        }
        return { ok: true };
      } catch (err) {
        return { ok: false, error: translateFirebaseError(err) };
      }
    }

    ensureDemoHistorySeeded();
    const accounts = readDemo(DEMO_ACCOUNTS_STORAGE_KEY, {});
    if (accounts[normEmail]) {
      return { ok: false, error: 'อีเมลนี้ถูกใช้งานแล้ว กรุณาเข้าสู่ระบบแทนการสมัครใหม่' };
    }

    const uid = 'demo_' + btoa(encodeURIComponent(normEmail)).replace(/[^a-zA-Z0-9]/g, '').slice(0, 12);
    accounts[normEmail] = {
      uid,
      email: normEmail,
      displayName: cleanName,
      passwordHash: hashDemoSecret(password),
      createdAtISO: new Date().toISOString(),
    };
    writeDemo(DEMO_ACCOUNTS_STORAGE_KEY, accounts);

    const demoUser = {
      uid,
      displayName: cleanName,
      email: normEmail,
      photoURL: '',
      providerId: 'password',
      isDemo: true,
    };
    persistDemoSession(demoUser, rememberMe);
    notifyListeners(demoUser);

    if (profileMeta.gradeLevel || profileMeta.targetExam) {
      await saveUserProfileMeta(profileMeta);
    }
    return { ok: true };
  }

  async function sendPasswordReset(email) {
    const normEmail = String(email || '').trim().toLowerCase();
    if (!normEmail || !/^\S+@\S+\.\S+$/.test(normEmail)) {
      return { ok: false, error: 'กรุณากรอกอีเมลที่ต้องการรีเซ็ตรหัสผ่านให้ถูกต้อง' };
    }

    if (IS_FIREBASE_CONFIGURED && auth && sdk?.sendPasswordResetEmail) {
      try {
        await sdk.sendPasswordResetEmail(auth, normEmail);
        return { ok: true, isDemo: false };
      } catch (err) {
        return { ok: false, error: translateFirebaseError(err) };
      }
    }

    // โหมดทดลอง: ล้างรหัสผ่านเดิมของอีเมลนั้นเพื่อให้ตั้งรหัสใหม่ในการเข้าสู่ระบบครั้งถัดไปได้ทันที
    const accounts = readDemo(DEMO_ACCOUNTS_STORAGE_KEY, {});
    if (accounts[normEmail]) {
      delete accounts[normEmail].passwordHash;
      writeDemo(DEMO_ACCOUNTS_STORAGE_KEY, accounts);
    }
    return { ok: true, isDemo: true };
  }

  async function updateUserDisplayName(newName) {
    const clean = typeof sanitizePlainText === 'function' ? sanitizePlainText(newName, 40) : String(newName || '').trim().slice(0, 40);
    if (!currentUser) return { ok: false, error: 'กรุณาเข้าสู่ระบบก่อนแก้ไขโปรไฟล์' };
    if (clean.length < 2) return { ok: false, error: 'ชื่อที่ใช้แสดงต้องมีความยาวอย่างน้อย 2 ตัวอักษร' };

    if (IS_FIREBASE_CONFIGURED && auth?.currentUser && sdk) {
      try {
        await sdk.updateProfile(auth.currentUser, { displayName: clean });
        notifyListeners({ ...currentUser, displayName: clean });
        return { ok: true };
      } catch (err) {
        return { ok: false, error: translateFirebaseError(err) };
      }
    }

    const updated = { ...currentUser, displayName: clean };
    const useLocal = Boolean(localStorage.getItem(DEMO_USER_STORAGE_KEY));
    persistDemoSession(updated, useLocal);

    if (currentUser.email) {
      const accounts = readDemo(DEMO_ACCOUNTS_STORAGE_KEY, {});
      const key = currentUser.email.toLowerCase();
      if (accounts[key]) {
        accounts[key].displayName = clean;
        writeDemo(DEMO_ACCOUNTS_STORAGE_KEY, accounts);
      }
    }
    notifyListeners(updated);
    return { ok: true };
  }

  async function fetchUserProfileMeta() {
    const fallback = { gradeLevel: 'ม.6', targetExam: 'A-Level & TGAT/TPAT' };
    if (!currentUser) return fallback;

    if (useFirestore()) {
      try {
        const snap = await sdk.getDoc(sdk.doc(db, 'users', currentUser.uid, 'stats', 'profile_meta'));
        return snap.exists() ? { ...fallback, ...snap.data() } : fallback;
      } catch {
        return fallback;
      }
    }

    const allMeta = readDemo(DEMO_PROFILE_META_KEY, {});
    return { ...fallback, ...(allMeta[currentUser.uid] || {}) };
  }

  async function saveUserProfileMeta(meta) {
    if (!currentUser) return { ok: false };
    const clean = {
      gradeLevel: String(meta.gradeLevel || 'ม.6'),
      targetExam: String(meta.targetExam || 'A-Level & TGAT/TPAT'),
    };

    if (useFirestore()) {
      try {
        await sdk.setDoc(
          sdk.doc(db, 'users', currentUser.uid, 'stats', 'profile_meta'),
          { ...clean, updatedAt: sdk.serverTimestamp() },
          { merge: true }
        );
        return { ok: true };
      } catch (err) {
        return { ok: false, error: err.message };
      }
    }

    const allMeta = readDemo(DEMO_PROFILE_META_KEY, {});
    allMeta[currentUser.uid] = clean;
    writeDemo(DEMO_PROFILE_META_KEY, allMeta);
    return { ok: true };
  }

  async function logout() {
    deleteAuthCookie(COOKIE_SESSION_KEY);
    if (IS_FIREBASE_CONFIGURED && auth && sdk) {
      await sdk.signOut(auth);
      return;
    }
    localStorage.removeItem(DEMO_USER_STORAGE_KEY);
    sessionStorage.removeItem(DEMO_USER_STORAGE_KEY);
    notifyListeners(null);
  }

  /**
   * บันทึกผลคะแนนลง Firestore ที่พาธ users/{uid}/exam_history
   */
  async function saveExamAttempt(attemptPayload) {
    if (!currentUser) return { ok: false, reason: 'not_logged_in' };

    const record = {
      examId: attemptPayload.examId,
      examTitle: attemptPayload.examTitle,
      subject: attemptPayload.subject,
      score: attemptPayload.score,
      totalQuestions: attemptPayload.totalQuestions,
      percentage: attemptPayload.percentage,
      timeSpentSeconds: attemptPayload.timeSpentSeconds,
      answers: attemptPayload.answers || null,
    };

    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser.isDemo) {
      try {
        const colRef = sdk.collection(db, 'users', currentUser.uid, 'exam_history');
        const docRef = await sdk.addDoc(colRef, {
          ...record,
          completedAt: sdk.serverTimestamp(),
        });
        return { ok: true, id: docRef.id };
      } catch (err) {
        console.error('Firestore save error:', err);
        return { ok: false, error: err.message };
      }
    }

    // โหมดทดลอง: บันทึกลง localStorage
    ensureDemoHistorySeeded();
    const list = JSON.parse(localStorage.getItem(DEMO_HISTORY_STORAGE_KEY) || '[]');
    const newEntry = {
      id: 'demo_att_' + Date.now(),
      ...record,
      completedAtISO: new Date().toISOString(),
    };
    list.unshift(newEntry);
    localStorage.setItem(DEMO_HISTORY_STORAGE_KEY, JSON.stringify(list));
    return { ok: true, id: newEntry.id };
  }

  /**
   * ดึงประวัติการทำข้อสอบทั้งหมดของผู้ใช้ เรียงจากล่าสุดไปเก่าสุด
   */
  async function fetchExamHistory() {
    if (!currentUser) return [];

    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser.isDemo) {
      try {
        const colRef = sdk.collection(db, 'users', currentUser.uid, 'exam_history');
        const q = sdk.query(colRef, sdk.orderBy('completedAt', 'desc'));
        const snap = await sdk.getDocs(q);
        return snap.docs.map((d) => {
          const data = d.data();
          const ts = data.completedAt?.toDate ? data.completedAt.toDate().toISOString() : new Date().toISOString();
          return { id: d.id, ...data, completedAtISO: ts };
        });
      } catch (err) {
        console.error('Firestore fetch error:', err);
        return [];
      }
    }

    ensureDemoHistorySeeded();
    try {
      return JSON.parse(localStorage.getItem(DEMO_HISTORY_STORAGE_KEY) || '[]');
    } catch {
      return DEFAULT_MOCK_HISTORY;
    }
  }

  /**
   * บันทึกรายการโปรด (ชุดข้อสอบ หรือ ชีทสรุป/หนังสือ) ลง Firestore ที่พาธ users/{uid}/bookmarks/{itemId}
   */
  async function saveBookmark(itemPayload) {
    if (!currentUser) return { ok: false, reason: 'not_logged_in' };

    const record = {
      itemId: String(itemPayload.itemId),
      itemType: ['summary', 'pdf'].includes(itemPayload.itemType) ? itemPayload.itemType : 'exam',
      title: String(itemPayload.title || ''),
      subject: String(itemPayload.subject || 'ทั่วไป'),
      gradeLevel: String(itemPayload.gradeLevel || 'ม.ปลาย'),
      relPath: itemPayload.relPath ? String(itemPayload.relPath) : '',
      onlineUrl: itemPayload.onlineUrl ? String(itemPayload.onlineUrl) : '',
    };

    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser.isDemo) {
      try {
        const docRef = sdk.doc(db, 'users', currentUser.uid, 'bookmarks', record.itemId);
        await sdk.setDoc(docRef, {
          ...record,
          savedAt: sdk.serverTimestamp(),
        });
        return {
          ok: true,
          item: { ...record, savedAtISO: new Date().toISOString() },
        };
      } catch (err) {
        console.error('Firestore saveBookmark error:', err);
        return { ok: false, error: err.message };
      }
    }

    // โหมดทดลอง: บันทึกลง localStorage
    ensureDemoBookmarksSeeded();
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(DEMO_BOOKMARKS_STORAGE_KEY) || '[]');
    } catch {
      list = [];
    }
    const newEntry = {
      ...record,
      savedAtISO: new Date().toISOString(),
    };
    const filtered = list.filter((b) => b.itemId !== record.itemId);
    filtered.unshift(newEntry);
    localStorage.setItem(DEMO_BOOKMARKS_STORAGE_KEY, JSON.stringify(filtered));
    notifyDemoBookmarks();
    return { ok: true, item: newEntry };
  }

  /**
   * ลบรายการที่บันทึกไว้ออกจาก Firestore ที่พาธ users/{uid}/bookmarks/{itemId}
   */
  async function removeBookmark(itemId) {
    if (!currentUser) return { ok: false, reason: 'not_logged_in' };
    const cleanId = String(itemId);

    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser.isDemo) {
      try {
        const docRef = sdk.doc(db, 'users', currentUser.uid, 'bookmarks', cleanId);
        await sdk.deleteDoc(docRef);
        return { ok: true };
      } catch (err) {
        console.error('Firestore removeBookmark error:', err);
        return { ok: false, error: err.message };
      }
    }

    // โหมดทดลอง: ลบออกจาก localStorage
    ensureDemoBookmarksSeeded();
    try {
      const list = JSON.parse(localStorage.getItem(DEMO_BOOKMARKS_STORAGE_KEY) || '[]');
      const next = list.filter((b) => b.itemId !== cleanId);
      localStorage.setItem(DEMO_BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      localStorage.setItem(DEMO_BOOKMARKS_STORAGE_KEY, '[]');
    }
    notifyDemoBookmarks();
    return { ok: true };
  }

  /**
   * ดึงรายการที่บันทึกไว้ทั้งหมดของผู้ใช้จาก users/{uid}/bookmarks เรียงจากบันทึกล่าสุด
   */
  async function fetchBookmarks() {
    if (!currentUser) return [];

    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser.isDemo) {
      try {
        const colRef = sdk.collection(db, 'users', currentUser.uid, 'bookmarks');
        const q = sdk.query(colRef, sdk.orderBy('savedAt', 'desc'));
        const snap = await sdk.getDocs(q);
        return snap.docs.map((d) => {
          const data = d.data();
          const ts = data.savedAt?.toDate ? data.savedAt.toDate().toISOString() : new Date().toISOString();
          return {
            itemId: data.itemId || d.id,
            itemType: data.itemType || 'exam',
            title: data.title || '',
            subject: data.subject || 'ทั่วไป',
            gradeLevel: data.gradeLevel || 'ม.ปลาย',
            relPath: data.relPath || '',
            onlineUrl: data.onlineUrl || '',
            savedAtISO: ts,
          };
        });
      } catch (err) {
        console.error('Firestore fetchBookmarks error:', err);
        return [];
      }
    }

    ensureDemoBookmarksSeeded();
    try {
      return JSON.parse(localStorage.getItem(DEMO_BOOKMARKS_STORAGE_KEY) || '[]');
    } catch {
      return DEFAULT_MOCK_BOOKMARKS;
    }
  }

  /**
   * ติดตามรายการที่บันทึกไว้ของผู้ใช้แบบเรียลไทม์ (onSnapshot) พร้อมรองรับโหมดทดลอง (localStorage)
   */
  const demoBookmarkSubscribers = new Set();

  function notifyDemoBookmarks() {
    if (!demoBookmarkSubscribers.size) return;
    ensureDemoBookmarksSeeded();
    const list = readDemo(DEMO_BOOKMARKS_STORAGE_KEY, DEFAULT_MOCK_BOOKMARKS);
    demoBookmarkSubscribers.forEach((cb) => cb(list));
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key === DEMO_BOOKMARKS_STORAGE_KEY) notifyDemoBookmarks();
    });
  }

  function subscribeBookmarks(onUpdate) {
    if (!currentUser) {
      onUpdate([]);
      return () => {};
    }

    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser.isDemo) {
      try {
        const colRef = sdk.collection(db, 'users', currentUser.uid, 'bookmarks');
        const q = sdk.query(colRef, sdk.orderBy('savedAt', 'desc'));
        return sdk.onSnapshot(
          q,
          (snap) => {
            const list = snap.docs.map((d) => {
              const data = d.data();
              const ts = data.savedAt?.toDate ? data.savedAt.toDate().toISOString() : new Date().toISOString();
              return {
                itemId: data.itemId || d.id,
                itemType: data.itemType || 'exam',
                title: data.title || '',
                subject: data.subject || 'ทั่วไป',
                gradeLevel: data.gradeLevel || 'ม.ปลาย',
                relPath: data.relPath || '',
                onlineUrl: data.onlineUrl || '',
                savedAtISO: ts,
              };
            });
            onUpdate(list);
          },
          (err) => {
            console.error('Firestore subscribeBookmarks error:', err);
          }
        );
      } catch (err) {
        console.error('Firestore subscribeBookmarks setup error:', err);
      }
    }

    ensureDemoBookmarksSeeded();
    demoBookmarkSubscribers.add(onUpdate);
    onUpdate(readDemo(DEMO_BOOKMARKS_STORAGE_KEY, DEFAULT_MOCK_BOOKMARKS));
    return () => demoBookmarkSubscribers.delete(onUpdate);
  }

  // -------------------------------------------------------------------------
  // คลังข้อที่เคยทำผิด: users/{uid}/wrong_questions/{questionUniqueId}
  // -------------------------------------------------------------------------

  /**
   * บันทึก/อัปเดตข้อที่ตอบผิดหลายข้อพร้อมกัน (writeBatch)
   * - mistakeCount เพิ่มทีละ 1 ด้วย increment() ถ้าเคยผิดข้อนี้มาก่อน
   * - ผิดซ้ำหลังจากแก้ตัวได้แล้ว จะกลับมาอยู่ในรายการ "ยังไม่ผ่าน" (isMastered: false)
   */
  async function logWrongQuestions(records) {
    if (!currentUser || !records?.length) return { ok: false };

    if (useFirestore()) {
      try {
        const batch = sdk.writeBatch(db);
        records.forEach((r) => {
          const ref = sdk.doc(db, 'users', currentUser.uid, 'wrong_questions', r.questionUniqueId);
          batch.set(
            ref,
            {
              ...pickWrongRecordFields(r),
              mistakeCount: sdk.increment(1),
              isMastered: false,
              lastMissedAt: sdk.serverTimestamp(),
            },
            { merge: true }
          );
        });
        await batch.commit();
        return { ok: true };
      } catch (err) {
        console.error('Firestore logWrongQuestions error:', err);
        return { ok: false, error: err.message };
      }
    }

    ensureDemoWrongSeeded();
    const list = readDemo(DEMO_WRONG_STORAGE_KEY, []);
    const nowISO = new Date().toISOString();
    records.forEach((r) => {
      const clean = pickWrongRecordFields(r);
      const idx = list.findIndex((x) => x.questionUniqueId === clean.questionUniqueId);
      if (idx >= 0) {
        list[idx] = {
          ...list[idx],
          ...clean,
          mistakeCount: Number(list[idx].mistakeCount || 0) + 1,
          isMastered: false,
          lastMissedAtISO: nowISO,
        };
      } else {
        list.unshift({ ...clean, mistakeCount: 1, isMastered: false, lastMissedAtISO: nowISO });
      }
    });
    writeDemo(DEMO_WRONG_STORAGE_KEY, list);
    return { ok: true };
  }

  /** ทำเครื่องหมายว่า "แก้ตัวสำเร็จแล้ว" (isMastered: true) */
  async function markWrongQuestionMastered(questionUniqueId) {
    if (!currentUser) return { ok: false };

    if (useFirestore()) {
      try {
        const ref = sdk.doc(db, 'users', currentUser.uid, 'wrong_questions', questionUniqueId);
        await sdk.updateDoc(ref, { isMastered: true, masteredAt: sdk.serverTimestamp() });
        return { ok: true };
      } catch (err) {
        console.error('Firestore markWrongQuestionMastered error:', err);
        return { ok: false, error: err.message };
      }
    }

    const list = readDemo(DEMO_WRONG_STORAGE_KEY, []);
    const item = list.find((x) => x.questionUniqueId === questionUniqueId);
    if (item) {
      item.isMastered = true;
      item.masteredAtISO = new Date().toISOString();
      writeDemo(DEMO_WRONG_STORAGE_KEY, list);
    }
    return { ok: true };
  }

  async function fetchWrongQuestions() {
    if (!currentUser) return [];

    if (useFirestore()) {
      try {
        const colRef = sdk.collection(db, 'users', currentUser.uid, 'wrong_questions');
        const snap = await sdk.getDocs(sdk.query(colRef, sdk.orderBy('lastMissedAt', 'desc')));
        return snap.docs.map((d) => {
          const data = d.data();
          return {
            ...data,
            questionUniqueId: data.questionUniqueId || d.id,
            mistakeCount: Number(data.mistakeCount || 1),
            isMastered: Boolean(data.isMastered),
            lastMissedAtISO: data.lastMissedAt?.toDate ? data.lastMissedAt.toDate().toISOString() : new Date().toISOString(),
          };
        });
      } catch (err) {
        console.error('Firestore fetchWrongQuestions error:', err);
        return [];
      }
    }

    ensureDemoWrongSeeded();
    return readDemo(DEMO_WRONG_STORAGE_KEY, []);
  }

  // -------------------------------------------------------------------------
  // Streak & เป้าหมายรายวัน: users/{uid}/stats/streak_data
  // (คำนวณตรรกะทั้งหมดอยู่ใน streak.js — ไฟล์นี้แค่อ่าน/เขียนข้อมูล)
  // -------------------------------------------------------------------------
  async function fetchStreakData() {
    if (!currentUser) return null;

    if (useFirestore()) {
      try {
        const snap = await sdk.getDoc(sdk.doc(db, 'users', currentUser.uid, 'stats', 'streak_data'));
        return snap.exists() ? snap.data() : null;
      } catch (err) {
        console.error('Firestore fetchStreakData error:', err);
        return null;
      }
    }

    ensureDemoStreakSeeded();
    return readDemo(DEMO_STREAK_STORAGE_KEY, null);
  }

  async function saveStreakData(data) {
    if (!currentUser) return { ok: false };
    const payload = {
      currentStreak: Number(data.currentStreak || 0),
      longestStreak: Number(data.longestStreak || 0),
      lastPracticeDate: data.lastPracticeDate || null,
      lastGoalMetDate: data.lastGoalMetDate || null,
      dailyGoalQuestions: Number(data.dailyGoalQuestions || 10),
      todayCompletedQuestions: Number(data.todayCompletedQuestions || 0),
      weeklyActivity: data.weeklyActivity || {},
    };

    if (useFirestore()) {
      try {
        // เขียนทับทั้งเอกสาร (ไม่ merge) เพื่อให้ weeklyActivity เก็บเฉพาะ 7 วันล่าสุดจริง ๆ
        await sdk.setDoc(sdk.doc(db, 'users', currentUser.uid, 'stats', 'streak_data'), {
          ...payload,
          updatedAt: sdk.serverTimestamp(),
        });
        return { ok: true };
      } catch (err) {
        console.error('Firestore saveStreakData error:', err);
        return { ok: false, error: err.message };
      }
    }

    writeDemo(DEMO_STREAK_STORAGE_KEY, payload);
    return { ok: true };
  }

  // -------------------------------------------------------------------------
  // กระดานจัดอันดับสาธารณะ: leaderboard/{uid}
  // เก็บเฉพาะฟิลด์ที่เปิดเผยได้ — ไม่มีอีเมล/เบอร์โทรเด็ดขาด
  // -------------------------------------------------------------------------
  async function updateLeaderboardEntry(stats) {
    if (!currentUser) return { ok: false };

    const payload = {
      uid: currentUser.uid,
      displayName: String(stats.displayName || '').trim().slice(0, 40) || 'นักเรียนนิรนาม',
      avatarInitials: String(stats.avatarInitials || '').slice(0, 2),
      photoURL: stats.photoURL || '',
      totalQuestionsSolved: Number(stats.totalQuestionsSolved || 0),
      totalExamsCompleted: Number(stats.totalExamsCompleted || 0),
      currentStreak: Number(stats.currentStreak || 0),
      averageAccuracy: Number(stats.averageAccuracy || 0),
    };

    if (useFirestore()) {
      try {
        await sdk.setDoc(
          sdk.doc(db, 'leaderboard', currentUser.uid),
          { ...payload, updatedAt: sdk.serverTimestamp() },
          { merge: true }
        );
        return { ok: true };
      } catch (err) {
        console.error('Firestore updateLeaderboardEntry error:', err);
        return { ok: false, error: err.message };
      }
    }

    writeDemo(DEMO_LEADERBOARD_ME_KEY, { ...payload, updatedAtISO: new Date().toISOString() });
    return { ok: true };
  }

  /**
   * ดึง Top 20 ตามฟิลด์ที่เลือก พร้อมอันดับของผู้ใช้ปัจจุบัน (แม้จะอยู่นอก Top 20)
   * @param {'totalQuestionsSolved'|'currentStreak'} sortField
   * @returns {{ entries: object[], me: object|null }}
   */
  async function fetchLeaderboard(sortField = 'totalQuestionsSolved') {
    const field = sortField === 'currentStreak' ? 'currentStreak' : 'totalQuestionsSolved';
    const tieField = field === 'currentStreak' ? 'totalQuestionsSolved' : 'currentStreak';

    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser?.isDemo) {
      try {
        const colRef = sdk.collection(db, 'leaderboard');
        const snap = await sdk.getDocs(sdk.query(colRef, sdk.orderBy(field, 'desc'), sdk.limit(20)));
        const entries = snap.docs.map((d) => ({ uid: d.id, ...d.data() }));

        let me = null;
        if (currentUser) {
          const idx = entries.findIndex((e) => e.uid === currentUser.uid);
          if (idx >= 0) {
            me = { ...entries[idx], rank: idx + 1 };
          } else {
            const mySnap = await sdk.getDoc(sdk.doc(db, 'leaderboard', currentUser.uid));
            if (mySnap.exists()) {
              const mine = mySnap.data();
              const ahead = await sdk.getCountFromServer(
                sdk.query(colRef, sdk.where(field, '>', Number(mine[field] || 0)))
              );
              me = { uid: currentUser.uid, ...mine, rank: ahead.data().count + 1 };
            }
          }
        }
        return { entries, me };
      } catch (err) {
        console.error('Firestore fetchLeaderboard error:', err);
        return { entries: [], me: null };
      }
    }

    // โหมดทดลอง: รวมข้อมูลตัวอย่างกับสถิติของผู้ใช้ปัจจุบัน
    const all = typeof MOCK_LEADERBOARD !== 'undefined' ? MOCK_LEADERBOARD.map((e) => ({ ...e })) : [];
    const mine = currentUser ? readDemo(DEMO_LEADERBOARD_ME_KEY, null) : null;
    if (mine && mine.uid === currentUser.uid) all.push(mine);

    all.sort((a, b) => (b[field] - a[field]) || (b[tieField] - a[tieField]));
    const myIdx = mine ? all.findIndex((e) => e.uid === mine.uid) : -1;
    return {
      entries: all.slice(0, 20),
      me: myIdx >= 0 ? { ...all[myIdx], rank: myIdx + 1 } : null,
    };
  }

  // -------------------------------------------------------------------------
  // ห้องแชทเรียลไทม์: chat_rooms/thailand/messages และ chat_rooms/province_{code}/messages
  // -------------------------------------------------------------------------
  const demoChatSubscribers = new Map(); // roomId -> Set<callback>

  function getDemoRoomMessages(roomId) {
    const key = DEMO_CHAT_PREFIX + roomId;
    const existing = readDemo(key, null);
    if (Array.isArray(existing)) return existing.slice(-50);

    const seeded = typeof buildSeedChatMessages === 'function' ? buildSeedChatMessages(roomId) : [];
    writeDemo(key, seeded);
    return seeded;
  }

  function notifyDemoChatRoom(roomId) {
    const subs = demoChatSubscribers.get(roomId);
    if (!subs?.size) return;
    const msgs = getDemoRoomMessages(roomId);
    subs.forEach((cb) => cb(msgs));
  }

  // ซิงก์ข้อความข้ามแท็บเบราว์เซอร์อัตโนมัติในโหมดทดลอง
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (e) => {
      if (e.key && e.key.startsWith(DEMO_CHAT_PREFIX)) {
        const roomId = e.key.slice(DEMO_CHAT_PREFIX.length);
        notifyDemoChatRoom(roomId);
      }
    });
  }

  /**
   * ติดตามข้อความล่าสุด 50 ข้อความแบบเรียลไทม์ด้วย onSnapshot (ผู้เยี่ยมชมที่ยังไม่ล็อกอินก็อ่านได้)
   * @param {string} roomId เช่น 'thailand' หรือ 'province_bangkok'
   * @param {(messages: object[]) => void} onUpdate
   * @returns {() => void} ฟังก์ชันยกเลิกการติดตาม (unsubscribe)
   */
  function subscribeChatRoom(roomId, onUpdate) {
    if (IS_FIREBASE_CONFIGURED && db && sdk && !currentUser?.isDemo) {
      try {
        const colRef = sdk.collection(db, 'chat_rooms', roomId, 'messages');
        const q = sdk.query(colRef, sdk.orderBy('createdAt', 'desc'), sdk.limit(50));
        return sdk.onSnapshot(
          q,
          (snap) => {
            const list = snap.docs
              .map((d) => {
                const data = d.data();
                const ts = data.createdAt?.toDate
                  ? data.createdAt.toDate().toISOString()
                  : new Date().toISOString();
                return {
                  id: d.id,
                  uid: data.uid || '',
                  senderName: data.senderName || 'นักเรียนนิรนาม',
                  senderStreak: Number(data.senderStreak || 0),
                  text: String(data.text || ''),
                  createdAtISO: ts,
                };
              })
              .reverse();
            onUpdate(list);
          },
          (err) => {
            console.error('Firestore chat onSnapshot error:', err);
            onUpdate([]);
          }
        );
      } catch (err) {
        console.error('Firestore subscribeChatRoom error:', err);
      }
    }

    // โหมดทดลอง: ส่งค่าเริ่มต้นทันทีและคอยอัปเดตแบบเรียลไทม์เมื่อมีการส่งข้อความใหม่
    if (!demoChatSubscribers.has(roomId)) {
      demoChatSubscribers.set(roomId, new Set());
    }
    const roomSubs = demoChatSubscribers.get(roomId);
    roomSubs.add(onUpdate);
    onUpdate(getDemoRoomMessages(roomId));

    return () => {
      roomSubs.delete(onUpdate);
    };
  }

  /**
   * ส่งข้อความใหม่เข้าห้องแชท (เฉพาะผู้ใช้ที่เข้าสู่ระบบแล้ว ความยาว 1–300 ตัวอักษร)
   */
  async function sendChatMessage(roomId, { text, senderStreak = 0 }) {
    if (!currentUser) return { ok: false, reason: 'not_logged_in' };
    const cleanText = String(text || '').trim();
    if (!cleanText || cleanText.length > 300) {
      return { ok: false, error: 'ข้อความต้องมีความยาว 1–300 ตัวอักษร' };
    }

    const record = {
      uid: currentUser.uid,
      senderName: String(currentUser.displayName || '').trim() || 'นักเรียนนิรนาม',
      senderStreak: Math.max(0, Number(senderStreak || 0)),
      text: cleanText,
    };

    if (useFirestore()) {
      try {
        const colRef = sdk.collection(db, 'chat_rooms', roomId, 'messages');
        await sdk.addDoc(colRef, {
          ...record,
          createdAt: sdk.serverTimestamp(),
        });
        return { ok: true };
      } catch (err) {
        console.error('Firestore sendChatMessage error:', err);
        return { ok: false, error: err.message };
      }
    }

    const key = DEMO_CHAT_PREFIX + roomId;
    const list = getDemoRoomMessages(roomId);
    list.push({
      id: 'demo_msg_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      ...record,
      createdAtISO: new Date().toISOString(),
    });
    writeDemo(key, list.slice(-50));
    notifyDemoChatRoom(roomId);
    return { ok: true };
  }

  function sanitizeDocId(rawId, maxLen = 120) {
    return String(rawId || '')
      .trim()
      .replace(/[\/\\?#%]/g, '_')
      .slice(0, maxLen);
  }

  // ---------------------------------------------------------------------------
  // 8. Aggregate Exam Stats (/exam_stats/{examId})
  // ---------------------------------------------------------------------------
  async function fetchAllExamStats() {
    if (!db || !sdk) return {};
    try {
      const colRef = sdk.collection(db, 'exam_stats');
      const snap = await sdk.getDocs(colRef);
      const out = {};
      snap.forEach((docSnap) => {
        out[docSnap.id] = docSnap.data() || {};
      });
      return out;
    } catch (err) {
      console.warn('Firestore fetchAllExamStats:', err?.message || err);
      return {};
    }
  }

  async function incrementExamStat(examId, type = 'view', timeSpentSec = 0) {
    if (!db || !sdk) return { ok: false, reason: 'local_only' };
    const docId = sanitizeDocId(examId, 120);
    if (!docId) return { ok: false };
    try {
      const ref = sdk.doc(db, 'exam_stats', docId);
      const payload = {
        updatedAt: sdk.serverTimestamp(),
      };
      if (type === 'view') {
        payload.views = sdk.increment(1);
        payload.lastViewedAt = sdk.serverTimestamp();
      } else if (type === 'complete') {
        payload.completions = sdk.increment(1);
        payload.lastCompletedAt = sdk.serverTimestamp();
        const clampedSec = Math.min(86400, Math.max(0, Math.round(Number(timeSpentSec) || 0)));
        if (clampedSec > 0) {
          payload.totalTimeSpentSec = sdk.increment(clampedSec);
        }
      }
      await sdk.setDoc(ref, payload, { merge: true });
      return { ok: true };
    } catch (err) {
      console.warn('Firestore incrementExamStat:', err?.message || err);
      return { ok: false, error: err?.message };
    }
  }

  // ---------------------------------------------------------------------------
  // 9. Media Clips (/media_clips/{clipId})
  // ---------------------------------------------------------------------------
  function subscribeMediaClips(cb) {
    if (!db || !sdk) {
      cb([]);
      return () => {};
    }
    try {
      const colRef = sdk.collection(db, 'media_clips');
      const q = sdk.query(colRef, sdk.orderBy('createdAt', 'desc'), sdk.limit(80));
      return sdk.onSnapshot(
        q,
        (snap) => {
          const items = [];
          snap.forEach((d) => items.push({ id: d.id, ...d.data() }));
          cb(items);
        },
        (err) => {
          console.warn('Firestore subscribeMediaClips:', err?.message || err);
          cb([]);
        }
      );
    } catch (err) {
      console.warn('Firestore subscribeMediaClips setup:', err?.message || err);
      cb([]);
      return () => {};
    }
  }

  async function createMediaClip(clipData = {}) {
    if (!useFirestore()) return { ok: false, reason: 'not_logged_in' };
    try {
      const colRef = sdk.collection(db, 'media_clips');
      const docData = {
        ownerUid: currentUser.uid,
        title: String(clipData.title || '').slice(0, 160),
        description: String(clipData.description || '').slice(0, 2000),
        url: String(clipData.url || '').slice(0, 500),
        videoUrl: String(clipData.videoUrl || clipData.url || '').slice(0, 500),
        thumbnailUrl: String(clipData.thumbnailUrl || '').slice(0, 500),
        subject: String(clipData.subject || 'ทั่วไป').slice(0, 60),
        authorName: String(clipData.authorName || currentUser.displayName || 'ผู้สอน').slice(0, 60),
        createdAt: sdk.serverTimestamp(),
        updatedAt: sdk.serverTimestamp(),
      };
      const ref = await sdk.addDoc(colRef, docData);
      return { ok: true, id: ref.id };
    } catch (err) {
      console.error('Firestore createMediaClip error:', err);
      return { ok: false, error: err?.message };
    }
  }

  async function deleteMediaClip(clipId) {
    if (!useFirestore() || !clipId) return { ok: false };
    try {
      await sdk.deleteDoc(sdk.doc(db, 'media_clips', String(clipId)));
      return { ok: true };
    } catch (err) {
      console.error('Firestore deleteMediaClip error:', err);
      return { ok: false, error: err?.message };
    }
  }

  // ---------------------------------------------------------------------------
  // 10. Live Rooms (/live_rooms/{roomId}) & Comments
  // ---------------------------------------------------------------------------
  function subscribeLiveRooms(cb) {
    if (!db || !sdk) {
      cb([]);
      return () => {};
    }
    try {
      const colRef = sdk.collection(db, 'live_rooms');
      const q = sdk.query(colRef, sdk.orderBy('createdAt', 'desc'), sdk.limit(50));
      return sdk.onSnapshot(
        q,
        (snap) => {
          const items = [];
          snap.forEach((d) => items.push({ id: d.id, ...d.data() }));
          cb(items);
        },
        (err) => {
          console.warn('Firestore subscribeLiveRooms:', err?.message || err);
          cb([]);
        }
      );
    } catch (err) {
      console.warn('Firestore subscribeLiveRooms setup:', err?.message || err);
      cb([]);
      return () => {};
    }
  }

  async function createLiveRoom(roomData = {}) {
    if (!useFirestore()) return { ok: false, reason: 'not_logged_in' };
    try {
      const colRef = sdk.collection(db, 'live_rooms');
      const docData = {
        ownerUid: currentUser.uid,
        title: String(roomData.title || '').slice(0, 160),
        description: String(roomData.description || '').slice(0, 2000),
        url: String(roomData.url || '').slice(0, 500),
        subject: String(roomData.subject || 'ทั่วไป').slice(0, 60),
        roomCode: String(roomData.roomCode || '').slice(0, 40),
        hostName: String(roomData.hostName || currentUser.displayName || 'ผู้สอน').slice(0, 60),
        isLive: roomData.isLive !== false,
        createdAt: sdk.serverTimestamp(),
        updatedAt: sdk.serverTimestamp(),
      };
      const ref = await sdk.addDoc(colRef, docData);
      return { ok: true, id: ref.id };
    } catch (err) {
      console.error('Firestore createLiveRoom error:', err);
      return { ok: false, error: err?.message };
    }
  }

  async function updateLiveRoom(roomId, patch = {}) {
    if (!useFirestore() || !roomId) return { ok: false };
    try {
      await sdk.updateDoc(sdk.doc(db, 'live_rooms', String(roomId)), {
        ...patch,
        updatedAt: sdk.serverTimestamp(),
      });
      return { ok: true };
    } catch (err) {
      console.error('Firestore updateLiveRoom error:', err);
      return { ok: false, error: err?.message };
    }
  }

  async function deleteLiveRoom(roomId) {
    if (!useFirestore() || !roomId) return { ok: false };
    try {
      await sdk.deleteDoc(sdk.doc(db, 'live_rooms', String(roomId)));
      return { ok: true };
    } catch (err) {
      console.error('Firestore deleteLiveRoom error:', err);
      return { ok: false, error: err?.message };
    }
  }

  function subscribeLiveComments(roomId, cb) {
    if (!db || !sdk || !roomId) {
      cb([]);
      return () => {};
    }
    try {
      const colRef = sdk.collection(db, 'live_rooms', String(roomId), 'comments');
      const q = sdk.query(colRef, sdk.orderBy('createdAt', 'asc'), sdk.limit(100));
      return sdk.onSnapshot(
        q,
        (snap) => {
          const items = [];
          snap.forEach((d) => items.push({ id: d.id, ...d.data() }));
          cb(items);
        },
        (err) => {
          console.warn('Firestore subscribeLiveComments:', err?.message || err);
          cb([]);
        }
      );
    } catch (err) {
      console.warn('Firestore subscribeLiveComments setup:', err?.message || err);
      cb([]);
      return () => {};
    }
  }

  async function addLiveComment(roomId, text) {
    if (!useFirestore()) return { ok: false, reason: 'not_logged_in' };
    const clean = String(text || '').trim();
    if (!clean || clean.length > 300) {
      return { ok: false, error: 'ข้อความต้องมีความยาว 1–300 ตัวอักษร' };
    }
    try {
      const colRef = sdk.collection(db, 'live_rooms', String(roomId), 'comments');
      await sdk.addDoc(colRef, {
        uid: currentUser.uid,
        senderName: String(currentUser.displayName || currentUser.email || 'นักเรียน').slice(0, 60),
        displayName: String(currentUser.displayName || 'นักเรียน').slice(0, 60),
        photoURL: typeof currentUser.photoURL === 'string' && /^https?:\/\//.test(currentUser.photoURL)
          ? currentUser.photoURL.slice(0, 500)
          : '',
        text: clean,
        createdAt: sdk.serverTimestamp(),
      });
      return { ok: true };
    } catch (err) {
      console.error('Firestore addLiveComment error:', err);
      return { ok: false, error: err?.message };
    }
  }

  // ---------------------------------------------------------------------------
  // 11. Cloud Video File Upload (Firebase Storage + optional unsigned Cloudinary)
  // ---------------------------------------------------------------------------
  const CLOUDINARY_CFG_KEY = 'punplook_cloudinary_unsigned_v1';

  function getCloudinaryUnsignedConfig() {
    try {
      const raw = localStorage.getItem(CLOUDINARY_CFG_KEY);
      if (!raw) return null;
      const cfg = JSON.parse(raw);
      if (cfg && typeof cfg.cloudName === 'string' && cfg.cloudName.trim() && typeof cfg.uploadPreset === 'string' && cfg.uploadPreset.trim()) {
        return { cloudName: cfg.cloudName.trim(), uploadPreset: cfg.uploadPreset.trim() };
      }
    } catch { /* ignore */ }
    return null;
  }

  function saveCloudinaryUnsignedConfig(cloudName, uploadPreset) {
    const cn = String(cloudName || '').trim();
    const up = String(uploadPreset || '').trim();
    if (!cn || !up) {
      try { localStorage.removeItem(CLOUDINARY_CFG_KEY); } catch { /* ignore */ }
      return null;
    }
    const cfg = { cloudName: cn, uploadPreset: up };
    try { localStorage.setItem(CLOUDINARY_CFG_KEY, JSON.stringify(cfg)); } catch { /* ignore */ }
    return cfg;
  }

  async function uploadVideoUnsignedCloudinary(file, cloudName, uploadPreset, onProgress) {
    const form = new FormData();
    form.append('file', file);
    form.append('upload_preset', uploadPreset);
    return new Promise((resolve) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/video/upload`, true);
      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable && typeof onProgress === 'function') {
          onProgress(Math.round((ev.loaded / ev.total) * 100));
        }
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          try {
            const data = JSON.parse(xhr.responseText);
            if (data.secure_url) {
              return resolve({ ok: true, url: data.secure_url, provider: 'cloudinary' });
            }
          } catch { /* ignore */ }
        }
        resolve({ ok: false, error: `Cloudinary HTTP ${xhr.status}` });
      };
      xhr.onerror = () => resolve({ ok: false, error: 'เชื่อมต่อ Cloudinary ไม่สำเร็จ' });
      xhr.send(form);
    });
  }

  async function uploadMediaVideoFile(file, onProgress) {
    if (!file) return { ok: false, reason: 'no_file' };
    if (!/^video\//i.test(file.type || '')) {
      return { ok: false, reason: 'invalid_type', error: 'รองรับเฉพาะไฟล์วิดีโอ (MP4, WebM, MOV)' };
    }
    if (file.size > 100 * 1024 * 1024) {
      return { ok: false, reason: 'too_large', error: 'ขนาดไฟล์เกิน 100 MB' };
    }

    // Option A: Optional unsigned Cloudinary config (no credit card needed)
    const cld = getCloudinaryUnsignedConfig();
    if (cld) {
      const res = await uploadVideoUnsignedCloudinary(file, cld.cloudName, cld.uploadPreset, onProgress);
      if (res.ok) return res;
    }

    // Option B: Firebase Storage (works immediately once Blaze/Storage is enabled)
    if (storage && storageSdk && useFirestore()) {
      const safeName = String(file.name || 'clip.mp4').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80);
      const path = `media_videos/${currentUser.uid}/${Date.now()}_${safeName}`;
      try {
        const storageRef = storageSdk.ref(storage, path);
        return await new Promise((resolve) => {
          const task = storageSdk.uploadBytesResumable(storageRef, file, {
            contentType: file.type || 'video/mp4',
          });
          task.on(
            'state_changed',
            (snap) => {
              if (snap.totalBytes > 0 && typeof onProgress === 'function') {
                onProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100));
              }
            },
            (err) => {
              console.warn('Firebase Storage upload error:', err?.code || err?.message || err);
              resolve({
                ok: false,
                reason: 'storage_unavailable',
                error: err?.code || err?.message || 'Storage ยังไม่ได้เปิดใช้งาน',
              });
            },
            async () => {
              try {
                const url = await storageSdk.getDownloadURL(task.snapshot.ref);
                resolve({ ok: true, url, provider: 'firebase_storage' });
              } catch (err) {
                resolve({ ok: false, reason: 'download_url_failed', error: err?.message });
              }
            }
          );
        });
      } catch (err) {
        return { ok: false, reason: 'storage_unavailable', error: err?.message };
      }
    }

    return { ok: false, reason: 'storage_unavailable' };
  }

  return {
    isConfigured: () => IS_FIREBASE_CONFIGURED,
    isFirestoreReady: () => Boolean(db && sdk),
    isUsingFirestore: () => useFirestore(),
    isStorageReady: () => Boolean(storage && storageSdk),
    getCurrentUser: () => currentUser,
    init,
    onAuthChange,
    loginWithGoogle,
    loginAsGuest,
    loginWithEmail,
    registerWithEmail,
    getRememberedProfile,
    quickReloginFromCookie,
    clearRememberedProfile,
    sendPasswordReset,
    updateUserDisplayName,
    fetchUserProfileMeta,
    saveUserProfileMeta,
    logout,
    saveExamAttempt,
    fetchExamHistory,
    saveBookmark,
    removeBookmark,
    fetchBookmarks,
    subscribeBookmarks,
    logWrongQuestions,
    markWrongQuestionMastered,
    fetchWrongQuestions,
    fetchStreakData,
    saveStreakData,
    updateLeaderboardEntry,
    fetchLeaderboard,
    subscribeChatRoom,
    sendChatMessage,
    sanitizeDocId,
    fetchAllExamStats,
    incrementExamStat,
    subscribeMediaClips,
    createMediaClip,
    deleteMediaClip,
    subscribeLiveRooms,
    createLiveRoom,
    updateLiveRoom,
    deleteLiveRoom,
    subscribeLiveComments,
    addLiveComment,
    getCloudinaryUnsignedConfig,
    saveCloudinaryUnsignedConfig,
    uploadMediaVideoFile,
  };
})();
