/**
 * PunPlookLoma (ปันปลูกโลมา) — Shared Utilities
 * ฟังก์ชันกลางที่ทุกโมดูลใช้ร่วมกัน: escape HTML, จัดรูปแบบเวลา, วันที่ตามเขตเวลา Asia/Bangkok,
 * Toast notification และตัวช่วยสร้างข้อมูล "ข้อที่เคยทำผิด"
 *
 * โหลดไฟล์นี้ก่อน firebaseService.js และโมดูลฟีเจอร์อื่น ๆ ทั้งหมด
 */

const CHOICE_KEYS = ['ก', 'ข', 'ค', 'ง'];
const APP_TIMEZONE = 'Asia/Bangkok';

// ---------------------------------------------------------------------------
// Text & number formatting
// ---------------------------------------------------------------------------

/** Escape ข้อความก่อนแทรกลง innerHTML (ปลอดภัยทั้งในเนื้อหาและใน attribute) */
function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** ทำความสะอาดข้อความที่ผู้ใช้กรอก ตัดอักขระควบคุมที่มองไม่เห็นและจำกัดความยาวอย่างปลอดภัย */
function sanitizePlainText(input, maxLen = 120) {
  return String(input ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function safeStorageGet(storage, key, fallback = null) {
  try {
    const raw = storage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeStorageSet(storage, key, value) {
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function formatMMSS(totalSec) {
  const sec = Math.max(0, Math.floor(totalSec));
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function formatThaiDuration(totalSec) {
  const sec = Math.max(1, Math.floor(totalSec || 0));
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m === 0) return `${s} วินาที`;
  return s === 0 ? `${m} นาที` : `${m} นาที ${s} วินาที`;
}

function formatNumber(n) {
  return Number(n || 0).toLocaleString('th-TH');
}

function formatThaiDate(iso, withTime = false) {
  if (!iso) return '-';
  const opts = { timeZone: APP_TIMEZONE, year: 'numeric', month: 'short', day: 'numeric' };
  if (withTime) Object.assign(opts, { hour: '2-digit', minute: '2-digit' });
  return new Date(iso).toLocaleDateString('th-TH', opts);
}

function getUserInitial(user) {
  const src = String(user?.displayName || user?.email || 'U').trim();
  return src.charAt(0).toUpperCase();
}

// ---------------------------------------------------------------------------
// Date keys (YYYY-MM-DD) in Asia/Bangkok — ใช้กับระบบ Streak
// ---------------------------------------------------------------------------

/** คืนค่าวันที่รูปแบบ YYYY-MM-DD ตามเวลาประเทศไทย ไม่ว่าเครื่องผู้ใช้จะตั้งเขตเวลาอะไรไว้ */
function getBangkokDateKey(date = new Date()) {
  // en-CA จัดรูปแบบเป็น YYYY-MM-DD อยู่แล้ว
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: APP_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(date);
}

/** เลื่อนวันจาก date key แบบไม่ขึ้นกับเขตเวลา (คำนวณบน UTC ล้วน) */
function shiftDateKey(dateKey, days) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/** 0 = อาทิตย์ ... 6 = เสาร์ */
function getDateKeyWeekday(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

// ---------------------------------------------------------------------------
// Toast notifications (เบา ๆ มุมขวาล่าง หายเองใน ~2.6 วินาที)
// ---------------------------------------------------------------------------
const TOAST_ICONS = {
  saved: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />',
  removed: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />',
  success: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />',
  celebrate: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 3c.9 3.2-1.4 5-1.4 7.4a2.4 2.4 0 004.8 0c0-.9-.3-1.7-.7-2.4C17 9.3 18.5 11.6 18.5 14a6.5 6.5 0 01-13 0C5.5 9.8 9.2 7.3 12 3z" />',
  warn: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />',
  error: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />',
  info: '<path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />',
};

/**
 * แสดง Toast แจ้งเตือนมุมจอ รองรับปุ่มกดย้อนกลับ (เช่น Undo) และจำกัดจำนวนซ้อนสูงสุด 4 กล่อง
 * @param {string} message
 * @param {'saved'|'removed'|'success'|'celebrate'|'warn'|'error'|'info'} variant
 * @param {{ actionLabel?: string, onAction?: () => void, duration?: number }} options
 */
function showToast(message, variant = 'info', options = {}) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  // จำกัดไม่ให้ Toast ซ้อนกันเกิน 4 อันเมื่อผู้ใช้กดรัว ๆ
  while (container.children.length >= 4) {
    container.firstElementChild?.remove();
  }

  const accent = {
    saved: 'text-[#FACC15]',
    removed: 'text-sky-300',
    success: 'text-emerald-300',
    celebrate: 'text-[#FACC15]',
    warn: 'text-amber-300',
    error: 'text-rose-300',
    info: 'text-sky-300',
  }[variant] || 'text-sky-300';

  const toast = document.createElement('div');
  toast.setAttribute('role', variant === 'error' || variant === 'warn' ? 'alert' : 'status');
  toast.className = 'toast pointer-events-auto flex items-center gap-3 pl-3.5 pr-3 py-3 rounded-xl bg-[#0F172A] text-white shadow-lg border border-slate-700/70';

  const actionHtml = options.actionLabel
    ? `<button type="button" data-toast-action class="ml-1 px-2.5 py-1 rounded-md bg-[#FACC15] text-[#0F172A] font-heading text-xs font-semibold hover:bg-yellow-300 transition shrink-0 cursor-pointer">${escapeHtml(options.actionLabel)}</button>`
    : '';

  toast.innerHTML = `
    <svg class="w-5 h-5 shrink-0 ${accent}" viewBox="0 0 24 24" fill="${variant === 'saved' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
      ${TOAST_ICONS[variant] || TOAST_ICONS.info}
    </svg>
    <span class="text-sm leading-snug flex-1">${escapeHtml(message)}</span>
    ${actionHtml}
  `;

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 250);
  };

  if (options.actionLabel && typeof options.onAction === 'function') {
    toast.querySelector('[data-toast-action]')?.addEventListener('click', () => {
      options.onAction();
      dismiss();
    });
  }

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('is-visible'));

  const duration = options.duration || (options.actionLabel ? 4500 : variant === 'celebrate' || variant === 'warn' ? 3800 : 2700);
  setTimeout(dismiss, duration);
}

// ---------------------------------------------------------------------------
// Wrong-answer record helpers (คลังข้อที่เคยทำผิด)
// ---------------------------------------------------------------------------

/**
 * สร้างข้อมูลข้อที่ทำผิด 1 ข้อ สำหรับบันทึกที่ users/{uid}/wrong_questions/{questionUniqueId}
 * @param {object} exam      ชุดข้อสอบต้นทาง (จาก MOCK_EXAMS)
 * @param {object} q         โจทย์ (จาก QUESTION_BANK)
 * @param {number} position  ลำดับข้อในชุด (เริ่มที่ 1)
 * @param {string} userKey   ตัวเลือกที่นักเรียนตอบ ('ก' | 'ข' | 'ค' | 'ง')
 */
function buildWrongQuestionRecord(exam, q, position, userKey) {
  return {
    questionUniqueId: `${exam.id}_q${position}`,
    questionId: q.id,
    examId: exam.id,
    examTitle: exam.title,
    subject: q.subject || exam.subject,
    topic: q.topic || '',
    questionText: q.prompt,
    code: q.code || '',
    choices: q.choices.map((c) => c.text),
    correctIndex: CHOICE_KEYS.indexOf(q.correctKey),
    userLastWrongIndex: CHOICE_KEYS.indexOf(userKey),
    explanation: Array.isArray(q.explanation) ? q.explanation : [String(q.explanation || '')],
  };
}

/** ตัดฟิลด์ที่ระบบจัดการเอง (mistakeCount, isMastered, timestamps) ออกก่อนเขียนซ้ำ */
function pickWrongRecordFields(r) {
  return {
    questionUniqueId: r.questionUniqueId,
    questionId: r.questionId || '',
    examId: r.examId,
    examTitle: r.examTitle,
    subject: r.subject,
    topic: r.topic || '',
    questionText: r.questionText,
    code: r.code || '',
    choices: r.choices,
    correctIndex: r.correctIndex,
    userLastWrongIndex: r.userLastWrongIndex,
    explanation: r.explanation,
  };
}
