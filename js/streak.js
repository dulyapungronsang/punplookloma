/**
 * PunPlookLoma (ปันปลูกโลมา) — Daily Study Streak & Daily Goal Tracker
 * ระบบนับวันฝึกต่อเนื่องและเป้าหมายรายวัน (อิงวันที่ตามเวลาประเทศไทย Asia/Bangkok)
 *
 * ข้อมูลเก็บที่ users/{uid}/stats/streak_data ผ่าน PunPlookFirebase (มี localStorage fallback)
 *
 * หมายเหตุเรื่องการนับ Streak:
 *   นอกจาก lastPracticeDate (วันล่าสุดที่ฝึก) เรายังเก็บ lastGoalMetDate (วันล่าสุดที่ทำเป้าสำเร็จ) ด้วย
 *   เพราะถ้าวันนี้ส่งข้อสอบ 2 รอบ รอบแรกยังไม่ถึงเป้า lastPracticeDate จะกลายเป็น "วันนี้" ไปแล้ว
 *   ถ้าใช้ lastPracticeDate เช็กอย่างเดียว พอรอบสองถึงเป้า Streak จะถูกรีเซ็ตเป็น 1 ผิด ๆ
 */

const STREAK_GOAL_OPTIONS = [
  { value: 5, label: '5 ข้อ', hint: 'วันยุ่ง ๆ ก็ยังทำทัน' },
  { value: 10, label: '10 ข้อ', hint: 'กำลังดี รุ่นพี่แนะนำ' },
  { value: 20, label: '20 ข้อ', hint: 'จริงจังขึ้นอีกนิด' },
  { value: 30, label: '30 ข้อ', hint: 'โหมดใกล้สอบ' },
];

const STREAK_DEFAULTS = {
  currentStreak: 0,
  longestStreak: 0,
  lastPracticeDate: null,
  lastGoalMetDate: null,
  dailyGoalQuestions: 10,
  todayCompletedQuestions: 0,
  weeklyActivity: {},
};

// ป้ายวันเรียง จันทร์ → อาทิตย์
const WEEK_LABELS_MON_FIRST = ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'];

const streakState = { data: null };

// ---------------------------------------------------------------------------
// Pure calculation helpers
// ---------------------------------------------------------------------------

/** ปรับข้อมูลให้ตรงกับ "วันนี้": รีเซ็ตยอดวันนี้ถ้าเป็นวันใหม่ และตัด Streak ถ้าขาดเกิน 1 วัน */
function normalizeStreakData(raw) {
  const today = getBangkokDateKey();
  const yesterday = shiftDateKey(today, -1);
  const d = { ...STREAK_DEFAULTS, ...(raw || {}) };
  d.weeklyActivity = { ...(d.weeklyActivity || {}) };

  // กรณีเอกสารเดิมใน Firestore ไม่มีฟิลด์ lastGoalMetDate ให้ดึงจากวันล่าสุดใน weeklyActivity
  if (!d.lastGoalMetDate) {
    const metDates = Object.keys(d.weeklyActivity).filter((k) => d.weeklyActivity[k]).sort();
    if (metDates.length) {
      d.lastGoalMetDate = metDates[metDates.length - 1];
    } else if (d.currentStreak > 0 && d.lastPracticeDate) {
      d.lastGoalMetDate = d.lastPracticeDate;
    }
  }

  if (d.lastPracticeDate !== today) d.todayCompletedQuestions = 0;
  if (d.lastGoalMetDate !== today && d.lastGoalMetDate !== yesterday) d.currentStreak = 0;

  // เก็บเฉพาะ 7 วันล่าสุด (รวมวันนี้)
  const oldestKey = shiftDateKey(today, -6);
  Object.keys(d.weeklyActivity).forEach((key) => {
    if (key < oldestKey || key > today) delete d.weeklyActivity[key];
  });

  return d;
}

/** ถ้ายอดวันนี้ถึงเป้าเป็นครั้งแรก → นับ Streak ต่อ/เริ่มใหม่ แล้วคืน true */
function applyDailyGoalCheck(d) {
  const today = getBangkokDateKey();
  const yesterday = shiftDateKey(today, -1);

  if (d.todayCompletedQuestions < d.dailyGoalQuestions || d.weeklyActivity[today]) return false;

  d.currentStreak = d.lastGoalMetDate === yesterday ? d.currentStreak + 1 : 1;
  d.longestStreak = Math.max(d.longestStreak, d.currentStreak);
  d.weeklyActivity[today] = true;
  d.lastGoalMetDate = today;
  return true;
}

function isTodayGoalMet() {
  return Boolean(streakState.data?.weeklyActivity?.[getBangkokDateKey()]);
}

function getCurrentStreakValue() {
  return streakState.data ? normalizeStreakData(streakState.data).currentStreak : 0;
}

// ---------------------------------------------------------------------------
// Load / update
// ---------------------------------------------------------------------------
async function loadStreakForUser() {
  const raw = await PunPlookFirebase.fetchStreakData();
  streakState.data = normalizeStreakData(raw);
  renderStreakUI();
  return streakState.data;
}

function clearStreakState() {
  streakState.data = null;
  renderStreakUI();
}

/**
 * เรียกทุกครั้งที่ส่งข้อสอบ หรือซ้อมข้อที่เคยผิดจบ 1 รอบ
 * @param {number} questionCount จำนวนข้อที่เพิ่งทำเสร็จ
 */
async function recordPracticeProgress(questionCount) {
  if (!PunPlookFirebase.getCurrentUser() || questionCount <= 0) return null;
  if (!streakState.data) await loadStreakForUser();

  const d = normalizeStreakData(streakState.data); // วันใหม่ → todayCompletedQuestions = 0
  d.todayCompletedQuestions += questionCount;
  const goalJustMet = applyDailyGoalCheck(d);
  d.lastPracticeDate = getBangkokDateKey();

  streakState.data = d;
  renderStreakUI();
  await PunPlookFirebase.saveStreakData(d);

  if (goalJustMet) {
    showToast(`สุดยอด! ทำเป้าหมายรายวันสำเร็จแล้ว Streak ต่อเนื่อง ${d.currentStreak} วัน!`, 'celebrate');
    if (typeof pushAppNotification === 'function') {
      pushAppNotification({
        title: `ทำเป้าหมายรายวันสำเร็จ! Streak ${d.currentStreak} วัน`,
        body: `วันนี้คุณทำครบ ${d.dailyGoalQuestions} ข้อตามเป้าหมายแล้ว รักษาวินัยแบบนี้ต่อไปนะ`,
        category: 'streak',
        actionTarget: 'goal',
        actionLabel: 'ดูสถิติ Streak',
        dedupeKey: `streak_met_${d.currentStreak}`,
        desktopAlso: true,
      });
    }
  }
  return { goalJustMet, data: d };
}

async function updateDailyGoal(newGoal) {
  const value = Number(newGoal);
  if (!STREAK_GOAL_OPTIONS.some((o) => o.value === value)) return;
  if (!PunPlookFirebase.getCurrentUser()) return;
  if (!streakState.data) await loadStreakForUser();

  const d = normalizeStreakData(streakState.data);
  if (d.dailyGoalQuestions === value) return;
  d.dailyGoalQuestions = value;

  // ลดเป้าลงจนยอดวันนี้ถึงแล้ว → นับว่าทำเป้าสำเร็จทันที
  const goalJustMet = d.todayCompletedQuestions > 0 && applyDailyGoalCheck(d);

  streakState.data = d;
  renderStreakUI();
  await PunPlookFirebase.saveStreakData(d);

  if (goalJustMet) {
    showToast(`สุดยอด! ทำเป้าหมายรายวันสำเร็จแล้ว Streak ต่อเนื่อง ${d.currentStreak} วัน!`, 'celebrate');
    if (typeof pushAppNotification === 'function') {
      pushAppNotification({
        title: `ทำเป้าหมายรายวันสำเร็จ! Streak ${d.currentStreak} วัน`,
        body: `วันนี้คุณทำครบ ${d.dailyGoalQuestions} ข้อตามเป้าหมายแล้ว รักษาวินัยแบบนี้ต่อไปนะ`,
        category: 'streak',
        actionTarget: 'goal',
        actionLabel: 'ดูสถิติ Streak',
        dedupeKey: `streak_met_${d.currentStreak}`,
        desktopAlso: true,
      });
    }
  } else {
    showToast(`ตั้งเป้าใหม่เป็นวันละ ${value} ข้อแล้ว`, 'success');
  }
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
function renderStreakUI() {
  renderNavStreakBadge();
  renderProfileStreakWidget();
  renderGoalOptions();
}

function renderNavStreakBadge() {
  const badge = document.getElementById('navStreakBadge');
  const countEl = document.getElementById('navStreakCount');
  const mobileText = document.getElementById('mobileStreakText');
  const user = PunPlookFirebase.getCurrentUser();

  if (!badge || !countEl) return;
  if (!user || !streakState.data) {
    badge.classList.add('hidden');
    if (mobileText) mobileText.textContent = '';
    return;
  }

  const d = normalizeStreakData(streakState.data);
  const met = isTodayGoalMet();
  countEl.textContent = `${d.currentStreak} วัน`;
  badge.classList.remove('hidden');
  badge.classList.toggle('is-goal-met', met);
  badge.title = met
    ? `วันนี้ทำครบเป้าแล้ว • ฝึกต่อเนื่อง ${d.currentStreak} วัน`
    : `วันนี้ทำไป ${d.todayCompletedQuestions}/${d.dailyGoalQuestions} ข้อ • ฝึกต่อเนื่อง ${d.currentStreak} วัน`;

  if (mobileText) {
    mobileText.textContent = met
      ? `ฝึกต่อเนื่อง ${d.currentStreak} วัน • วันนี้ครบเป้าแล้ว`
      : `ฝึกต่อเนื่อง ${d.currentStreak} วัน • วันนี้ ${d.todayCompletedQuestions}/${d.dailyGoalQuestions} ข้อ`;
  }
}

function renderProfileStreakWidget() {
  const countEl = document.getElementById('streakCurrentCount');
  if (!countEl) return;

  const d = normalizeStreakData(streakState.data);
  const today = getBangkokDateKey();
  const met = Boolean(d.weeklyActivity[today]);

  countEl.textContent = String(d.currentStreak);
  document.getElementById('streakLongestText').textContent = `สถิติสูงสุด: ${d.longestStreak} วัน`;

  const statusEl = document.getElementById('streakStatusText');
  if (statusEl) {
    if (met) statusEl.textContent = 'วันนี้ครบเป้าแล้ว พรุ่งนี้มาต่ออีกนะ';
    else if (d.currentStreak > 0) statusEl.textContent = 'ทำให้ครบเป้าวันนี้ เพื่อไม่ให้ Streak หลุด';
    else statusEl.textContent = 'เริ่มนับวันแรกได้เลย ทำให้ครบเป้าวันนี้';
  }

  // 7-day tracker: สัปดาห์ปัจจุบัน จันทร์ → อาทิตย์
  const tracker = document.getElementById('streakWeekTracker');
  if (tracker) {
    const mondayOffset = (getDateKeyWeekday(today) + 6) % 7;
    const monday = shiftDateKey(today, -mondayOffset);

    tracker.innerHTML = WEEK_LABELS_MON_FIRST.map((label, i) => {
      const key = shiftDateKey(monday, i);
      const done = Boolean(d.weeklyActivity[key]);
      const isToday = key === today;
      const isFuture = key > today;

      let circle = 'bg-white border border-slate-200 text-slate-400';
      if (done && isToday) circle = 'bg-[#FACC15] text-[#0F172A] border border-[#FACC15]';
      else if (done) circle = 'bg-[#0284C7] text-white border border-[#0284C7]';
      else if (isToday) circle = 'bg-white border-2 border-[#0284C7] text-[#0284C7]';
      else if (isFuture) circle = 'bg-slate-50 border border-dashed border-slate-200 text-slate-300';

      const icon = done
        ? '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>'
        : '';

      return `
        <div class="flex flex-col items-center gap-1.5">
          <span class="w-9 h-9 rounded-full flex items-center justify-center text-xs font-heading font-semibold ${circle}"
                title="${key}${done ? ' • ครบเป้า' : ''}">${icon}</span>
          <span class="text-xs ${isToday ? 'text-ink font-semibold' : 'text-slate-500'}">${label}</span>
        </div>
      `;
    }).join('');
  }

  // Daily goal progress
  const pct = Math.min(100, Math.round((d.todayCompletedQuestions / d.dailyGoalQuestions) * 100));
  document.getElementById('goalProgressText').textContent = `${d.todayCompletedQuestions} / ${d.dailyGoalQuestions} ข้อ`;
  const bar = document.getElementById('goalProgressBar');
  bar.style.width = `${pct}%`;
  bar.classList.toggle('bg-[#FACC15]', met);
  bar.classList.toggle('bg-[#0284C7]', !met);

  const remaining = Math.max(0, d.dailyGoalQuestions - d.todayCompletedQuestions);
  document.getElementById('goalProgressHint').textContent = met
    ? 'ครบเป้าของวันนี้แล้ว จะทำต่อก็ได้ ไม่ว่ากัน'
    : `อีก ${remaining} ข้อก็ครบเป้าวันนี้`;

  const select = document.getElementById('dailyGoalSelect');
  if (select) select.value = String(d.dailyGoalQuestions);
}

function renderGoalOptions() {
  const wrap = document.getElementById('goalOptionChips');
  if (!wrap) return;
  const current = normalizeStreakData(streakState.data).dailyGoalQuestions;

  wrap.innerHTML = STREAK_GOAL_OPTIONS.map((o) => {
    const active = o.value === current;
    return `
      <button type="button" data-goal-option="${o.value}" aria-pressed="${active}"
        class="goal-option text-left rounded-xl border p-4 min-h-[44px] transition-all duration-150 cursor-pointer ${
          active ? 'border-[#0284C7] bg-[#E0F2FE]/50' : 'border-slate-200/80 bg-white hover:border-sky-300'
        }">
        <span class="block font-heading text-base font-semibold ${active ? 'text-[#0284C7]' : 'text-ink'}">${o.label} <span class="text-sm font-normal text-slate-500">/ วัน</span></span>
        <span class="block text-sm text-slate-500 mt-0.5">${o.hint}</span>
      </button>
    `;
  }).join('');
}

/** ผูก event ของ dropdown ในการ์ด Streak และตัวเลือกในแท็บ "ตั้งเป้าหมาย" (เรียกครั้งเดียวตอนเริ่มแอป) */
function initStreakEvents() {
  document.getElementById('dailyGoalSelect')?.addEventListener('change', (e) => updateDailyGoal(e.target.value));
  document.getElementById('goalOptionChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-goal-option]');
    if (btn) updateDailyGoal(btn.dataset.goalOption);
  });
}
