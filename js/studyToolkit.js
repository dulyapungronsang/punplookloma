/**
 * PunPlookLoma (ปันปลูกโลมา) — Study Toolkit:
 * 1. Exam Countdown & Custom Target Exam Date (นับถอยหลังวันสอบสำคัญ & ตั้งวันสอบเป้าหมายเอง)
 * 2. TCAS / กสพท Weighted Score Simulator (โปรแกรมจำลองคำนวณคะแนน กสพท 100% + ดึงสถิติจากโปรไฟล์)
 * 3. Pomodoro Focus Study Timer (นาฬิกาโฟกัสอ่านหนังสือ 25/5 & 50/10 นาที พร้อมเสียงเตือน Web Audio)
 */

const CUSTOM_EXAM_DATE_KEY = 'punplookloma_custom_exam_countdown';
const POMODORO_STATS_KEY = 'punplookloma_pomodoro_today';

const POMODORO_PRESETS = {
  focus25: { minutes: 25, label: 'โฟกัสอ่านสรุป 25 นาที', isBreak: false },
  deep50: { minutes: 50, label: 'ตะลุยโจทย์ยาว 50 นาที', isBreak: false },
  break5: { minutes: 5, label: 'พักสายตา 5 นาที', isBreak: true },
};

// น้ำหนักคะแนน กสพท มาตรฐาน: TPAT1 30% + A-Level 70% (คณิต1 14%, วิทย์รวม 28% [ฟิสิกส์/เคมี/ชีวะ วิชาละ 9.333%], อังกฤษ 14%, ไทย 7%, สังคม 7%)
const COTMES_SUBJECTS = [
  { id: 'tpat1', label: 'TPAT1 (วิชาเฉพาะ กสพท)', weight: 30, defaultScore: 62, profileSubj: null },
  { id: 'math1', label: 'A-Level คณิตศาสตร์ประยุกต์ 1', weight: 14, defaultScore: 65, profileSubj: 'คณิตศาสตร์' },
  { id: 'phys', label: 'A-Level ฟิสิกส์', weight: 28 / 3, defaultScore: 64, profileSubj: 'ฟิสิกส์' },
  { id: 'chem', label: 'A-Level เคมี', weight: 28 / 3, defaultScore: 60, profileSubj: 'เคมี' },
  { id: 'bio', label: 'A-Level ชีววิทยา', weight: 28 / 3, defaultScore: 68, profileSubj: 'ชีววิทยา' },
  { id: 'eng', label: 'A-Level ภาษาอังกฤษ', weight: 14, defaultScore: 72, profileSubj: 'ภาษาอังกฤษ' },
  { id: 'thai', label: 'A-Level ภาษาไทย', weight: 7, defaultScore: 74, profileSubj: 'ภาษาไทย' },
  { id: 'soc', label: 'A-Level สังคมศึกษา', weight: 7, defaultScore: 60, profileSubj: 'สังคมศึกษา' },
];

const toolkitState = {
  pomoPreset: 'focus25',
  pomoRemainingSec: 25 * 60,
  pomoRunning: false,
  pomoIntervalId: null,
  scores: Object.fromEntries(COTMES_SUBJECTS.map((s) => [s.id, s.defaultScore])),
};

// ---------------------------------------------------------------------------
// 1. Exam Countdown
// ---------------------------------------------------------------------------
function getDefaultUpcomingMilestones() {
  const now = new Date();
  const y = now.getFullYear();
  // สร้างกำหนดการสอบล่วงหน้าตามปฏิทินสนามสอบไทยโดยปรับปีอัตโนมัติให้อยู่ข้างหน้าเสมอ
  const raw = [
    { title: 'สอบ A-Level ครบทุกวิชา (TCAS)', month: 3, day: 14, tag: 'TCAS' },
    { title: 'คัดเลือก สอวน. ค่าย 1 (ศูนย์ทั่วประเทศ)', month: 8, day: 25, tag: 'โอลิมปิก' },
    { title: 'สอบ TGAT & TPAT2–5', month: 12, day: 12, tag: 'TCAS' },
    { title: 'สอบ TPAT1 (วิชาเฉพาะ กสพท)', month: 12, day: 19, tag: 'กสพท' },
    { title: 'สอบ NETSAT มหาวิทยาลัยขอนแก่น', month: 2, day: 8, tag: 'NETSAT' },
  ];

  const todayMidnight = new Date(y, now.getMonth(), now.getDate()).getTime();
  return raw
    .map((m) => {
      let target = new Date(y, m.month - 1, m.day);
      if (target.getTime() < todayMidnight) {
        target = new Date(y + 1, m.month - 1, m.day);
      }
      const diffDays = Math.ceil((target.getTime() - todayMidnight) / 86400000);
      return {
        ...m,
        dateISO: target.toISOString().slice(0, 10),
        diffDays,
      };
    })
    .sort((a, b) => a.diffDays - b.diffDays);
}

function readCustomExamGoal() {
  try {
    const raw = localStorage.getItem(CUSTOM_EXAM_DATE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function renderExamCountdowns() {
  const listEl = document.getElementById('examCountdownList');
  if (!listEl) return;

  const custom = readCustomExamGoal();
  const milestones = getDefaultUpcomingMilestones().slice(0, 4);

  if (custom?.title && custom?.dateISO) {
    const [cy, cm, cd] = custom.dateISO.split('-').map(Number);
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const diffDays = Math.ceil((new Date(cy, cm - 1, cd).getTime() - todayMidnight) / 86400000);
    if (diffDays >= 0) {
      milestones.unshift({
        title: custom.title,
        dateISO: custom.dateISO,
        diffDays,
        tag: 'เป้าหมายของฉัน',
        isCustom: true,
      });
    }
  }

  listEl.innerHTML = milestones.slice(0, 4).map((m) => {
    const dateLabel = formatThaiDate(m.dateISO + 'T00:00:00+07:00');
    const dayBadge = m.diffDays === 0 ? 'สอบวันนี้!' : `อีก ${formatNumber(m.diffDays)} วัน`;
    return `
      <div class="p-3.5 rounded-xl border ${m.isCustom ? 'bg-[#E0F2FE]/60 border-[#0284C7]' : 'bg-surface border-slate-200/80'} flex items-center justify-between gap-3">
        <div class="min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="badge ${m.isCustom ? 'bg-[#FACC15] text-[#0F172A]' : 'badge-sky'}">${escapeHtml(m.tag)}</span>
            <span class="text-xs text-slate-500">${escapeHtml(dateLabel)}</span>
          </div>
          <p class="font-heading text-sm font-semibold text-ink truncate mt-1">${escapeHtml(m.title)}</p>
        </div>
        <span class="font-heading text-base sm:text-lg font-bold ${m.diffDays <= 30 ? 'text-amber-700' : 'text-dolphin'} shrink-0">${dayBadge}</span>
      </div>
    `;
  }).join('');
}

// ---------------------------------------------------------------------------
// 2. TCAS / กสพท Weighted Score Simulator
// ---------------------------------------------------------------------------
function renderCalculatorInputs() {
  const wrap = document.getElementById('cotmesSlidersContainer');
  if (!wrap) return;

  wrap.innerHTML = COTMES_SUBJECTS.map((s) => {
    const val = toolkitState.scores[s.id];
    const wText = Number.isInteger(s.weight) ? `${s.weight}%` : `${s.weight.toFixed(2)}%`;
    return `
      <div class="space-y-1">
        <div class="flex items-center justify-between text-xs sm:text-sm">
          <label for="calc_${s.id}" class="font-heading font-medium text-ink">${escapeHtml(s.label)} <span class="text-xs text-slate-400">(น้ำหนัก ${wText})</span></label>
          <span id="calc_val_${s.id}" class="font-heading font-semibold text-dolphin tabular-nums">${val} / 100</span>
        </div>
        <input type="range" id="calc_${s.id}" data-calc-subj="${s.id}" min="0" max="100" step="1" value="${val}"
          class="w-full h-2 rounded-lg appearance-none bg-[#E0F2FE] accent-[#0284C7] cursor-pointer" />
      </div>
    `;
  }).join('');

  recomputeCotmesScore();
}

function recomputeCotmesScore() {
  let totalWeighted = 0;
  let highestGainSubj = COTMES_SUBJECTS[0];
  let highestPotentialGain = -1;

  COTMES_SUBJECTS.forEach((s) => {
    const score = Number(toolkitState.scores[s.id] || 0);
    totalWeighted += (score * s.weight) / 100;
    const potential = ((100 - score) * s.weight) / 100;
    if (potential > highestPotentialGain) {
      highestPotentialGain = potential;
      highestGainSubj = s;
    }
  });

  const rounded = totalWeighted.toFixed(2);
  const scoreEl = document.getElementById('cotmesTotalScore');
  const barEl = document.getElementById('cotmesTotalBar');
  const adviceEl = document.getElementById('cotmesAdviceText');
  if (scoreEl) scoreEl.textContent = rounded;
  if (barEl) barEl.style.width = `${Math.min(100, totalWeighted)}%`;

  if (adviceEl) {
    let tier = 'กำลังปูพื้นฐาน! ลองเก็บวิชาที่มีค่าน้ำหนักสูงก่อน คะแนนรวมจะพุ่งไวมาก';
    if (totalWeighted >= 72) tier = 'โซนลุ้นคณะแพทยศาสตร์ / ทันตแพทยศาสตร์ มหาวิทยาลัยชั้นนำ!';
    else if (totalWeighted >= 62) tier = 'โซนลุ้นแพทยศาสตร์ / ทันตแพทยศาสตร์ / สัตวแพทยศาสตร์ / เภสัชศาสตร์ หลายสถาบัน!';
    else if (totalWeighted >= 52) tier = 'โซนลุ้นเภสัชศาสตร์ / สัตวแพทยศาสตร์ / คณะสายวิทยาศาสตร์สุขภาพ!';
    adviceEl.textContent = `${tier} • วิชาที่อัปคะแนนรวมให้คุณได้คุ้มที่สุดตอนนี้คือ "${highestGainSubj.label}"`;
  }
}

async function importScoresFromHistory() {
  if (!PunPlookFirebase.getCurrentUser()) {
    openAuthModal('login', 'เข้าสู่ระบบเพื่อดึงคะแนนเฉลี่ยจากประวัติการทำข้อสอบของคุณ');
    return;
  }

  const history = await PunPlookFirebase.fetchExamHistory();
  if (!history.length) {
    showToast('ยังไม่มีประวัติการทำข้อสอบ ลองทำข้อสอบสักชุดก่อนนะ', 'info');
    return;
  }

  const bySubj = new Map();
  history.forEach((h) => {
    const s = bySubj.get(h.subject) || { sum: 0, count: 0 };
    s.sum += Number(h.percentage || 0);
    s.count += 1;
    bySubj.set(h.subject, s);
  });

  let updatedCount = 0;
  COTMES_SUBJECTS.forEach((s) => {
    if (s.profileSubj && bySubj.has(s.profileSubj)) {
      const st = bySubj.get(s.profileSubj);
      toolkitState.scores[s.id] = Math.round(st.sum / st.count);
      updatedCount += 1;
    }
  });

  renderCalculatorInputs();
  showToast(
    updatedCount > 0
      ? `ดึงคะแนนเฉลี่ย ${updatedCount} รายวิชาจากสถิติโปรไฟล์ของคุณแล้ว`
      : 'อัปเดตตารางคำนวณคะแนนแล้ว',
    'success'
  );
}

// ---------------------------------------------------------------------------
// 3. Pomodoro Focus Study Timer (พร้อมเสียงกระดิ่ง Web Audio เบา ๆ)
// ---------------------------------------------------------------------------
function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.7);
    });
  } catch {
    // ignore audio restrictions
  }
}

function getTodayPomoSessions() {
  try {
    const raw = JSON.parse(localStorage.getItem(POMODORO_STATS_KEY) || '{}');
    return raw.date === getBangkokDateKey() ? Number(raw.count || 0) : 0;
  } catch {
    return 0;
  }
}

function incrementTodayPomoSessions() {
  const next = getTodayPomoSessions() + 1;
  try {
    localStorage.setItem(POMODORO_STATS_KEY, JSON.stringify({ date: getBangkokDateKey(), count: next }));
  } catch {
    // ignore
  }
  return next;
}

function renderPomodoroUI() {
  const display = document.getElementById('pomoTimeDisplay');
  const toggleBtn = document.getElementById('pomoStartPauseBtn');
  const statusEl = document.getElementById('pomoSessionCountText');
  const navPill = document.getElementById('navPomodoroPill');
  const navTime = document.getElementById('navPomodoroTime');

  const timeStr = formatMMSS(toolkitState.pomoRemainingSec);
  if (display) display.textContent = timeStr;
  if (toggleBtn) toggleBtn.textContent = toolkitState.pomoRunning ? 'หยุดชั่วคราว' : 'เริ่มจับเวลาโฟกัส';
  if (statusEl) statusEl.textContent = `โฟกัสจบวันนี้: ${getTodayPomoSessions()} รอบ`;

  if (navPill && navTime) {
    navTime.textContent = timeStr;
    navPill.classList.toggle('hidden', !toolkitState.pomoRunning);
    navPill.classList.toggle('inline-flex', toolkitState.pomoRunning);
  }

  document.querySelectorAll('.js-pomo-preset').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.pomoPreset === toolkitState.pomoPreset);
  });
}

function setPomodoroPreset(presetKey) {
  const preset = POMODORO_PRESETS[presetKey] || POMODORO_PRESETS.focus25;
  clearInterval(toolkitState.pomoIntervalId);
  toolkitState.pomoIntervalId = null;
  toolkitState.pomoRunning = false;
  toolkitState.pomoPreset = presetKey;
  toolkitState.pomoRemainingSec = preset.minutes * 60;
  renderPomodoroUI();
}

function togglePomodoroRunning() {
  if (toolkitState.pomoRunning) {
    clearInterval(toolkitState.pomoIntervalId);
    toolkitState.pomoIntervalId = null;
    toolkitState.pomoRunning = false;
    renderPomodoroUI();
    return;
  }

  toolkitState.pomoRunning = true;
  renderPomodoroUI();
  toolkitState.pomoIntervalId = setInterval(() => {
    toolkitState.pomoRemainingSec -= 1;
    renderPomodoroUI();
    if (toolkitState.pomoRemainingSec <= 0) {
      clearInterval(toolkitState.pomoIntervalId);
      toolkitState.pomoIntervalId = null;
      toolkitState.pomoRunning = false;
      const preset = POMODORO_PRESETS[toolkitState.pomoPreset];
      playGentleChime();
      if (!preset?.isBreak) {
        const count = incrementTodayPomoSessions();
        showToast(`ครบเวลาโฟกัสแล้ว! วันนี้เก็บไป ${count} รอบ พักสายตาสัก 5 นาทีนะ`, 'celebrate');
        if (typeof pushAppNotification === 'function') {
          pushAppNotification({
            title: `ครบเวลาโฟกัสอ่านหนังสือ (รอบที่ ${count} ของวันนี้)`,
            body: 'พักสายตาสัก 5 นาที ยืดเส้นยืดสายก่อนลุยต่อนะ',
            category: 'system',
            actionTarget: 'toolkit',
            actionLabel: 'เปิดนาฬิกาโฟกัส',
            desktopAlso: true,
          });
        }
      } else {
        showToast('ครบเวลาพักสายตาแล้ว พร้อมลุยอ่านหนังสือต่อได้เลย!', 'success');
        if (typeof sendDesktopNotification === 'function') {
          sendDesktopNotification('ครบเวลาพักสายตาแล้ว', 'พร้อมกลับมาโฟกัสรอบถัดไปได้เลย!');
        }
      }
      setPomodoroPreset(preset?.isBreak ? 'focus25' : 'break5');
    }
  }, 1000);
}

function initStudyToolkitEvents() {
  renderExamCountdowns();
  renderCalculatorInputs();
  renderPomodoroUI();

  document.getElementById('customExamGoalForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawTitle = document.getElementById('customExamTitleInput')?.value || '';
    const title = typeof sanitizePlainText === 'function' ? sanitizePlainText(rawTitle, 50) : rawTitle.trim().slice(0, 50);
    const dateISO = document.getElementById('customExamDateInput')?.value || '';
    if (!title || title.length < 2 || !/^\d{4}-\d{2}-\d{2}$/.test(dateISO)) {
      showToast('กรุณาระบุชื่อสนามสอบ (อย่างน้อย 2 ตัวอักษร) และวันที่ให้ครบถ้วน', 'warn');
      return;
    }
    if (dateISO < getBangkokDateKey()) {
      showToast('กรุณาเลือกวันสอบตั้งแต่วันนี้เป็นต้นไป', 'warn');
      return;
    }
    safeStorageSet(localStorage, CUSTOM_EXAM_DATE_KEY, { title, dateISO });
    renderExamCountdowns();
    showToast('บันทึกวันสอบเป้าหมายของคุณเรียบร้อย', 'success');
  });

  document.getElementById('cotmesSlidersContainer')?.addEventListener('input', (e) => {
    const id = e.target.dataset?.calcSubj;
    if (!id) return;
    const val = Number(e.target.value);
    toolkitState.scores[id] = val;
    const lbl = document.getElementById(`calc_val_${id}`);
    if (lbl) lbl.textContent = `${val} / 100`;
    recomputeCotmesScore();
  });

  document.getElementById('cotmesImportProfileBtn')?.addEventListener('click', importScoresFromHistory);

  document.querySelectorAll('.js-pomo-preset').forEach((btn) => {
    btn.addEventListener('click', () => setPomodoroPreset(btn.dataset.pomoPreset));
  });
  document.getElementById('pomoStartPauseBtn')?.addEventListener('click', togglePomodoroRunning);
  document.getElementById('pomoResetBtn')?.addEventListener('click', () => setPomodoroPreset(toolkitState.pomoPreset));
}
