/**
 * PunPlookLoma (ปันปลูกโลมา) — Main App Controller
 *
 * ดูแลการสลับหน้า (single-page), คลังข้อสอบ, ห้องสอบโหมดโฟกัส (Zen), หน้าผลสอบ/เฉลย,
 * คลังสรุป ม.ปลาย, ระบบล็อกอิน, รายการที่บันทึก และหน้าโปรไฟล์
 *
 * ฟีเจอร์แยกโมดูล (โหลดก่อนไฟล์นี้):
 *   utils.js        — ตัวช่วยกลาง, วันที่ Asia/Bangkok, toast
 *   streak.js       — Streak & เป้าหมายรายวัน
 *   mistakeBank.js  — คลังข้อที่เคยทำผิด
 *   leaderboard.js  — กระดานจัดอันดับคนขยัน
 */

// ---------------------------------------------------------------------------
// Theme Controller (โหมดสว่าง / โหมดมืด)
// ---------------------------------------------------------------------------
function applyAppTheme(theme, announce = false) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem('punplook_theme_v2', next); } catch {}
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#111827' : '#ffffff');

  const isDark = next === 'dark';
  document.querySelectorAll('.js-theme-set').forEach((btn) => {
    const active = btn.dataset.setTheme === next;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  if (announce && typeof showToast === 'function') {
    showToast(isDark ? 'เปลี่ยนเป็นโหมดมืดแล้ว' : 'เปลี่ยนเป็นโหมดสว่างแล้ว', 'info');
  }
}

function initThemeController() {
  const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  applyAppTheme(current, false);
  document.querySelectorAll('.js-theme-set').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.setTheme === 'dark' ? 'dark' : 'light';
      if (document.documentElement.dataset.theme !== target) {
        applyAppTheme(target, true);
      }
    });
  });
}

// ---------------------------------------------------------------------------
// 1. Catalog config
// ---------------------------------------------------------------------------
const SUBJECT_CHIPS = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'physics', label: 'ฟิสิกส์' },
  { id: 'chemistry', label: 'เคมี' },
  { id: 'biology', label: 'ชีววิทยา' },
  { id: 'astronomy', label: 'ดาราศาสตร์' },
  { id: 'math', label: 'คณิตศาสตร์' },
  { id: 'computer', label: 'คอมพิวเตอร์' },
  { id: 'science', label: 'วิทย์รวม (IJSO)' },
  { id: 'mixed', label: 'คณิต + คอม' },
  { id: 'english', label: 'ภาษาอังกฤษ' },
  { id: 'social', label: 'สังคมศึกษา' },
];

const EXAM_LEVEL_LABELS = {
  junior: 'ม.ต้น',
  senior: 'ม.ปลาย',
  alevel: 'A-Level',
  posn: 'สอวน.',
};

// ---------------------------------------------------------------------------
// 2. Application state
// ---------------------------------------------------------------------------
const state = {
  currentView: 'landing',

  // Catalog filters
  searchQuery: '',
  examSubjectFilter: 'all',
  examLevelFilter: 'all',
  examDifficultyFilter: 'all',
  examSortBy: 'recommended',

  // Summaries & E-books
  bookSubjectFilter: 'all',
  bookGradeFilter: 'all',
  bookSearchQuery: '',
  activePreviewBook: null,

  // Auth / profile / bookmarks
  authTab: 'login',
  lastAuthUid: undefined,
  pendingUnsavedResult: null,
  pendingBookmarkItem: null,
  cachedHistory: [],
  bestScoresByExam: new Map(), // examId -> { bestPct, count }
  profileMeta: { gradeLevel: 'ม.6', targetExam: 'A-Level & TGAT/TPAT' },
  bookmarksMap: new Map(),
  bookmarksUnsubscribe: null,
  profileActiveTab: 'stats',
  bookmarkTypeFilter: 'all',

  // Active exam session
  activeExam: null,
  questions: [],
  currentIndex: 0,
  answers: {},
  flaggedQuestions: new Set(),
  eliminatedChoices: {}, // { [questionId]: string[] }
  isExamPaused: false,
  isSubmittingExam: false,
  warned2Min: false,
  warned30Sec: false,
  tabSwitchCount: 0,
  pendingBookmarkLocks: new Set(),
  totalSeconds: 0,
  remainingSeconds: 0,
  elapsedSeconds: 0,
  timerMode: 'countdown', // 'countdown' | 'stopwatch'
  solutionMode: 'after_submit', // 'after_submit' | 'instant'
  checkedQuestions: new Set(), // questionIds checked in instant mode
  questionTimeSpent: {}, // { [questionId]: seconds }
  pendingSetupExamId: null,
  setupTimerMode: 'countdown',
  setupSolMode: 'after_submit',
  timerIntervalId: null,

  // Result solutions filter
  solutionFilter: 'all', // 'all' | 'wrong' | 'unanswered'
  lastCelebrateCorrect: false,
};

// ---------------------------------------------------------------------------
// 3. Small helpers
// ---------------------------------------------------------------------------
function difficultyTone(key) {
  if (key === 'easy') return 'text-emerald-700';
  if (key === 'hard') return 'text-rose-700';
  return 'text-amber-700';
}

function buildExamBookmarkPayload(exam) {
  return {
    itemId: exam.id,
    itemType: 'exam',
    title: exam.title,
    subject: exam.subject,
    gradeLevel: EXAM_LEVEL_LABELS[exam.levelKey] || 'ม.ปลาย',
  };
}

function buildSummaryBookmarkPayload(book) {
  const [subject, grade] = String(book.subjectGradeTag || '').split('•').map((s) => s.trim());
  return {
    itemId: book.id,
    itemType: 'summary',
    title: book.title,
    subject: subject || 'ม.ปลาย',
    gradeLevel: grade || 'ม.4–ม.6',
  };
}

/** ปุ่มบุ๊กมาร์กมุมขวาบนของการ์ด (Outline เมื่อยังไม่บันทึก / Solid #FACC15 + #0284C7 เมื่อบันทึกแล้ว) */
function renderBookmarkButtonHtml(itemId) {
  const saved = state.bookmarksMap.has(itemId);
  return `
    <button type="button" data-bookmark-toggle="${escapeHtml(itemId)}" aria-pressed="${saved}"
      aria-label="${saved ? 'นำออกจากรายการโปรด' : 'บันทึกในรายการโปรด'}" title="${saved ? 'นำออกจากรายการโปรด' : 'บันทึกในรายการโปรด'}"
      class="bookmark-btn ${saved ? 'is-saved' : ''} w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-all duration-150 cursor-pointer">
      <svg class="w-[19px] h-[19px]" viewBox="0 0 24 24" fill="${saved ? '#FACC15' : 'none'}" stroke="${saved ? '#0284C7' : 'currentColor'}" stroke-width="1.9">
        <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
      </svg>
    </button>
  `;
}

function isAnyModalOpen() {
  return ['authModal', 'confirmModal', 'bookPreviewModal', 'pdfReaderModal', 'examSetupModal', 'chatDrawer', 'examPausedOverlay'].some(
    (id) => !document.getElementById(id)?.classList.contains('hidden')
  );
}

const EXAM_DRAFT_STORAGE_KEY = 'punplookloma_active_exam_draft';

function saveExamDraft() {
  if (!state.activeExam || state.activeExam.isMistakePractice || state.currentView !== 'exam') return;
  try {
    sessionStorage.setItem(
      EXAM_DRAFT_STORAGE_KEY,
      JSON.stringify({
        examId: state.activeExam.id,
        examTitle: state.activeExam.title,
        currentIndex: state.currentIndex,
        answers: state.answers,
        flaggedIds: [...state.flaggedQuestions],
        eliminatedChoices: state.eliminatedChoices,
        totalSeconds: state.totalSeconds,
        remainingSeconds: state.remainingSeconds,
        elapsedSeconds: state.elapsedSeconds,
        timerMode: state.timerMode,
        solutionMode: state.solutionMode,
        questionTimeSpent: state.questionTimeSpent,
        savedAt: Date.now(),
      })
    );
  } catch {
    // ignore storage quota errors
  }
}

function clearExamDraft() {
  try {
    sessionStorage.removeItem(EXAM_DRAFT_STORAGE_KEY);
  } catch {
    // ignore
  }
  renderResumeDraftBanner();
}

function readExamDraft() {
  try {
    const raw = sessionStorage.getItem(EXAM_DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.examId || !MOCK_EXAMS.some((e) => e.id === parsed.examId)) return null;
    if (parsed.timerMode !== 'stopwatch' && parsed.remainingSeconds <= 0) return null;
    return parsed;
  } catch {
    return null;
  }
}

function renderResumeDraftBanner() {
  const banner = document.getElementById('resumeDraftBanner');
  const titleEl = document.getElementById('resumeDraftTitle');
  if (!banner || !titleEl) return;
  const draft = readExamDraft();
  if (!draft) {
    banner.classList.add('hidden');
    return;
  }
  const ansCount = Object.keys(draft.answers || {}).length;
  const timeText = draft.timerMode === 'stopwatch'
    ? `จับเวลาไปแล้ว ${formatMMSS(draft.elapsedSeconds || 0)}`
    : `เหลือเวลา ${formatMMSS(draft.remainingSeconds)}`;
  titleEl.textContent = `${draft.examTitle} (ตอบแล้ว ${ansCount} ข้อ • ${timeText})`;
  banner.classList.remove('hidden');
}

function rebuildBestScoresMap(historyList) {
  const map = new Map();
  (historyList || []).forEach((h) => {
    if (!h.examId) return;
    const pct = Number(h.percentage || 0);
    const prev = map.get(h.examId);
    if (!prev) map.set(h.examId, { bestPct: pct, count: 1 });
    else map.set(h.examId, { bestPct: Math.max(prev.bestPct, pct), count: prev.count + 1 });
  });
  state.bestScoresByExam = map;
}

// ---------------------------------------------------------------------------
// 4. View switching
// ---------------------------------------------------------------------------
const VIEW_IDS = {
  landing: 'landingView',
  exam: 'examTakingView',
  result: 'resultView',
  books: 'booksView',
  leaderboard: 'leaderboardView',
  about: 'aboutView',
  profile: 'profileView',
  toolkit: 'toolkitView',
};

function updateNavActiveState(activeNav) {
  document.querySelectorAll('.js-nav-link').forEach((link) => {
    const match = link.dataset.nav === activeNav;
    link.classList.toggle('is-active', match);
    if (match) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function switchView(viewName, activeNav, skipScrollTop = false) {
  state.currentView = viewName;
  Object.entries(VIEW_IDS).forEach(([name, id]) => {
    document.getElementById(id)?.classList.toggle('hidden', name !== viewName);
  });

  // Zen exam mode: ซ่อนเมนู ปุ่มแชท และ footer ระหว่างทำข้อสอบ
  const zen = viewName === 'exam';
  document.getElementById('mainNavbar')?.classList.toggle('hidden', zen);
  document.getElementById('siteFooter')?.classList.toggle('hidden', zen);
  document.getElementById('mobileMenu')?.classList.add('hidden');
  if (typeof setChatZenHidden === 'function') setChatZenHidden(zen);
  closeNavDropdown();

  const navMap = { landing: 'exams', books: 'books', leaderboard: 'leaderboard', about: 'about', profile: 'profile' };
  updateNavActiveState(activeNav || navMap[viewName] || '');

  if (!skipScrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goToExamCatalog(scrollToList = false) {
  stopTimer();
  renderResumeDraftBanner();
  switchView('landing', 'exams', scrollToList);
  if (scrollToList) document.getElementById('examListSection')?.scrollIntoView({ behavior: 'smooth' });
}

// ---------------------------------------------------------------------------
// 5. Landing: search, subject chips & exam list
// ---------------------------------------------------------------------------
function renderSubjectChips() {
  const wrap = document.getElementById('subjectChips');
  if (!wrap) return;
  wrap.innerHTML = SUBJECT_CHIPS.map((s) => `
    <button type="button" data-subject-chip="${s.id}" class="pill ${state.examSubjectFilter === s.id ? 'is-active' : ''}">
      ${escapeHtml(s.label)}
    </button>
  `).join('');
}

function getFilteredExams() {
  const q = state.searchQuery.trim().toLowerCase();
  const list = MOCK_EXAMS.filter((exam) => {
    const matchSubj = state.examSubjectFilter === 'all' || exam.subjectKey === state.examSubjectFilter;
    const matchLevel = state.examLevelFilter === 'all' || exam.levelKey === state.examLevelFilter;
    const matchDiff = state.examDifficultyFilter === 'all' || exam.difficultyKey === state.examDifficultyFilter;
    const matchSearch =
      !q ||
      exam.title.toLowerCase().includes(q) ||
      exam.subject.toLowerCase().includes(q) ||
      exam.description.toLowerCase().includes(q);
    return matchSubj && matchLevel && matchDiff && matchSearch;
  });

  if (state.examSortBy === 'shortest') {
    list.sort((a, b) => a.timeLimitMinutes - b.timeLimitMinutes);
  } else if (state.examSortBy === 'most_questions') {
    list.sort((a, b) => b.questionIds.length - a.questionIds.length);
  } else if (state.examSortBy === 'unattempted') {
    list.sort((a, b) => Number(state.bestScoresByExam.has(a.id)) - Number(state.bestScoresByExam.has(b.id)));
  }
  return list;
}

function renderExamList() {
  const grid = document.getElementById('examListGrid');
  const emptyEl = document.getElementById('examEmptyState');
  if (!grid || !emptyEl) return;

  const exams = getFilteredExams();
  const countEl = document.getElementById('examResultCount');
  if (countEl) countEl.textContent = `${exams.length} ชุด`;

  emptyEl.classList.toggle('hidden', exams.length > 0);
  const emptyDesc = document.getElementById('examEmptyDesc');
  if (emptyDesc) {
    emptyDesc.textContent = 'ลองล้างตัวกรอง หรือพิมพ์คำค้นสั้นลงอีกนิด';
  }

  grid.innerHTML = exams.map((exam, idx) => {
    const best = state.bestScoresByExam.get(exam.id);
    const masteryBadge = best
      ? `<span class="badge bg-emerald-50 text-emerald-700" title="ทำไปแล้ว ${best.count} ครั้ง">✓ สูงสุด ${best.bestPct}%</span>`
      : '';
    const trendingBadge = idx < 3
      ? `<span class="trending-label" title="ชุดข้อสอบยอดนิยม">ยอดนิยม #${idx + 1}</span>`
      : '';

    return `
    <article class="exam-item group">
      <div class="space-y-2.5">
        <div class="flex items-start justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="badge badge-sky">${escapeHtml(exam.subject)}</span>
            <span class="text-slate-500">${escapeHtml(EXAM_LEVEL_LABELS[exam.levelKey] || '')}</span>
            ${trendingBadge}
            ${masteryBadge}
          </div>
          ${renderBookmarkButtonHtml(exam.id)}
        </div>

        <h3 class="font-heading text-[16px] sm:text-[17px] font-semibold text-ink leading-snug">
          ${escapeHtml(exam.title)}
        </h3>

        <p class="text-sm text-slate-600 leading-relaxed line-clamp-2">${escapeHtml(exam.description)}</p>
        <p class="text-xs text-slate-500 pt-0.5">
          ${exam.questionIds.length} ข้อ • เวลา ${exam.timeLimitMinutes} นาที • ระดับ <span class="${difficultyTone(exam.difficultyKey)} font-medium">${escapeHtml(exam.difficulty)}</span>
        </p>
        <div class="flex flex-wrap items-center gap-1 pt-0.5">
          ${window.ItemTags ? window.ItemTags.renderHtml({ title: exam.title, subject: exam.subject, difficulty: exam.difficulty, grade: EXAM_LEVEL_LABELS[exam.levelKey] || '' }, true) : ''}
          ${window.ExamStats ? window.ExamStats.renderBadgesHtml(exam.id, true) : ''}
        </div>
      </div>

      <div class="flex items-center gap-2 pt-1">
        <button type="button" data-start-exam="${exam.id}" class="posn-download-button flex-1">
          ${best ? 'ทำข้อสอบอีกครั้ง' : 'เริ่มทำข้อสอบ'}
        </button>
        <button type="button" data-open-timer="${exam.id}" data-timer-title="${escapeHtml(exam.title)}" data-timer-cat="ข้อสอบจำลอง • ${escapeHtml(exam.subject)}" class="btn btn-ghost !min-h-[38px] !px-2.5 text-xs shrink-0" title="เปิดโหมดจับเวลาแบ่งช่วงข้อสอบนี้">⏱</button>
      </div>
    </article>`;
  }).join('');
}

// ---------------------------------------------------------------------------
// 6. Exam engine (Zen mode)
// ---------------------------------------------------------------------------
function startExam(examId) {
  const exam = MOCK_EXAMS.find((e) => e.id === examId) || MOCK_EXAMS[0];
  openExamSetupModal(exam.id);
}

function openExamSetupModal(examId) {
  const exam = MOCK_EXAMS.find((e) => e.id === examId) || MOCK_EXAMS[0];
  if (!exam) return;
  if (window.ExamStats) window.ExamStats.recordView(exam.id);
  state.pendingSetupExamId = exam.id;
  state.setupTimerMode = 'countdown';
  state.setupSolMode = 'after_submit';

  document.getElementById('examSetupTitle').textContent = exam.title;
  document.getElementById('examSetupMeta').textContent =
    `${exam.subject} • ${exam.questionIds.length} ข้อ • เวลามาตรฐาน ${exam.timeLimitMinutes} นาที`;

  const customInput = document.getElementById('setupCustomMinutes');
  if (customInput) customInput.value = String(exam.timeLimitMinutes);

  syncExamSetupUI();
  document.getElementById('examSetupModal')?.classList.remove('hidden');
  document.getElementById('confirmStartExamBtn')?.focus();
}

function closeExamSetupModal() {
  document.getElementById('examSetupModal')?.classList.add('hidden');
}

function syncExamSetupUI() {
  const isCountdown = state.setupTimerMode === 'countdown';
  document.getElementById('setupCountdownRow')?.classList.toggle('hidden', !isCountdown);
  document.querySelectorAll('.js-setup-timer-mode').forEach((btn) => {
    const active = btn.dataset.setupTimerMode === state.setupTimerMode;
    btn.classList.toggle('btn-primary', active);
    btn.classList.toggle('btn-ghost', !active);
  });
  document.querySelectorAll('.js-setup-sol-mode').forEach((btn) => {
    const active = btn.dataset.setupSolMode === state.setupSolMode;
    btn.classList.toggle('border-2', active);
    btn.classList.toggle('border-[#681F7A]', active);
    btn.classList.toggle('bg-[#F3ECFA]/60', active);
    btn.classList.toggle('border-slate-200', !active);
    btn.classList.toggle('bg-white', !active);
  });
}

function confirmStartExamFromSetup() {
  const exam = MOCK_EXAMS.find((e) => e.id === state.pendingSetupExamId) || MOCK_EXAMS[0];
  if (!exam) return;
  const customMins = Math.max(1, Math.min(300, Number(document.getElementById('setupCustomMinutes')?.value) || exam.timeLimitMinutes));
  const questions = exam.questionIds.map((qid) => QUESTION_BANK[qid]).filter(Boolean);
  closeExamSetupModal();
  startExamSession(exam, questions, null, {
    timerMode: state.setupTimerMode,
    customMinutes: customMins,
    solutionMode: state.setupSolMode,
  });
}

/** เริ่มห้องสอบจากชุดข้อสอบใดก็ได้ (ใช้ทั้งชุดปกติ โหมดซ้อมข้อที่เคยผิด และการกู้คืนร่างเดิม) */
function startExamSession(exam, questions, resumeDraft = null, options = {}) {
  stopTimer();
  closeBookPreviewModal();

  const chosenMinutes = Number(options.customMinutes) || exam.timeLimitMinutes || 15;
  state.timerMode = resumeDraft?.timerMode || options.timerMode || 'countdown';
  state.solutionMode = resumeDraft?.solutionMode || options.solutionMode || 'after_submit';
  state.checkedQuestions = new Set();
  state.questionTimeSpent = resumeDraft?.questionTimeSpent ? { ...resumeDraft.questionTimeSpent } : {};
  state.elapsedSeconds = Number(resumeDraft?.elapsedSeconds) || 0;

  state.activeExam = exam;
  state.questions = questions;
  state.currentIndex = resumeDraft ? Math.min(resumeDraft.currentIndex || 0, questions.length - 1) : 0;
  state.answers = resumeDraft ? { ...(resumeDraft.answers || {}) } : {};
  state.flaggedQuestions = new Set(resumeDraft?.flaggedIds || []);
  state.eliminatedChoices = resumeDraft ? { ...(resumeDraft.eliminatedChoices || {}) } : {};
  state.isExamPaused = false;
  state.isSubmittingExam = false;
  state.tabSwitchCount = 0;
  state.totalSeconds = Number(resumeDraft?.totalSeconds) > 0
    ? Number(resumeDraft.totalSeconds)
    : chosenMinutes * 60;
  state.remainingSeconds = resumeDraft?.remainingSeconds
    ? Math.min(state.totalSeconds, Math.max(5, Number(resumeDraft.remainingSeconds)))
    : state.totalSeconds;
  state.warned2Min = state.timerMode === 'stopwatch' || state.remainingSeconds <= 120;
  state.warned30Sec = state.timerMode === 'stopwatch' || state.remainingSeconds <= 30;

  document.getElementById('examPausedOverlay')?.classList.add('hidden');
  document.getElementById('activeExamTitle').textContent = exam.title;
  document.getElementById('mistakePracticeTag')?.classList.toggle('hidden', !exam.isMistakePractice);
  setMobileNavDrawer(false);

  updateTimerUI();
  renderActiveQuestion();
  renderQuestionNavigator();
  updateProgressUI();
  switchView('exam');
  saveExamDraft();
  startCountdownInterval();
}

function startCountdownInterval() {
  stopTimer();
  state.timerIntervalId = setInterval(() => {
    if (state.isExamPaused) return;

    // เก็บเวลาที่ใช้ในข้อปัจจุบันทุกวินาที
    const activeQ = state.questions[state.currentIndex];
    if (activeQ) {
      state.questionTimeSpent[activeQ.id] = (state.questionTimeSpent[activeQ.id] || 0) + 1;
      const qTimeEl = document.getElementById('questionTimeBadge');
      if (qTimeEl) qTimeEl.textContent = `⏱ ${formatMMSS(state.questionTimeSpent[activeQ.id])}`;
    }

    state.elapsedSeconds += 1;

    if (state.timerMode === 'stopwatch') {
      updateTimerUI();
      if (state.elapsedSeconds % 5 === 0) saveExamDraft();
      return;
    }

    state.remainingSeconds -= 1;
    updateTimerUI();
    if (state.remainingSeconds % 5 === 0) saveExamDraft();

    // แจ้งเตือนเมื่อเหลือเวลา 2 นาทีสุดท้าย (เตือนครั้งเดียวไม่รบกวนซ้ำ)
    if (!state.warned2Min && state.remainingSeconds === 120) {
      state.warned2Min = true;
      const unanswered = state.questions.length - Object.keys(state.answers).length;
      showToast(
        unanswered > 0
          ? `เหลือเวลาอีก 2 นาทีสุดท้าย (ยังไม่ได้ตอบ ${unanswered} ข้อ)`
          : 'เหลือเวลาอีก 2 นาทีสุดท้าย ตรวจทานคำตอบได้เลย',
        'warn'
      );
      if (document.hidden && typeof sendDesktopNotification === 'function') {
        sendDesktopNotification('เหลือเวลาสอบอีก 2 นาที', 'กลับมาตรวจทานและส่งกระดาษคำตอบของคุณ');
      }
    }

    // แจ้งเตือนเมื่อเหลือเวลา 30 วินาทีสุดท้าย
    if (!state.warned30Sec && state.remainingSeconds === 30) {
      state.warned30Sec = true;
      showToast('เหลือเวลา 30 วินาทีสุดท้าย! ระบบจะส่งคำตอบอัตโนมัติเมื่อหมดเวลา', 'warn');
    }

    if (state.remainingSeconds <= 0) {
      stopTimer();
      showToast('หมดเวลาแล้ว ระบบส่งคำตอบให้อัตโนมัติ', 'warn');
      finalizeExam();
    }
  }, 1000);
}

function setExamPaused(paused) {
  if (state.currentView !== 'exam') return;
  state.isExamPaused = Boolean(paused);
  document.getElementById('examPausedOverlay')?.classList.toggle('hidden', !state.isExamPaused);
  if (state.isExamPaused) {
    saveExamDraft();
    document.getElementById('resumeExamBtn')?.focus();
  }
}

function stopTimer() {
  if (state.timerIntervalId) {
    clearInterval(state.timerIntervalId);
    state.timerIntervalId = null;
  }
}

function updateTimerUI() {
  const display = document.getElementById('countdownDisplay');
  const box = document.getElementById('timerBox');
  if (!display || !box) return;

  box.classList.remove('timer-warn', 'timer-urgent');
  if (state.timerMode === 'stopwatch') {
    display.textContent = formatMMSS(state.elapsedSeconds);
    return;
  }

  display.textContent = formatMMSS(state.remainingSeconds);
  // เวลาปกติให้ดูสงบ ๆ ไม่เร่ง — เปลี่ยนเป็นโทนอุ่นเฉพาะช่วง 2 นาทีสุดท้าย
  if (state.remainingSeconds <= 30) box.classList.add('timer-urgent');
  else if (state.remainingSeconds <= 120) box.classList.add('timer-warn');
}

function updateProgressUI() {
  const total = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const flagged = state.flaggedQuestions.size;
  const pct = total ? Math.round((answered / total) * 100) : 0;

  document.getElementById('examProgressText').textContent =
    `ตอบแล้ว ${answered}/${total}` + (flagged ? ` • ติดธง ${flagged}` : '');
  document.getElementById('examProgressBar').style.width = `${pct}%`;
  document.getElementById('answeredCountLabel').textContent = String(answered);
  document.getElementById('unansweredCountLabel').textContent = String(total - answered);

  const flagWrap = document.getElementById('flaggedCountWrap');
  const flagLbl = document.getElementById('flaggedCountLabel');
  if (flagWrap && flagLbl) {
    flagLbl.textContent = String(flagged);
    flagWrap.classList.toggle('hidden', flagged === 0);
  }

  const mobileSummary = document.getElementById('mobileNavSummary');
  if (mobileSummary) {
    mobileSummary.textContent =
      `ข้อ ${state.currentIndex + 1}/${total} • ตอบแล้ว ${answered}` + (flagged ? ` • ธง ${flagged}` : '');
  }
}

function renderActiveQuestion() {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  const total = state.questions.length;
  const selected = state.answers[q.id] || null;
  const isFlagged = state.flaggedQuestions.has(q.id);
  const eliminated = new Set(state.eliminatedChoices[q.id] || []);

  document.getElementById('questionNumberBadge').textContent = `ข้อ ${state.currentIndex + 1} จาก ${total}`;
  document.getElementById('questionSubjectBadge').textContent = q.subject;
  document.getElementById('questionTopicText').textContent = q.topic || '';
  document.getElementById('questionPromptText').textContent = q.prompt;

  const qTimeEl = document.getElementById('questionTimeBadge');
  if (qTimeEl) qTimeEl.textContent = `⏱ ${formatMMSS(state.questionTimeSpent[q.id] || 0)}`;

  const isRevealed = state.solutionMode === 'instant' && state.checkedQuestions.has(q.id);

  const flagBtn = document.getElementById('flagQuestionBtn');
  const flagLbl = document.getElementById('flagQuestionLabel');
  if (flagBtn && flagLbl) {
    flagBtn.classList.toggle('is-flagged', isFlagged);
    flagBtn.setAttribute('aria-pressed', String(isFlagged));
    flagLbl.textContent = isFlagged ? 'ติดธงแล้ว' : 'ติดธงทบทวน';
  }

  const codeEl = document.getElementById('questionCodeBlock');
  codeEl.textContent = q.code || '';
  codeEl.classList.toggle('hidden', !q.code);

  document.getElementById('choicesContainer').innerHTML = q.choices.map((c, i) => {
    const checked = selected === c.key;
    const isElim = eliminated.has(c.key) && !checked;
    let revealCls = '';
    if (isRevealed) {
      if (c.key === q.correctKey) revealCls = '!border-emerald-400 !bg-emerald-50/70';
      else if (checked) revealCls = '!border-rose-400 !bg-rose-50/70';
    }
    return `
      <div data-choice-row="${c.key}" class="choice-option ${checked ? 'is-selected' : ''} ${isElim ? 'is-eliminated' : ''} ${revealCls} flex items-center gap-3 sm:gap-4 min-h-[56px] px-4 py-2.5 rounded-xl border border-slate-200 bg-white">
        <label class="flex items-center gap-3.5 flex-1 min-w-0 cursor-pointer py-0.5">
          <input type="radio" name="activeQuestionChoice" value="${c.key}" ${checked ? 'checked' : ''} class="sr-only" />
          <span class="choice-key w-9 h-9 rounded-lg font-heading font-semibold text-sm flex items-center justify-center shrink-0">${c.key}</span>
          <span class="choice-text text-[15px] sm:text-base text-ink leading-relaxed flex-1">${escapeHtml(c.text)}</span>
        </label>
        <kbd class="hidden lg:inline-flex text-[11px] text-slate-400 font-sans">${i + 1}</kbd>
        <button type="button" data-eliminate-choice="${c.key}" title="${isElim ? 'ยกเลิกการตัดช้อยส์' : 'ตัดช้อยส์นี้ทิ้ง (คลิกขวาได้)'}"
          aria-label="${isElim ? 'ยกเลิกการตัดช้อยส์' : 'ตัดช้อยส์'} ${c.key}"
          class="w-8 h-8 rounded-md flex items-center justify-center text-xs ${isElim ? 'bg-slate-200 text-slate-700 font-semibold' : 'text-slate-300 hover:text-slate-600 hover:bg-slate-100'} transition cursor-pointer shrink-0">
          ✕
        </button>
      </div>
    `;
  }).join('');

  // แสดงแถบตรวจคำตอบทันทีและกล่องเฉลยละเอียดเมื่ออยู่ในโหมดฝึกซ้อม (Instant Solution)
  const checkBar = document.getElementById('instantCheckBar');
  const solBox = document.getElementById('instantSolutionBox');
  if (checkBar && solBox) {
    const isInstant = state.solutionMode === 'instant';
    checkBar.classList.toggle('hidden', !isInstant);
    if (isInstant && isRevealed) {
      const isRight = selected === q.correctKey;
      const stepsHtml = (q.explanation || []).map((line) => `<p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(line)}</p>`).join('');
      solBox.className = `mt-4 rounded-lg border p-4 sm:p-5 space-y-2 ${isRight ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/60 border-rose-200'}`;
      solBox.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <p class="font-heading text-sm font-semibold ${isRight ? 'text-emerald-800' : 'text-rose-800'}">
            ${isRight ? '✓ ตอบถูกต้อง!' : `✕ ยังไม่ถูก (เฉลยคือข้อ ${escapeHtml(q.correctKey)})`}
          </p>
          <span class="text-xs text-slate-500">ใช้เวลา ${formatThaiDuration(state.questionTimeSpent[q.id] || 0)}</span>
        </div>
        <div class="space-y-1 pt-1 border-t border-slate-200/70">
          <p class="font-heading text-xs font-semibold text-[#681F7A]">เฉลยละเอียดทีละขั้นตอน</p>
          ${stepsHtml}
        </div>
      `;
    } else {
      solBox.classList.add('hidden');
      solBox.innerHTML = '';
    }
  }

  document.getElementById('prevQuestionBtn').disabled = state.currentIndex === 0;
  document.getElementById('nextQuestionBtn').textContent =
    state.currentIndex === total - 1 ? 'ตรวจทานแล้วส่ง' : 'ข้อถัดไป';
  document.getElementById('clearAnswerBtn').classList.toggle('invisible', !selected);
}

function checkActiveQuestionNow() {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  if (!state.answers[q.id]) {
    showToast('กรุณาเลือกคำตอบก่อนกดตรวจข้อนี้', 'warn');
    return;
  }
  state.checkedQuestions.add(q.id);
  renderActiveQuestion();
}

function selectAnswer(key) {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  state.answers[q.id] = key;
  // หากเคยตัดช้อยส์นี้ไว้ ให้ปลดการตัดช้อยส์ออกอัตโนมัติ
  if (state.eliminatedChoices[q.id]) {
    state.eliminatedChoices[q.id] = state.eliminatedChoices[q.id].filter((k) => k !== key);
  }
  renderActiveQuestion();
  renderQuestionNavigator();
  updateProgressUI();
  saveExamDraft();
}

function toggleFlagActiveQuestion() {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  if (state.flaggedQuestions.has(q.id)) state.flaggedQuestions.delete(q.id);
  else state.flaggedQuestions.add(q.id);
  renderActiveQuestion();
  renderQuestionNavigator();
  updateProgressUI();
  saveExamDraft();
}

function toggleEliminateChoice(choiceKey) {
  const q = state.questions[state.currentIndex];
  if (!q) return;
  const cur = new Set(state.eliminatedChoices[q.id] || []);
  if (cur.has(choiceKey)) {
    cur.delete(choiceKey);
  } else {
    cur.add(choiceKey);
    if (state.answers[q.id] === choiceKey) delete state.answers[q.id];
  }
  state.eliminatedChoices[q.id] = [...cur];
  renderActiveQuestion();
  renderQuestionNavigator();
  updateProgressUI();
  saveExamDraft();
}

function goToQuestion(index) {
  if (index < 0 || index >= state.questions.length) return;
  state.currentIndex = index;
  renderActiveQuestion();
  renderQuestionNavigator();
  updateProgressUI();
  saveExamDraft();
}

function goToNextQuestion() {
  if (state.currentIndex < state.questions.length - 1) goToQuestion(state.currentIndex + 1);
  else openSubmitConfirmation();
}

function renderQuestionNavigator() {
  const html = state.questions.map((q, idx) => {
    const current = idx === state.currentIndex;
    const answered = Boolean(state.answers[q.id]);
    const flagged = state.flaggedQuestions.has(q.id);
    return `
      <button type="button" data-jump-index="${idx}" aria-label="ไปข้อ ${idx + 1}${answered ? ' (ตอบแล้ว)' : ''}${flagged ? ' (ติดธงทบทวน)' : ''}"
        class="nav-cell ${answered ? 'is-answered' : ''} ${current ? 'is-current' : ''} ${flagged ? 'is-flagged' : ''}">${idx + 1}</button>
    `;
  }).join('');

  ['questionNavGrid', 'questionNavGridMobile'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  });
}

function setMobileNavDrawer(open) {
  document.getElementById('mobileNavDrawer')?.classList.toggle('hidden', !open);
  const toggle = document.getElementById('mobileNavToggle');
  if (toggle) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'ซ่อน' : 'ดูทุกข้อ';
  }
}

/** คีย์ลัดในห้องสอบ: 1–4 หรือ A–D เลือกคำตอบ, ← → เปลี่ยนข้อ */
function handleExamKeydown(e) {
  if (state.currentView !== 'exam' || isAnyModalOpen()) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = e.target.tagName;
  if (tag === 'TEXTAREA' || tag === 'SELECT' || (tag === 'INPUT' && e.target.type !== 'radio')) return;

  const keyMap = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
  const k = e.key.toLowerCase();

  if (k in keyMap) {
    const choice = state.questions[state.currentIndex]?.choices[keyMap[k]];
    if (choice) {
      e.preventDefault();
      selectAnswer(choice.key);
    }
  } else if (k === 'f') {
    e.preventDefault();
    toggleFlagActiveQuestion();
  } else if (k === 'p') {
    e.preventDefault();
    setExamPaused(true);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    if (state.currentIndex < state.questions.length - 1) goToQuestion(state.currentIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goToQuestion(state.currentIndex - 1);
  }
}

// ---------------------------------------------------------------------------
// 7. Submit, results & solutions
// ---------------------------------------------------------------------------
function openSubmitConfirmation() {
  const total = state.questions.length;
  const answered = Object.keys(state.answers).length;
  const left = total - answered;
  const flagged = state.flaggedQuestions.size;

  let msg = left > 0
    ? `ยังเหลืออีก ${left} ข้อที่ยังไม่ได้ตอบ`
    : `ตอบครบทั้ง ${total} ข้อแล้ว`;
  if (flagged > 0) {
    msg += ` (และมีข้อที่ติดธงรอทบทวนไว้ ${flagged} ข้อ)`;
  }
  msg += left > 0 ? ' ต้องการส่งคำตอบเลยไหม?' : ' ส่งเลยแล้วไปดูเฉลยละเอียดกัน!';

  document.getElementById('confirmModalMessage').textContent = msg;
  document.getElementById('confirmModal').classList.remove('hidden');
  document.getElementById('confirmSubmitBtn')?.focus();
}

function scoreCurrentSession() {
  let correct = 0;
  let wrong = 0;
  let unanswered = 0;
  state.questions.forEach((q) => {
    const a = state.answers[q.id];
    if (!a) unanswered += 1;
    else if (a === q.correctKey) correct += 1;
    else wrong += 1;
  });
  const total = state.questions.length;
  return { correct, wrong, unanswered, total, percent: total ? Math.round((correct / total) * 100) : 0 };
}

function renderResultSummary({ title, correct, wrong, unanswered, total, percent, spentSec, feedback, modeLabel }) {
  document.getElementById('resultModeLabel').textContent = modeLabel;
  document.getElementById('resultExamTitle').textContent = title;
  document.getElementById('resultScoreDisplay').textContent = `${correct}/${total}`;
  document.getElementById('resultPercentDisplay').textContent = `${percent}%`;
  document.getElementById('resultFeedbackText').textContent = feedback;
  document.getElementById('statCorrect').textContent = String(correct);
  document.getElementById('statWrong').textContent = String(wrong);
  document.getElementById('statUnanswered').textContent = String(unanswered);
  document.getElementById('statTimeSpent').textContent = formatThaiDuration(spentSec);
}

function resetResultBanners() {
  ['resultGuestAuthBanner', 'resultSavedStatusBanner', 'resultMistakeBanner'].forEach((id) =>
    document.getElementById(id)?.classList.add('hidden')
  );
}

function finalizeExam() {
  if (state.isSubmittingExam || !state.activeExam) return;
  state.isSubmittingExam = true;

  stopTimer();
  clearExamDraft();
  document.getElementById('confirmModal').classList.add('hidden');
  document.getElementById('examPausedOverlay')?.classList.add('hidden');
  state.isExamPaused = false;
  setMobileNavDrawer(false);

  const exam = state.activeExam;
  const s = scoreCurrentSession();
  const spentSec = state.timerMode === 'stopwatch'
    ? Math.max(1, state.elapsedSeconds)
    : Math.max(1, state.totalSeconds - state.remainingSeconds);

  if (window.ExamStats && exam && !exam.isMistakePractice && exam.id) {
    window.ExamStats.recordCompletion(exam.id, { timeSpentSec: spentSec });
  }

  let feedback = 'แม่นมาก พื้นฐานแน่นพร้อมลงสนามจริงแล้ว ลองชุดที่ยากขึ้นดูไหม';
  if (s.percent < 50) feedback = 'ไม่เป็นไรนะ ค่อย ๆ อ่านเฉลยด้านล่างทีละข้อ แล้วกลับมาลองใหม่ รอบหน้าดีขึ้นแน่นอน';
  else if (s.percent < 80) feedback = 'ทำได้ดีเลย เหลืออีกไม่กี่จุด ดูเฉลยข้อที่พลาดแล้วเก็บเทคนิคไว้ใช้รอบหน้า';
  if (exam.isMistakePractice) {
    feedback = s.correct > 0
      ? `แก้ตัวได้ ${s.correct} ข้อ ข้อพวกนี้ย้ายไปอยู่ในกลุ่ม "แก้ตัวสำเร็จแล้ว" เรียบร้อย`
      : 'ข้อพวกนี้ยังดื้ออยู่ ลองอ่านเฉลยช้า ๆ อีกรอบ แล้วค่อยกลับมาซ้อมใหม่';
  }

  renderResultSummary({
    ...s,
    title: exam.title,
    spentSec,
    feedback,
    modeLabel: exam.isMistakePractice ? 'ผลการซ้อมข้อที่เคยผิด' : 'ผลการสอบ',
  });

  document.getElementById('retryExamBtn').textContent = exam.isMistakePractice ? 'ซ้อมข้อที่เหลืออีกรอบ' : 'ทำชุดนี้อีกครั้ง';
  resetResultBanners();
  state.solutionFilter = 'all';
  state.lastCelebrateCorrect = Boolean(exam.isMistakePractice);
  syncSolutionFilterButtons();
  renderSolutions(state.questions, state.answers, { celebrateCorrect: state.lastCelebrateCorrect });
  switchView('result');

  const result = {
    exam,
    questions: state.questions,
    answers: { ...state.answers },
    attemptPayload: {
      examId: exam.id,
      examTitle: exam.title,
      subject: exam.subject,
      score: s.correct,
      totalQuestions: s.total,
      percentage: s.percent,
      timeSpentSeconds: spentSec,
      answers: { ...state.answers },
    },
  };
  if (typeof pushAppNotification === 'function') {
    pushAppNotification({
      title: `ส่งข้อสอบ "${exam.title}" เรียบร้อย (${s.correct}/${s.total} • ${s.percent}%)`,
      body: s.wrong > 0 ? `มีข้อที่ตอบผิด ${s.wrong} ข้อ แวะไปทบทวนในคลังข้อที่เคยผิดได้นะ` : 'ตอบถูกหมดทุกข้อที่ทำ ยอดเยี่ยมมาก!',
      category: 'exam',
      actionTarget: s.wrong > 0 ? 'mistakes' : 'stats',
      actionLabel: s.wrong > 0 ? 'ทบทวนข้อที่ผิด' : 'ดูสถิติคะแนน',
    });
  }

  persistExamResult(result);
}

/**
 * บันทึกผลหลังส่งข้อสอบ: ประวัติคะแนน → ข้อที่ผิด → Streak → กระดานอันดับ
 * ถ้ายังไม่ล็อกอินจะเก็บผลไว้ก่อน แล้วบันทึกให้อัตโนมัติหลังเข้าสู่ระบบ
 */
async function persistExamResult(result) {
  const user = PunPlookFirebase.getCurrentUser();
  if (!user) {
    state.pendingUnsavedResult = result;
    document.getElementById('resultGuestAuthBanner')?.classList.remove('hidden');
    return;
  }
  state.pendingUnsavedResult = null;
  document.getElementById('resultGuestAuthBanner')?.classList.add('hidden');

  const answeredCount = Object.keys(result.answers).length;

  if (result.exam.isMistakePractice) {
    const { masteredIds, stillWrong } = await processMistakePracticeResults(result.questions, result.answers);
    showMistakeBanner(
      masteredIds.size
        ? `แก้ตัวสำเร็จ ${masteredIds.size} ข้อ${stillWrong ? ` • ยังเหลืออีก ${stillWrong} ข้อให้ซ้อมต่อ` : ' เคลียร์หมดแล้ว!'}`
        : `ยังไม่ผ่าน ${stillWrong} ข้อ ไม่เป็นไร ค่อย ๆ ไล่ทีละข้อในคลังได้`
    );
    if (masteredIds.size) showToast('แก้ตัวสำเร็จ! เข้าใจข้อนี้แล้ว', 'celebrate');
    await recordPracticeProgress(answeredCount);
    return;
  }

  const res = await PunPlookFirebase.saveExamAttempt(result.attemptPayload);
  if (res.ok) {
    document.getElementById('resultSavedText').textContent = 'บันทึกคะแนนชุดนี้ลงโปรไฟล์แล้ว';
    document.getElementById('resultSavedStatusBanner')?.classList.remove('hidden');
    const history = await PunPlookFirebase.fetchExamHistory();
    state.cachedHistory = history;
    rebuildBestScoresMap(history);
    renderExamList();
  }

  const missed = await logExamMistakes(result.exam, result.questions, result.answers);
  if (missed > 0) showMistakeBanner(`เก็บข้อที่พลาด ${missed} ข้อไว้ในคลังข้อที่เคยผิดแล้ว ว่าง ๆ กลับมาแก้ตัวได้`);

  await recordPracticeProgress(answeredCount);
  await syncLeaderboardEntry();
}

function showMistakeBanner(text) {
  document.getElementById('resultMistakeText').textContent = text;
  document.getElementById('resultMistakeBanner')?.classList.remove('hidden');
}

function syncSolutionFilterButtons() {
  document.querySelectorAll('.js-sol-filter').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.solFilter === state.solutionFilter);
  });
}

function renderSolutions(questions, answers, { celebrateCorrect = false } = {}) {
  const container = document.getElementById('solutionsListContainer');
  const entries = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      const userAns = answers[q.id] || null;
      if (state.solutionFilter === 'wrong') return Boolean(userAns && userAns !== q.correctKey);
      if (state.solutionFilter === 'unanswered') return !userAns || state.flaggedQuestions.has(q.id);
      return true;
    });

  if (!entries.length) {
    container.innerHTML = `
      <div class="card px-6 py-10 text-center text-sm text-slate-500">
        ไม่มีข้อที่ตรงกับตัวกรองนี้ ลองสลับกลับไปดู "ทุกข้อ" ได้เลย
      </div>`;
    return;
  }

  container.innerHTML = entries.map(({ q, idx }) => {
    const userAns = answers[q.id] || null;
    const isCorrect = userAns === q.correctKey;
    const wasFlagged = state.flaggedQuestions.has(q.id);

    let status = '<span class="badge bg-slate-100 text-slate-600">ไม่ได้ตอบ</span>';
    if (userAns && isCorrect) {
      status = celebrateCorrect
        ? '<span class="badge bg-emerald-50 text-emerald-700">แก้ตัวสำเร็จ! เข้าใจข้อนี้แล้ว</span>'
        : '<span class="badge bg-emerald-50 text-emerald-700">ถูก</span>';
    } else if (userAns) {
      status = '<span class="badge bg-rose-50 text-rose-700">ผิด</span>';
    }
    if (wasFlagged) {
      status = `<span class="badge bg-amber-50 text-amber-800 mr-1">ติดธง</span>${status}`;
    }

    const choices = q.choices.map((c) => {
      const right = c.key === q.correctKey;
      const picked = c.key === userAns;
      let row = 'border-slate-200/80 text-slate-700';
      let note = '';
      if (right) {
        row = 'border-emerald-300 bg-emerald-50/60 text-emerald-950';
        note = '<span class="ml-auto text-xs text-emerald-700 shrink-0">คำตอบที่ถูก</span>';
      } else if (picked) {
        row = 'border-rose-300 bg-rose-50/60 text-rose-950';
        note = '<span class="ml-auto text-xs text-rose-700 shrink-0">ที่เลือกไว้</span>';
      }
      return `
        <div class="flex items-center gap-3 px-3.5 py-2.5 rounded-lg border text-sm ${row}">
          <span class="font-heading font-semibold w-5 shrink-0">${c.key}</span>
          <span class="leading-relaxed">${escapeHtml(c.text)}</span>
          ${note}
        </div>`;
    }).join('');

    const code = q.code
      ? `<pre class="code-block bg-slate-900 text-sky-100 text-sm p-4 rounded-lg overflow-x-auto leading-relaxed">${escapeHtml(q.code)}</pre>`
      : '';
    const steps = (q.explanation || []).map((line) => `<p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(line)}</p>`).join('');

    const qSec = state.questionTimeSpent[q.id] || 0;
    const qTimeTag = qSec > 0 ? `<span class="text-xs text-slate-400 ml-2">⏱ ${formatThaiDuration(qSec)}</span>` : '';

    return `
      <article class="card p-5 sm:p-7 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="text-sm text-slate-500"><span class="font-heading font-semibold text-ink">ข้อ ${idx + 1}</span> • ${escapeHtml(q.subject)}${q.topic ? ` • ${escapeHtml(q.topic)}` : ''}${qTimeTag}</p>
          ${status}
        </div>
        <p class="text-base text-ink leading-relaxed whitespace-pre-line">${escapeHtml(q.prompt)}</p>
        ${code}
        <div class="grid sm:grid-cols-2 gap-2">${choices}</div>
        <div class="rounded-lg bg-[#F8FAFC] border border-slate-200/80 p-4 sm:p-5 space-y-1.5">
          <p class="font-heading text-sm font-semibold text-[#0284C7] mb-1">เฉลยละเอียด</p>
          ${steps}
        </div>
      </article>`;
  }).join('');
}

/** เปิดดูเฉลยย้อนหลังจากประวัติ โดยไม่บันทึกซ้ำ */
function openHistoryReview(item) {
  const exam = MOCK_EXAMS.find((e) => e.id === item?.examId);
  if (!item || !exam) return;

  state.activeExam = exam;
  state.questions = exam.questionIds.map((qid) => QUESTION_BANK[qid]).filter(Boolean);
  state.answers = { ...(item.answers || {}) };
  state.questionTimeSpent = {};

  const s = scoreCurrentSession();
  renderResultSummary({
    ...s,
    correct: item.score,
    percent: item.percentage,
    title: exam.title,
    spentSec: item.timeSpentSeconds || 0,
    feedback: `ผลย้อนหลังเมื่อ ${formatThaiDate(item.completedAtISO, true)} ลองไล่เฉลยอีกรอบดูนะ`,
    modeLabel: 'ดูเฉลยย้อนหลัง',
  });
  document.getElementById('retryExamBtn').textContent = 'ทำชุดนี้อีกครั้ง';
  resetResultBanners();
  state.flaggedQuestions = new Set();
  state.solutionFilter = 'all';
  state.lastCelebrateCorrect = false;
  syncSolutionFilterButtons();
  renderSolutions(state.questions, state.answers);
  switchView('result');
}

// ---------------------------------------------------------------------------
// 8. Summaries & E-books
// ---------------------------------------------------------------------------
function renderBookFilters() {
  const subj = document.getElementById('bookSubjectPills');
  const grade = document.getElementById('bookGradeToggle');
  if (!subj || !grade) return;

  subj.innerHTML = BOOK_SUBJECT_FILTERS.map((s) => `
    <button type="button" data-book-subj="${s.id}" class="pill ${state.bookSubjectFilter === s.id ? 'is-active' : ''}">${escapeHtml(s.label)}</button>
  `).join('');

  grade.innerHTML = BOOK_GRADE_FILTERS.map((g) => `
    <button type="button" data-book-grade="${g.id}" class="seg-btn ${state.bookGradeFilter === g.id ? 'is-active' : ''}">${escapeHtml(g.label)}</button>
  `).join('');
}

function renderBooksGrid() {
  const grid = document.getElementById('booksCardsGrid');
  const emptyEl = document.getElementById('booksEmptyState');
  if (!grid || !emptyEl) return;

  const q = state.bookSearchQuery.trim().toLowerCase();
  const books = STUDY_RESOURCES.filter((b) => {
    const matchSubj = state.bookSubjectFilter === 'all' || b.subjectId === state.bookSubjectFilter;
    const matchGrade = state.bookGradeFilter === 'all' || b.grades.includes(state.bookGradeFilter);
    const matchQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q) ||
      b.subjectGradeTag.toLowerCase().includes(q) ||
      b.chapters.some((c) => c.toLowerCase().includes(q));
    return matchSubj && matchGrade && matchQuery;
  });

  const countEl = document.getElementById('booksResultCount');
  if (countEl) countEl.textContent = `${books.length} จาก ${STUDY_RESOURCES.length} รายการ`;
  emptyEl.classList.toggle('hidden', books.length > 0);

  grid.innerHTML = books.map((b) => {
    const [subject, gradeTag] = b.subjectGradeTag.split('•').map((s) => s.trim());
    return `
      <article class="card card-lift group p-5 sm:p-6 flex flex-col gap-4">
        <div class="flex items-start justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="badge badge-sky">${escapeHtml(b.typeBadge)}</span>
            <span class="text-slate-500">${escapeHtml(subject)}${gradeTag ? ` • ${escapeHtml(gradeTag)}` : ''}</span>
          </div>
          ${renderBookmarkButtonHtml(b.id)}
        </div>
        <div class="space-y-2 flex-1">
          <h3 class="font-heading text-lg font-semibold text-ink leading-snug">${escapeHtml(b.title)}</h3>
          <p class="text-sm text-slate-600 leading-relaxed line-clamp-2">${escapeHtml(b.description)}</p>
        </div>
        <p class="text-sm text-slate-500">${escapeHtml(b.metaInfo)}</p>
        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-preview-book="${b.id}" class="btn btn-primary">อ่านออนไลน์</button>
          <button type="button" data-download-book="${b.id}" class="btn btn-accent">ดาวน์โหลด PDF</button>
        </div>
      </article>`;
  }).join('');
}

function openBookPreviewModal(bookId) {
  const book = STUDY_RESOURCES.find((b) => b.id === bookId);
  if (!book) return;
  state.activePreviewBook = book;

  document.getElementById('modalBookTypeBadge').textContent = book.typeBadge;
  document.getElementById('modalBookSubjectTag').textContent = book.subjectGradeTag;
  document.getElementById('modalBookTitle').textContent = book.title;
  document.getElementById('modalBookMeta').textContent = book.metaInfo;
  document.getElementById('modalBookDesc').textContent = book.description;
  document.getElementById('modalBookChapters').innerHTML = book.chapters
    .map((ch) => `<li class="py-2.5 first:pt-0 last:pb-0">${escapeHtml(ch)}</li>`)
    .join('');
  document.getElementById('modalBookNotes').innerHTML = book.keyNotes
    .map((n) => `<p class="leading-relaxed">${escapeHtml(n)}</p>`)
    .join('');
  syncModalBookBookmarkUI();
  document.getElementById('bookPreviewModal').classList.remove('hidden');
}

function syncModalBookBookmarkUI() {
  const book = state.activePreviewBook;
  const icon = document.getElementById('modalBookmarkBookIcon');
  const label = document.getElementById('modalBookmarkBookLabel');
  if (!book || !icon || !label) return;
  const saved = state.bookmarksMap.has(book.id);
  icon.setAttribute('fill', saved ? '#FACC15' : 'none');
  icon.setAttribute('stroke', saved ? '#0284C7' : 'currentColor');
  label.textContent = saved ? 'บันทึกไว้แล้ว' : 'บันทึกชีทนี้';
}

function closeBookPreviewModal() {
  document.getElementById('bookPreviewModal')?.classList.add('hidden');
}

/** เปิดหน้าพิมพ์ที่จัดรูปแบบภาษาไทยไว้แล้ว ให้กด "บันทึกเป็น PDF" จากเบราว์เซอร์ได้เลย */
function triggerBookPrintableDownload(bookId) {
  const book = STUDY_RESOURCES.find((b) => b.id === bookId);
  if (!book) return;
  const win = window.open('', '_blank', 'width=860,height=720');
  if (!win) {
    showToast('เบราว์เซอร์บล็อกหน้าต่างใหม่อยู่ ลองอนุญาต pop-up ก่อนนะ', 'info');
    return;
  }

  win.document.write(`<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(book.title)} — PunPlookLoma</title>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600&family=Prompt:wght@600&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'IBM Plex Sans Thai', sans-serif; color: #0F172A; padding: 40px; line-height: 1.7; max-width: 760px; margin: 0 auto; }
    h1, h2 { font-family: 'Prompt', sans-serif; font-weight: 600; }
    .tag { color: #0284C7; font-size: 13px; }
    .box { background: #F8FAFC; border: 1px solid #E2E8F0; border-left: 3px solid #0284C7; border-radius: 10px; padding: 16px 20px; margin-top: 16px; }
    footer { margin-top: 32px; font-size: 12px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 12px; }
  </style>
</head>
<body>
  <p class="tag">${escapeHtml(book.typeBadge)} • ${escapeHtml(book.subjectGradeTag)}</p>
  <h1>${escapeHtml(book.title)}</h1>
  <p>${escapeHtml(book.description)}</p>
  <h2>เนื้อหาในเล่ม</h2>
  <ul>${book.chapters.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
  <div class="box">
    <h2>สูตรและประเด็นสำคัญ</h2>
    ${book.keyNotes.map((n) => `<p>${escapeHtml(n)}</p>`).join('')}
  </div>
  <footer>PunPlookLoma • พัฒนาโดย ดุลยปัญญ์ กรณฑ์แสง | ติดต่อ 096-149-1425</footer>
  <script>window.onload = () => setTimeout(() => window.print(), 250);<\/script>
</body>
</html>`);
  win.document.close();
}

// ---------------------------------------------------------------------------
// 9. Auth UI
// ---------------------------------------------------------------------------
function renderAuthNavbarUI(user) {
  document.getElementById('navOpenAuthBtn')?.classList.toggle('hidden', Boolean(user));
  document.getElementById('navUserMenu')?.classList.toggle('hidden', !user);
  document.getElementById('mobileOpenAuthBtn')?.classList.toggle('hidden', Boolean(user));
  document.getElementById('mobileUserMenu')?.classList.toggle('hidden', !user);

  const greeting = document.getElementById('landingGreeting');
  if (greeting) {
    greeting.textContent = user
      ? `สวัสดี ${user.displayName} วันนี้จะซ้อมวิชาไหนดี`
      : 'สวัสดี วันนี้จะซ้อมวิชาไหนดี';
  }

  if (!user) {
    if (state.currentView === 'profile') switchView('landing');
    return;
  }

  const avatarHtml = user.photoURL
    ? `<img src="${escapeHtml(user.photoURL)}" alt="" class="w-full h-full object-cover" />`
    : escapeHtml(getUserInitial(user));
  const navAvatar = document.getElementById('navUserAvatar');
  if (navAvatar) navAvatar.innerHTML = avatarHtml;
  document.getElementById('navUserName').textContent = user.displayName;
  document.getElementById('mobileUserName').textContent = user.displayName;
}

function renderRememberedAccountCard() {
  const card = document.getElementById('rememberedAccountCard');
  if (!card || typeof PunPlookFirebase?.getRememberedProfile !== 'function') return;
  const profile = PunPlookFirebase.getRememberedProfile();
  if (!profile?.uid) {
    card.classList.add('hidden');
    return;
  }
  const provLabel =
    profile.providerId === 'google.com'
      ? 'Google / Gmail'
      : profile.providerId === 'github.com'
      ? 'GitHub'
      : profile.providerId === 'anonymous'
      ? 'โหมดทดลองด่วน'
      : 'อีเมล';
  const avatarEl = document.getElementById('remAccAvatar');
  const nameEl = document.getElementById('remAccName');
  const metaEl = document.getElementById('remAccMeta');
  if (avatarEl) avatarEl.textContent = (profile.displayName || 'น').trim().charAt(0).toUpperCase();
  if (nameEl) nameEl.textContent = profile.displayName || 'นักเรียนปันปลูกโลมา';
  if (metaEl) metaEl.textContent = `${profile.email || 'บัญชีที่จดจำไว้'} • ${provLabel}`;
  card.classList.remove('hidden');
}

function openAuthModal(tab = 'login', guardMessage = '') {
  toggleForgotPasswordMode(false);
  setAuthModalTab(tab);
  document.getElementById('authErrorBox')?.classList.add('hidden');
  document.getElementById('authSuccessBox')?.classList.add('hidden');

  const guardBox = document.getElementById('authGuardMessageBox');
  if (guardBox) {
    document.getElementById('authGuardMessageText').textContent = guardMessage;
    guardBox.classList.toggle('hidden', !guardMessage);
  }
  document.getElementById('authDemoNotice')?.classList.toggle('hidden', PunPlookFirebase.isConfigured());
  renderRememberedAccountCard();
  document.getElementById('mobileMenu')?.classList.add('hidden');
  document.getElementById('authModal')?.classList.remove('hidden');
  setTimeout(() => {
    const firstTarget = tab === 'register' ? 'authNameInput' : 'authEmailInput';
    document.getElementById(firstTarget)?.focus();
  }, 50);
}

function closeAuthModal() {
  document.getElementById('authModal')?.classList.add('hidden');
  document.getElementById('authGuardMessageBox')?.classList.add('hidden');
  document.getElementById('authErrorBox')?.classList.add('hidden');
  document.getElementById('authSuccessBox')?.classList.add('hidden');
  const pw = document.getElementById('authPasswordInput');
  const cpw = document.getElementById('authConfirmPasswordInput');
  const visBtn = document.getElementById('togglePasswordVisBtn');
  if (pw) pw.type = 'password';
  if (cpw) cpw.type = 'password';
  if (visBtn) visBtn.textContent = 'แสดง';
}

function toggleForgotPasswordMode(showForgot) {
  document.getElementById('forgotPasswordForm')?.classList.toggle('hidden', !showForgot);
  document.getElementById('emailAuthForm')?.classList.toggle('hidden', showForgot);
  document.getElementById('authTabSwitcher')?.classList.toggle('hidden', showForgot);
  document.getElementById('quickAuthProvidersWrap')?.classList.toggle('hidden', showForgot);
  document.getElementById('authDividerLine')?.classList.toggle('hidden', showForgot);
  document.getElementById('authErrorBox')?.classList.add('hidden');
  document.getElementById('authSuccessBox')?.classList.add('hidden');

  const title = document.getElementById('authModalTitle');
  if (title) {
    title.textContent = showForgot ? 'กู้คืนรหัสผ่าน' : 'เข้าสู่ระบบ PunPlookLoma';
  }
  if (showForgot) {
    const prefill = document.getElementById('authEmailInput')?.value.trim() || '';
    const resetInput = document.getElementById('resetEmailInput');
    if (resetInput) {
      resetInput.value = prefill;
      setTimeout(() => resetInput.focus(), 40);
    }
  }
}

function setAuthModalTab(tab) {
  state.authTab = tab;
  const isRegister = tab === 'register';
  document.getElementById('registerNameFieldWrap')?.classList.toggle('hidden', !isRegister);
  document.getElementById('passwordStrengthWrap')?.classList.toggle('hidden', !isRegister);
  document.getElementById('authConfirmPasswordWrap')?.classList.toggle('hidden', !isRegister);
  document.getElementById('openForgotPasswordBtn')?.classList.toggle('hidden', isRegister);
  document.getElementById('emailAuthSubmitBtn').textContent = isRegister ? 'สร้างบัญชีและเริ่มใช้งาน' : 'เข้าสู่ระบบ';
  document.querySelectorAll('.js-auth-tab').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.authTab === tab);
  });
  if (isRegister) updatePasswordStrengthUI(document.getElementById('authPasswordInput')?.value || '');
}

function evaluatePasswordStrength(pw) {
  if (!pw) return { score: 0, label: 'ตั้งรหัสผ่านอย่างน้อย 6 ตัวอักษร (ผสมตัวเลขหรือพิมพ์ใหญ่ยิ่งปลอดภัย)', color: 'bg-slate-200', textClass: 'text-slate-500' };
  if (pw.length < 6) return { score: 1, label: `สั้นเกินไป (อีก ${6 - pw.length} ตัวอักษรจะครบขั้นต่ำ)`, color: 'bg-rose-400', textClass: 'text-rose-600' };

  let score = 2;
  if (pw.length >= 9 && /[0-9]/.test(pw) && /[a-zA-Z]/.test(pw)) score = 3;
  if (pw.length >= 11 && /[A-Z]/.test(pw) && /[0-9]/.test(pw) && /[^a-zA-Z0-9]/.test(pw)) score = 4;

  const map = {
    2: { label: 'ความแข็งแกร่ง: พอใช้ได้ (เพิ่มตัวเลขหรืออักษรตัวใหญ่จะดีมาก)', color: 'bg-amber-400', textClass: 'text-amber-700' },
    3: { label: 'ความแข็งแกร่ง: ดีมาก ปลอดภัยพร้อมใช้งาน', color: 'bg-[#0284C7]', textClass: 'text-[#0284C7]' },
    4: { label: 'ความแข็งแกร่ง: ยอดเยี่ยม ปลอดภัยสูงสุด!', color: 'bg-emerald-500', textClass: 'text-emerald-700' },
  };
  return { score, ...map[score] };
}

function updatePasswordStrengthUI(pw) {
  const info = evaluatePasswordStrength(pw);
  document.querySelectorAll('[data-pw-bar]').forEach((bar) => {
    const idx = Number(bar.dataset.pwBar);
    bar.className = `rounded-full transition-colors ${idx <= info.score ? info.color : 'bg-slate-200'}`;
  });
  const txt = document.getElementById('passwordStrengthText');
  if (txt) {
    txt.textContent = info.label;
    txt.className = `text-xs ${info.textClass}`;
  }
}

function showAuthError(msg) {
  document.getElementById('authSuccessBox')?.classList.add('hidden');
  const box = document.getElementById('authErrorBox');
  if (!box) return;
  box.textContent = msg;
  box.classList.remove('hidden');
}

function showAuthSuccess(msg) {
  document.getElementById('authErrorBox')?.classList.add('hidden');
  const box = document.getElementById('authSuccessBox');
  if (!box) return;
  box.textContent = msg;
  box.classList.remove('hidden');
}

function closeNavDropdown() {
  document.getElementById('navUserDropdown')?.classList.add('hidden');
  document.getElementById('navProfileBtn')?.setAttribute('aria-expanded', 'false');
}

// ---------------------------------------------------------------------------
// 10. Bookmarks
// ---------------------------------------------------------------------------
function syncBookmarkViewsAndBadges() {
  const badge = document.getElementById('profileBookmarkCountBadge');
  if (badge) {
    badge.textContent = String(state.bookmarksMap.size);
  }
  renderExamList();
  renderBooksGrid();
  syncModalBookBookmarkUI();
  if (typeof syncPdfModalBookmarkUI === 'function') syncPdfModalBookmarkUI();
  if (typeof renderRealArchive === 'function' && typeof archiveState !== 'undefined') {
    if (archiveState.catalogMode === 'archive') renderRealArchive();
    else if (archiveState.catalogMode === 'tcas' && typeof renderTcasVaultView === 'function') renderTcasVaultView();
  }
  if (state.currentView === 'profile') renderProfileBookmarksPanel();
}

async function handleToggleBookmark(item) {
  if (!item?.itemId) return;
  if (!PunPlookFirebase.getCurrentUser()) {
    state.pendingBookmarkItem = item;
    openAuthModal('login', 'กรุณาเข้าสู่ระบบเพื่อบันทึกข้อสอบและชีทสรุปไว้อ่านภายหลัง');
    return;
  }

  // ป้องกันการคลิกรัวซ้ำบนรายการเดิมระหว่างกำลังบันทึก (Race-Condition Guard)
  if (state.pendingBookmarkLocks.has(item.itemId)) return;
  state.pendingBookmarkLocks.add(item.itemId);

  try {
    if (state.bookmarksMap.has(item.itemId)) {
      const removedBackup = { ...state.bookmarksMap.get(item.itemId) };
      state.bookmarksMap.delete(item.itemId);
      syncBookmarkViewsAndBadges();
      await PunPlookFirebase.removeBookmark(item.itemId);
      showToast('นำออกจากรายการโปรดแล้ว', 'removed', {
        actionLabel: 'เลิกทำ',
        onAction: async () => {
          state.bookmarksMap.set(removedBackup.itemId, removedBackup);
          syncBookmarkViewsAndBadges();
          await PunPlookFirebase.saveBookmark(removedBackup);
          showToast('กู้คืนกลับเข้ารายการโปรดแล้ว', 'saved');
        },
      });
    } else {
      state.bookmarksMap.set(item.itemId, { ...item, savedAtISO: new Date().toISOString() });
      syncBookmarkViewsAndBadges();
      showToast('บันทึกในรายการโปรดแล้ว', 'saved');
      await PunPlookFirebase.saveBookmark(item);
    }
  } finally {
    state.pendingBookmarkLocks.delete(item.itemId);
  }
}

function setBookmarkTypeFilter(type) {
  state.bookmarkTypeFilter = type;
  document.querySelectorAll('.js-bookmark-filter').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.bookmarkFilter === type);
  });
  renderProfileBookmarksPanel();
}

function renderProfileBookmarksPanel() {
  const grid = document.getElementById('savedBookmarksGrid');
  const emptyEl = document.getElementById('savedBookmarksEmpty');
  if (!grid || !emptyEl) return;

  const all = [...state.bookmarksMap.values()].sort(
    (a, b) => new Date(b.savedAtISO || 0) - new Date(a.savedAtISO || 0)
  );
  const items = all.filter((i) => state.bookmarkTypeFilter === 'all' || i.itemType === state.bookmarkTypeFilter);

  if (!items.length) {
    grid.innerHTML = '';
    emptyEl.classList.remove('hidden');
    document.getElementById('savedBookmarksEmptyTitle').textContent = all.length
      ? 'หมวดนี้ยังว่างอยู่'
      : 'ยังไม่มีรายการที่บันทึกไว้';
    document.getElementById('savedBookmarksEmptyDesc').textContent = all.length
      ? 'ลองกด "ทั้งหมด" ดู หรือไปเลือกบันทึกเพิ่มจากคลังข้อสอบ/ชีทสรุป'
      : 'เจอชุดข้อสอบหรือชีทสรุปที่อยากเก็บไว้ทีหลัง กดไอคอนริบบิ้นมุมขวาบนของการ์ดได้เลย';
    return;
  }

  emptyEl.classList.add('hidden');
  grid.innerHTML = items.map((item) => {
    const isExam = item.itemType === 'exam';
    const isPdf = item.itemType === 'pdf';
    const badgeClass = isExam ? 'badge-sky' : isPdf ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-800';
    const badgeLabel = isExam ? 'ชุดข้อสอบ' : isPdf ? 'ไฟล์ข้อสอบ PDF' : 'ชีทสรุป';
    let actionBtn = `<button type="button" data-saved-open-summary="${escapeHtml(item.itemId)}" class="btn btn-primary">อ่านสรุป / ดาวน์โหลด</button>`;
    if (isExam) {
      actionBtn = `<button type="button" data-saved-start-exam="${escapeHtml(item.itemId)}" class="btn btn-accent">เริ่มทำข้อสอบ</button>`;
    } else if (isPdf) {
      actionBtn = `<button type="button" data-saved-open-pdf="${escapeHtml(item.itemId)}" class="btn btn-primary">เปิดอ่าน PDF</button>`;
    }

    return `
      <article class="card p-5 flex flex-col gap-3">
        <div class="flex items-start justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="badge ${badgeClass}">${badgeLabel}</span>
            <span class="text-slate-600 font-medium">${escapeHtml(item.subject)}${item.gradeLevel ? ` • ${escapeHtml(item.gradeLevel)}` : ''}</span>
          </div>
          <button type="button" data-remove-bookmark="${escapeHtml(item.itemId)}" aria-label="นำออกจากรายการที่บันทึก" title="นำออก"
            class="-mr-2 -mt-2 w-11 h-11 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all duration-150 cursor-pointer">
            <svg class="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
        <h3 class="font-heading text-base font-semibold text-ink leading-snug flex-1 break-words">${escapeHtml(item.title)}</h3>
        <div class="flex items-center justify-between gap-3 pt-1">
          <span class="text-xs text-slate-500">บันทึกเมื่อ ${formatThaiDate(item.savedAtISO)}</span>
          ${actionBtn}
        </div>
      </article>`;
  }).join('');
}

// ---------------------------------------------------------------------------
// 11. Profile
// ---------------------------------------------------------------------------
const PROFILE_TABS = ['stats', 'bookmarks', 'mistakes', 'goal'];

function setProfileTab(tab) {
  state.profileActiveTab = PROFILE_TABS.includes(tab) ? tab : 'stats';
  const panels = { stats: 'profileStatsPanel', bookmarks: 'profileBookmarksPanel', mistakes: 'profileMistakesPanel', goal: 'profileGoalPanel' };
  Object.entries(panels).forEach(([name, id]) => {
    document.getElementById(id)?.classList.toggle('hidden', name !== state.profileActiveTab);
  });
  document.querySelectorAll('.js-profile-tab').forEach((btn) => {
    const active = btn.dataset.profileTab === state.profileActiveTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (state.profileActiveTab === 'bookmarks') renderProfileBookmarksPanel();
  if (state.profileActiveTab === 'mistakes') renderMistakeBankPanel();
  if (state.profileActiveTab === 'goal') renderGoalOptions();
}

async function openProfileDashboard(tab) {
  const user = PunPlookFirebase.getCurrentUser();
  if (!user) {
    openAuthModal('login');
    return;
  }

  switchView('profile', 'profile');
  setProfileTab(tab || state.profileActiveTab);

  const avatarBox = document.getElementById('profileAvatarBox');
  if (avatarBox) {
    avatarBox.innerHTML = user.photoURL
      ? `<img src="${escapeHtml(user.photoURL)}" alt="" class="w-full h-full object-cover" />`
      : escapeHtml(getUserInitial(user));
  }
  document.getElementById('profileDisplayName').textContent = user.displayName;
  document.getElementById('profileEmailText').textContent = user.email || 'เข้าสู่ระบบแล้ว';
  document.getElementById('profileModeBadge')?.classList.toggle('hidden', !user.isDemo);
  renderProfileTargetBadge();
  renderStreakUI();

  const [history, meta] = await Promise.all([
    PunPlookFirebase.fetchExamHistory(),
    PunPlookFirebase.fetchUserProfileMeta(),
  ]);
  state.cachedHistory = history;
  state.profileMeta = meta;
  rebuildBestScoresMap(history);
  renderProfileTargetBadge();
  renderProfileStats(history);
}

function renderProfileTargetBadge() {
  const el = document.getElementById('profileTargetBadge');
  if (!el) return;
  const { gradeLevel, targetExam } = state.profileMeta || {};
  el.textContent = `${gradeLevel || 'ม.6'} • ${targetExam || 'A-Level & TGAT/TPAT'}`;
}

function renderProfileStats(history) {
  const total = history.length;
  const avg = total ? Math.round(history.reduce((s, h) => s + Number(h.percentage || 0), 0) / total) : 0;

  const bySubject = new Map();
  history.forEach((h) => {
    const subj = h.subject || 'ทั่วไป';
    const s = bySubject.get(subj) || { sum: 0, count: 0 };
    s.sum += Number(h.percentage || 0);
    s.count += 1;
    bySubject.set(subj, s);
  });

  let topSubj = '-';
  let topAvg = -1;
  bySubject.forEach((v, subj) => {
    const mean = Math.round(v.sum / v.count);
    if (mean > topAvg) {
      topAvg = mean;
      topSubj = subj;
    }
  });

  document.getElementById('kpiTotalExams').textContent = `${total}`;
  document.getElementById('kpiAvgScore').textContent = `${avg}%`;
  document.getElementById('kpiTopSubject').textContent = topSubj;
  document.getElementById('kpiTopSubjectSub').textContent = topAvg >= 0 ? `เฉลี่ย ${topAvg}%` : 'ทำข้อสอบก่อนนะ';

  // Subject mastery bars (#0284C7 on #E0F2FE)
  const subjects = ['คณิตศาสตร์', 'ฟิสิกส์', 'เคมี', 'ชีววิทยา', 'คอมพิวเตอร์', 'ภาษาอังกฤษ'];
  bySubject.forEach((_, k) => { if (!subjects.includes(k)) subjects.push(k); });

  document.getElementById('subjectMasteryContainer').innerHTML = subjects.map((subj) => {
    const st = bySubject.get(subj);
    const mean = st ? Math.round(st.sum / st.count) : 0;
    return `
      <div class="space-y-2">
        <div class="flex items-baseline justify-between gap-2 text-sm">
          <span class="text-ink">${escapeHtml(subj)}</span>
          <span class="text-xs ${st ? 'text-slate-600' : 'text-slate-400'}">${st ? `${mean}% • ${st.count} ครั้ง` : 'ยังไม่ได้ลอง'}</span>
        </div>
        <div class="h-2 rounded-full bg-[#E0F2FE] overflow-hidden">
          <div class="h-full rounded-full bg-[#0284C7] transition-all duration-500" style="width:${mean}%"></div>
        </div>
      </div>`;
  }).join('');

  const histEl = document.getElementById('examHistoryContainer');
  if (!history.length) {
    histEl.innerHTML = '<p class="py-8 text-center text-sm text-slate-500">ยังไม่มีประวัติ ลองทำข้อสอบชุดแรกดูนะ</p>';
    return;
  }

  histEl.innerHTML = history.map((h, idx) => {
    const exists = MOCK_EXAMS.some((e) => e.id === h.examId);
    return `
      <li class="py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-5">
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="badge badge-sky">${escapeHtml(h.subject || 'ทั่วไป')}</span>
            <span class="text-slate-500">${formatThaiDate(h.completedAtISO, true)}</span>
          </div>
          <p class="font-heading text-[15px] font-medium text-ink truncate">${escapeHtml(h.examTitle)}</p>
        </div>
        <div class="flex items-center gap-4 shrink-0">
          <div class="text-right">
            <p class="font-heading text-base font-semibold text-ink">${h.score}/${h.totalQuestions} <span class="text-sm font-normal text-slate-500">(${h.percentage}%)</span></p>
            <p class="text-xs text-slate-500">${formatThaiDuration(h.timeSpentSeconds || 0)}</p>
          </div>
          ${exists && h.answers ? `<button type="button" data-review-idx="${idx}" class="btn btn-ghost">ดูเฉลยอีกครั้ง</button>` : ''}
          <button type="button" data-retake-exam="${escapeHtml(h.examId)}" class="btn btn-quiet">ทำซ้ำ</button>
        </div>
      </li>`;
  }).join('');
}

// ---------------------------------------------------------------------------
// 12. Auth state: โหลดข้อมูลทุกฟีเจอร์เมื่อผู้ใช้เปลี่ยน
// ---------------------------------------------------------------------------
async function handleAuthStateChange(user) {
  renderAuthNavbarUI(user);
  if (typeof syncChatAuthUI === 'function') syncChatAuthUI();

  // แค่เปลี่ยนชื่อที่แสดง (ผู้ใช้คนเดิม) ไม่ต้องโหลดข้อมูลใหม่ทั้งหมด
  if ((user?.uid ?? null) === state.lastAuthUid) return;
  state.lastAuthUid = user?.uid ?? null;

  if (typeof state.bookmarksUnsubscribe === 'function') {
    state.bookmarksUnsubscribe();
    state.bookmarksUnsubscribe = null;
  }

  if (!user) {
    state.bookmarksMap.clear();
    state.cachedHistory = [];
    state.bestScoresByExam.clear();
    clearStreakState();
    clearMistakeBank();
    syncBookmarkViewsAndBadges();
    if (typeof loadNotifications === 'function') loadNotifications();
    if (state.currentView === 'leaderboard') renderLeaderboard();
    return;
  }

  if (typeof loadNotifications === 'function') loadNotifications();

  const [bookmarks, history, meta] = await Promise.all([
    PunPlookFirebase.fetchBookmarks(),
    PunPlookFirebase.fetchExamHistory(),
    PunPlookFirebase.fetchUserProfileMeta(),
    loadStreakForUser(),
    loadMistakeBank(),
  ]);
  state.bookmarksMap = new Map(bookmarks.map((b) => [b.itemId, b]));
  state.cachedHistory = history;
  state.profileMeta = meta;
  rebuildBestScoresMap(history);
  renderProfileTargetBadge();

  // ซิงก์รายการที่บันทึกไว้แบบเรียลไทม์ (onSnapshot / cross-tab)
  if (typeof PunPlookFirebase.subscribeBookmarks === 'function') {
    state.bookmarksUnsubscribe = PunPlookFirebase.subscribeBookmarks((liveList) => {
      state.bookmarksMap = new Map(liveList.map((b) => [b.itemId, b]));
      syncBookmarkViewsAndBadges();
    });
  }

  // บันทึกรายการที่ผู้ใช้กดไว้ก่อนล็อกอินให้อัตโนมัติ
  if (state.pendingBookmarkItem) {
    const pending = state.pendingBookmarkItem;
    state.pendingBookmarkItem = null;
    if (!state.bookmarksMap.has(pending.itemId)) {
      state.bookmarksMap.set(pending.itemId, { ...pending, savedAtISO: new Date().toISOString() });
      await PunPlookFirebase.saveBookmark(pending);
    }
    showToast('บันทึกในรายการโปรดแล้ว', 'saved');
  }
  syncBookmarkViewsAndBadges();

  // ผลสอบที่ทำไว้ตอนยังไม่ล็อกอิน
  if (state.pendingUnsavedResult) {
    await persistExamResult(state.pendingUnsavedResult);
  } else {
    syncLeaderboardEntry();
  }

  if (typeof evaluateProactiveStudyNudges === 'function') {
    evaluateProactiveStudyNudges();
  }
  if (state.currentView === 'leaderboard') renderLeaderboard();
}

// ---------------------------------------------------------------------------
// 13. Event wiring
// ---------------------------------------------------------------------------
function initEvents() {
  // --- Navigation ---
  document.querySelectorAll('.js-nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      stopTimer();
      const target = link.dataset.nav;
      if (target === 'content' || target === 'books') {
        switchView('landing');
        if (typeof setCatalogMode === 'function') setCatalogMode('content');
      } else if (target === 'about') switchView('about');
      else if (target === 'leaderboard') openLeaderboardView();
      else goToExamCatalog();
    });
  });

  document.getElementById('brandHomeLink')?.addEventListener('click', (e) => {
    e.preventDefault();
    goToExamCatalog();
  });

  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    const menu = document.getElementById('mobileMenu');
    const open = menu.classList.toggle('hidden') === false;
    document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', String(open));
  });

  // Profile dropdown (desktop)
  document.getElementById('navProfileBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const dd = document.getElementById('navUserDropdown');
    const open = dd.classList.toggle('hidden') === false;
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#navUserMenu')) closeNavDropdown();
  });
  document.getElementById('navProfileLink')?.addEventListener('click', () => openProfileDashboard('stats'));
  document.getElementById('navStreakBadge')?.addEventListener('click', () => openProfileDashboard('goal'));
  document.getElementById('mobileProfileBtn')?.addEventListener('click', () => openProfileDashboard('stats'));

  // --- Catalog ---
  document.querySelectorAll('.js-exam-search').forEach((input) => {
    input.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderExamList();
      if (typeof archiveState !== 'undefined') {
        archiveState.searchQuery = e.target.value;
        archiveState.currentPage = 1;
        if (archiveState.catalogMode === 'archive' && typeof renderRealArchive === 'function') {
          renderRealArchive();
        } else if (archiveState.catalogMode === 'tcas' && typeof renderTcasVaultView === 'function') {
          tcasVaultState.page = 1;
          renderTcasVaultView();
        } else if (archiveState.catalogMode === 'physics20' && typeof renderPhysics20View === 'function') {
          renderPhysics20View();
        }
      }
    });
  });

  ['navToolkitBtn', 'mobileToolkitBtn', 'openToolkitFromHomeBtn', 'openToolkitFromProfileBtn', 'navPomodoroPill'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => switchView('toolkit'));
  });

  document.getElementById('subjectChips')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-subject-chip]');
    if (!chip) return;
    state.examSubjectFilter = chip.dataset.subjectChip;
    renderSubjectChips();
    renderExamList();
  });

  document.getElementById('examLevelFilter')?.addEventListener('change', (e) => {
    state.examLevelFilter = e.target.value;
    renderExamList();
  });
  document.getElementById('examDifficultyFilter')?.addEventListener('change', (e) => {
    state.examDifficultyFilter = e.target.value;
    renderExamList();
  });
  document.getElementById('examSortSelect')?.addEventListener('change', (e) => {
    state.examSortBy = e.target.value;
    renderExamList();
  });

  document.getElementById('resumeDraftBtn')?.addEventListener('click', () => {
    const draft = readExamDraft();
    const exam = draft && MOCK_EXAMS.find((e) => e.id === draft.examId);
    if (!exam) return clearExamDraft();
    const questions = exam.questionIds.map((qid) => QUESTION_BANK[qid]).filter(Boolean);
    startExamSession(exam, questions, draft);
    showToast('กู้คืนข้อสอบที่ทำค้างไว้เรียบร้อย', 'success');
  });
  document.getElementById('discardDraftBtn')?.addEventListener('click', () => {
    clearExamDraft();
    showToast('ล้างร่างข้อสอบที่ค้างไว้แล้ว', 'info');
  });

  document.getElementById('examEmptyResetBtn')?.addEventListener('click', () => {
    Object.assign(state, { searchQuery: '', examSubjectFilter: 'all', examLevelFilter: 'all', examDifficultyFilter: 'all', examSortBy: 'recommended' });
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    document.getElementById('examLevelFilter').value = 'all';
    document.getElementById('examDifficultyFilter').value = 'all';
    const sortEl = document.getElementById('examSortSelect');
    if (sortEl) sortEl.value = 'recommended';
    renderSubjectChips();
    renderExamList();
  });
  document.getElementById('examEmptyBooksBtn')?.addEventListener('click', () => {
    switchView('landing');
    if (typeof setCatalogMode === 'function') setCatalogMode('content');
  });
  document.getElementById('heroQuickStartBtn')?.addEventListener('click', () => startExam('exam_mixed_01'));

  // ปุ่มบนการ์ดที่ render ใหม่บ่อย ใช้ event delegation ระดับ document ครั้งเดียว
  document.addEventListener('click', (e) => {
    const startBtn = e.target.closest('[data-start-exam]');
    if (startBtn) return startExam(startBtn.dataset.startExam);

    const bm = e.target.closest('[data-bookmark-toggle]');
    if (bm) {
      const id = bm.dataset.bookmarkToggle;
      const exam = MOCK_EXAMS.find((x) => x.id === id);
      const book = STUDY_RESOURCES.find((x) => x.id === id);
      if (exam) handleToggleBookmark(buildExamBookmarkPayload(exam));
      else if (book) handleToggleBookmark(buildSummaryBookmarkPayload(book));
      return;
    }

    const preview = e.target.closest('[data-preview-book]');
    if (preview) return openBookPreviewModal(preview.dataset.previewBook);

    const download = e.target.closest('[data-download-book]');
    if (download) return triggerBookPrintableDownload(download.dataset.downloadBook);

    const removeBm = e.target.closest('[data-remove-bookmark]');
    if (removeBm) {
      const item = state.bookmarksMap.get(removeBm.dataset.removeBookmark);
      if (item) handleToggleBookmark(item);
      return;
    }

    const savedStart = e.target.closest('[data-saved-start-exam]');
    if (savedStart) return startExam(savedStart.dataset.savedStartExam);

    const savedSummary = e.target.closest('[data-saved-open-summary]');
    if (savedSummary) {
      const id = savedSummary.dataset.savedOpenSummary;
      if (STUDY_RESOURCES.some((b) => b.id === id)) openBookPreviewModal(id);
      else switchView('books');
      return;
    }

    const savedPdf = e.target.closest('[data-saved-open-pdf]');
    if (savedPdf && typeof openRealPdfModal === 'function') {
      openRealPdfModal(savedPdf.dataset.savedOpenPdf);
      return;
    }

    const retake = e.target.closest('[data-retake-exam]');
    if (retake) return startExam(retake.dataset.retakeExam);

    const review = e.target.closest('[data-review-idx]');
    if (review) openHistoryReview(state.cachedHistory[Number(review.dataset.reviewIdx)]);
  });

  // --- Exam player ---
  document.getElementById('instantCheckBtn')?.addEventListener('click', checkActiveQuestionNow);

  // --- Exam Setup Modal (Timer & Solution Mode) ---
  document.getElementById('closeExamSetupBtn')?.addEventListener('click', closeExamSetupModal);
  document.getElementById('cancelExamSetupBtn')?.addEventListener('click', closeExamSetupModal);
  document.getElementById('examSetupModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'examSetupModal') closeExamSetupModal();
  });
  document.getElementById('confirmStartExamBtn')?.addEventListener('click', confirmStartExamFromSetup);
  document.querySelectorAll('.js-setup-timer-mode').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.setupTimerMode = btn.dataset.setupTimerMode;
      syncExamSetupUI();
    });
  });
  document.querySelectorAll('.js-setup-sol-mode').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.setupSolMode = btn.dataset.setupSolMode;
      syncExamSetupUI();
    });
  });
  document.querySelectorAll('.js-setup-mins').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.js-setup-mins').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const exam = MOCK_EXAMS.find((x) => x.id === state.pendingSetupExamId);
      const mins = btn.dataset.setupMins === 'default' ? (exam?.timeLimitMinutes || 15) : Number(btn.dataset.setupMins);
      const inp = document.getElementById('setupCustomMinutes');
      if (inp) inp.value = String(mins);
    });
  });

  document.getElementById('choicesContainer')?.addEventListener('change', (e) => {
    if (e.target.name === 'activeQuestionChoice') selectAnswer(e.target.value);
  });
  document.getElementById('choicesContainer')?.addEventListener('click', (e) => {
    const elimBtn = e.target.closest('[data-eliminate-choice]');
    if (elimBtn) {
      e.preventDefault();
      toggleEliminateChoice(elimBtn.dataset.eliminateChoice);
    }
  });
  document.getElementById('choicesContainer')?.addEventListener('contextmenu', (e) => {
    const row = e.target.closest('[data-choice-row]');
    if (row) {
      e.preventDefault();
      toggleEliminateChoice(row.dataset.choiceRow);
    }
  });
  document.getElementById('flagQuestionBtn')?.addEventListener('click', toggleFlagActiveQuestion);
  document.getElementById('pauseExamBtn')?.addEventListener('click', () => setExamPaused(true));
  document.getElementById('resumeExamBtn')?.addEventListener('click', () => setExamPaused(false));
  document.getElementById('prevQuestionBtn')?.addEventListener('click', () => goToQuestion(state.currentIndex - 1));
  document.getElementById('nextQuestionBtn')?.addEventListener('click', goToNextQuestion);
  document.getElementById('clearAnswerBtn')?.addEventListener('click', () => {
    const q = state.questions[state.currentIndex];
    if (q && state.answers[q.id]) {
      delete state.answers[q.id];
      renderActiveQuestion();
      renderQuestionNavigator();
      updateProgressUI();
      saveExamDraft();
    }
  });

  ['questionNavGrid', 'questionNavGridMobile'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', (e) => {
      const cell = e.target.closest('[data-jump-index]');
      if (!cell) return;
      goToQuestion(Number(cell.dataset.jumpIndex));
      if (id === 'questionNavGridMobile') setMobileNavDrawer(false);
    });
  });

  document.getElementById('mobileNavToggle')?.addEventListener('click', () => {
    setMobileNavDrawer(document.getElementById('mobileNavDrawer').classList.contains('hidden'));
  });

  document.getElementById('exitExamBtn')?.addEventListener('click', () => {
    saveExamDraft();
    stopTimer();
    document.getElementById('examPausedOverlay')?.classList.add('hidden');
    state.isExamPaused = false;
    if (state.activeExam?.isMistakePractice) {
      openProfileDashboard('mistakes');
    } else {
      if (Object.keys(state.answers).length > 0) {
        showToast('บันทึกข้อสอบที่ทำค้างไว้ให้แล้ว กด "ทำต่อจากเดิม" ได้ทุกเมื่อ', 'info');
      }
      goToExamCatalog();
    }
  });

  document.getElementById('submitExamBtn')?.addEventListener('click', openSubmitConfirmation);
  document.getElementById('mobileSubmitExamBtn')?.addEventListener('click', openSubmitConfirmation);
  document.getElementById('cancelSubmitBtn')?.addEventListener('click', () => {
    document.getElementById('confirmModal').classList.add('hidden');
  });
  document.getElementById('confirmSubmitBtn')?.addEventListener('click', finalizeExam);
  document.addEventListener('keydown', handleExamKeydown);

  // Escape ปิด modal / drawer ที่เปิดอยู่ตามลำดับชั้น
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (state.isExamPaused) {
      setExamPaused(false);
      return;
    }
    if (!document.getElementById('authModal').classList.contains('hidden')) {
      state.pendingBookmarkItem = null;
      closeAuthModal();
      return;
    }
    if (!document.getElementById('examSetupModal')?.classList.contains('hidden')) {
      closeExamSetupModal();
      return;
    }
    document.getElementById('confirmModal').classList.add('hidden');
    closeBookPreviewModal();
    if (typeof closeRealPdfModal === 'function') closeRealPdfModal();
    if (typeof closeNotificationDropdown === 'function') closeNotificationDropdown();
    closeNavDropdown();
    if (typeof toggleChatDrawer === 'function') toggleChatDrawer(false);
  });

  // --- Results ---
  document.getElementById('solutionFilterBar')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sol-filter]');
    if (!btn) return;
    state.solutionFilter = btn.dataset.solFilter;
    syncSolutionFilterButtons();
    renderSolutions(state.questions, state.answers, { celebrateCorrect: state.lastCelebrateCorrect });
  });

  document.getElementById('shareResultBtn')?.addEventListener('click', async () => {
    const title = document.getElementById('resultExamTitle')?.textContent || '';
    const score = document.getElementById('resultScoreDisplay')?.textContent || '';
    const pct = document.getElementById('resultPercentDisplay')?.textContent || '';
    const spent = document.getElementById('statTimeSpent')?.textContent || '';
    const summaryText = `PunPlookLoma (ปันปลูกโลมา)\nชุดข้อสอบ: ${title}\nคะแนน: ${score} (${pct}) • ใช้เวลา ${spent}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      showToast('คัดลอกสรุปผลคะแนนแล้ว ส่งอวดเพื่อนได้เลย!', 'success');
    } catch {
      showToast(`${title} — ได้ ${score} (${pct})`, 'info');
    }
  });
  document.getElementById('retryExamBtn')?.addEventListener('click', () => {
    if (state.activeExam?.isMistakePractice) startMistakePractice();
    else if (state.activeExam) startExam(state.activeExam.id);
  });
  document.getElementById('backToCatalogBtn')?.addEventListener('click', () => goToExamCatalog(true));
  document.getElementById('resultLoginToSaveBtn')?.addEventListener('click', () => openAuthModal('login'));
  document.getElementById('resultGoProfileBtn')?.addEventListener('click', () => openProfileDashboard('stats'));
  document.getElementById('resultGoMistakesBtn')?.addEventListener('click', () => openProfileDashboard('mistakes'));

  // --- Books ---
  document.getElementById('booksSearchInput')?.addEventListener('input', (e) => {
    state.bookSearchQuery = e.target.value;
    renderBooksGrid();
  });
  document.getElementById('bookSubjectPills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book-subj]');
    if (!btn) return;
    state.bookSubjectFilter = btn.dataset.bookSubj;
    renderBookFilters();
    renderBooksGrid();
    if (typeof fcState !== 'undefined' && typeof renderFlashcardDeck === 'function') {
      fcState.subjectFilter = state.bookSubjectFilter;
      fcState.currentIndex = 0;
      fcState.isFlipped = false;
      renderFlashcardDeck();
    }
  });
  document.getElementById('bookGradeToggle')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book-grade]');
    if (!btn) return;
    state.bookGradeFilter = btn.dataset.bookGrade;
    renderBookFilters();
    renderBooksGrid();
  });

  document.getElementById('closeBookModalBtn')?.addEventListener('click', closeBookPreviewModal);
  document.getElementById('bookPreviewModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'bookPreviewModal') closeBookPreviewModal();
  });
  document.getElementById('modalDownloadPdfBtn')?.addEventListener('click', () => {
    if (state.activePreviewBook) triggerBookPrintableDownload(state.activePreviewBook.id);
  });
  document.getElementById('modalBookmarkBookBtn')?.addEventListener('click', () => {
    if (state.activePreviewBook) handleToggleBookmark(buildSummaryBookmarkPayload(state.activePreviewBook));
  });
  document.getElementById('modalPracticeExamBtn')?.addEventListener('click', () => {
    const subj = state.activePreviewBook?.examFilterKey || 'all';
    closeBookPreviewModal();
    if (typeof setCatalogMode === 'function') setCatalogMode('interactive');
    state.examSubjectFilter = subj;
    renderSubjectChips();
    renderExamList();
    goToExamCatalog(true);
  });

  // --- About ---
  document.getElementById('aboutGoToCatalogBtn')?.addEventListener('click', () => goToExamCatalog(true));

  // --- Auth modal ---
  document.getElementById('navOpenAuthBtn')?.addEventListener('click', () => {
    state.pendingBookmarkItem = null;
    openAuthModal('login');
  });
  document.getElementById('mobileOpenAuthBtn')?.addEventListener('click', () => {
    state.pendingBookmarkItem = null;
    openAuthModal('login');
  });
  document.getElementById('closeAuthModalBtn')?.addEventListener('click', () => {
    state.pendingBookmarkItem = null;
    closeAuthModal();
  });
  document.getElementById('authModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'authModal') {
      state.pendingBookmarkItem = null;
      closeAuthModal();
    }
  });
  document.querySelectorAll('.js-auth-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById('authErrorBox')?.classList.add('hidden');
      setAuthModalTab(btn.dataset.authTab);
    });
  });

  const handleOAuthLogin = async (provider) => {
    const remember = document.getElementById('authRememberMe')?.checked !== false;
    const gBtn = document.getElementById('googleLoginBtn');
    const ghBtn = document.getElementById('githubLoginBtn');
    if (gBtn) gBtn.disabled = true;
    if (ghBtn) ghBtn.disabled = true;
    const res = provider === 'github'
      ? await PunPlookFirebase.loginWithGithub(remember)
      : await PunPlookFirebase.loginWithGoogle(remember);
    if (gBtn) gBtn.disabled = false;
    if (ghBtn) ghBtn.disabled = false;
    if (!res.ok) {
      showAuthError(res.error);
    } else {
      closeAuthModal();
      const label = provider === 'github' ? 'GitHub' : 'Google';
      showToast(
        res.isDemo ? `เข้าสู่ระบบด้วย ${label} สำเร็จ (โหมดทดลอง)` : `เข้าสู่ระบบด้วย ${label} สำเร็จ`,
        'success'
      );
    }
  };

  document.getElementById('googleLoginBtn')?.addEventListener('click', () => handleOAuthLogin('google'));
  document.getElementById('githubLoginBtn')?.addEventListener('click', () => handleOAuthLogin('github'));

  document.getElementById('guestQuickLoginBtn')?.addEventListener('click', async () => {
    const btn = document.getElementById('guestQuickLoginBtn');
    btn.disabled = true;
    const res = await PunPlookFirebase.loginAsGuest();
    btn.disabled = false;
    if (!res.ok) showAuthError(res.error || 'เข้าใช้งานด่วนไม่สำเร็จ');
    else {
      closeAuthModal();
      showToast('เข้าสู่โหมดผู้เรียนทดลองด่วนแล้ว เริ่มทำข้อสอบได้เลย!', 'success');
    }
  });

  document.getElementById('quickCookieLoginBtn')?.addEventListener('click', async () => {
    const btn = document.getElementById('quickCookieLoginBtn');
    btn.disabled = true;
    const res = await PunPlookFirebase.quickReloginFromCookie();
    btn.disabled = false;
    if (res.ok) {
      closeAuthModal();
      showToast('⚡ เข้าสู่ระบบด่วนด้วย Cookie สำเร็จ!', 'success');
    } else if (res.reason === 'require_password') {
      const emailInput = document.getElementById('authEmailInput');
      if (emailInput && res.email) emailInput.value = res.email;
      document.getElementById('authPasswordInput')?.focus();
      showAuthError('กรอกรหัสผ่านเพื่อยืนยันการเข้าสู่ระบบด้วยอีเมลที่จดจำไว้');
    } else {
      showAuthError(res.error || 'ไม่สามารถเข้าสู่ระบบด่วนจาก Cookie ได้');
    }
  });

  document.getElementById('forgetCookieAccountBtn')?.addEventListener('click', () => {
    PunPlookFirebase.clearRememberedProfile();
    renderRememberedAccountCard();
    showToast('ล้างข้อมูลบัญชีที่จดจำใน Cookie แล้ว', 'info');
  });

  document.getElementById('togglePasswordVisBtn')?.addEventListener('click', () => {
    const pw = document.getElementById('authPasswordInput');
    const cpw = document.getElementById('authConfirmPasswordInput');
    const btn = document.getElementById('togglePasswordVisBtn');
    if (!pw || !btn) return;
    const show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    if (cpw) cpw.type = show ? 'text' : 'password';
    btn.textContent = show ? 'ซ่อน' : 'แสดง';
  });

  document.getElementById('authPasswordInput')?.addEventListener('input', (e) => {
    if (state.authTab === 'register') updatePasswordStrengthUI(e.target.value);
  });

  document.getElementById('openForgotPasswordBtn')?.addEventListener('click', () => toggleForgotPasswordMode(true));
  document.getElementById('backToLoginFromResetBtn')?.addEventListener('click', () => toggleForgotPasswordMode(false));

  document.getElementById('forgotPasswordForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('resetEmailInput')?.value.trim() || '';
    const btn = document.getElementById('sendResetEmailBtn');
    btn.disabled = true;
    const res = await PunPlookFirebase.sendPasswordReset(email);
    btn.disabled = false;
    if (!res.ok) return showAuthError(res.error);
    showAuthSuccess(
      res.isDemo
        ? `รีเซ็ตรหัสผ่านของ ${email} ในโหมดทดลองเรียบร้อย! กดกลับไปเข้าสู่ระบบแล้วตั้งรหัสผ่านใหม่ได้เลย`
        : `ส่งลิงก์สำหรับตั้งรหัสผ่านใหม่ไปที่ ${email} เรียบร้อยแล้ว กรุณาตรวจสอบกล่องจดหมายของคุณ`
    );
  });

  document.getElementById('emailAuthForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('authNameInput').value.trim();
    const email = document.getElementById('authEmailInput').value.trim();
    const pass = document.getElementById('authPasswordInput').value;
    const confirmPass = document.getElementById('authConfirmPasswordInput')?.value || '';
    const remember = document.getElementById('authRememberMe')?.checked !== false;
    const gradeLevel = document.getElementById('authGradeSelect')?.value || 'ม.6';
    const targetExam = document.getElementById('authTargetExamSelect')?.value || 'A-Level & TGAT/TPAT';

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) return showAuthError('อีเมลดูไม่ถูกต้อง ลองเช็กอีกทีนะ');
    if (pass.length < 6) return showAuthError('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
    if (state.authTab === 'register') {
      if (!name) return showAuthError('ใส่ชื่อที่อยากให้แสดงด้วยนะ');
      if (pass !== confirmPass) return showAuthError('รหัสผ่านยืนยันไม่ตรงกัน กรุณาตรวจสอบอีกครั้ง');
    }

    const btn = document.getElementById('emailAuthSubmitBtn');
    btn.disabled = true;
    const res = state.authTab === 'register'
      ? await PunPlookFirebase.registerWithEmail(name, email, pass, { gradeLevel, targetExam }, remember)
      : await PunPlookFirebase.loginWithEmail(email, pass, remember);
    btn.disabled = false;

    if (!res.ok) showAuthError(res.error);
    else {
      e.target.reset();
      closeAuthModal();
      showToast(state.authTab === 'register' ? 'สมัครสมาชิกสำเร็จ ยินดีต้อนรับสู่ปันปลูกโลมา!' : 'เข้าสู่ระบบสำเร็จ', 'success');
    }
  });

  const handleLogout = async () => {
    closeNavDropdown();
    await PunPlookFirebase.logout();
    showToast('ออกจากระบบแล้ว แล้วเจอกันใหม่นะ', 'info');
  };
  ['navLogoutBtn', 'mobileLogoutBtn', 'profileLogoutBtn'].forEach((id) =>
    document.getElementById(id)?.addEventListener('click', handleLogout)
  );

  // --- Profile ---
  document.querySelectorAll('.js-profile-tab').forEach((btn) => {
    btn.addEventListener('click', () => setProfileTab(btn.dataset.profileTab));
  });
  document.querySelectorAll('.js-bookmark-filter').forEach((btn) => {
    btn.addEventListener('click', () => setBookmarkTypeFilter(btn.dataset.bookmarkFilter));
  });
  document.getElementById('profileGoPracticeBtn')?.addEventListener('click', () => goToExamCatalog(true));
  document.getElementById('emptyBrowseExamsBtn')?.addEventListener('click', () => goToExamCatalog(true));
  document.getElementById('emptyBrowseBooksBtn')?.addEventListener('click', () => {
    switchView('landing');
    if (typeof setCatalogMode === 'function') setCatalogMode('content');
  });
  document.getElementById('mistakeEmptyBrowseBtn')?.addEventListener('click', () => goToExamCatalog(true));

  document.getElementById('toggleEditNameBtn')?.addEventListener('click', () => {
    const user = PunPlookFirebase.getCurrentUser();
    if (!user) return;
    const input = document.getElementById('editNameInput');
    const gradeEl = document.getElementById('editGradeSelect');
    const targetEl = document.getElementById('editTargetExamSelect');
    input.value = user.displayName;
    if (gradeEl && state.profileMeta?.gradeLevel) gradeEl.value = state.profileMeta.gradeLevel;
    if (targetEl && state.profileMeta?.targetExam) targetEl.value = state.profileMeta.targetExam;
    document.getElementById('editNameForm').classList.remove('hidden');
    input.focus();
  });
  document.getElementById('cancelEditNameBtn')?.addEventListener('click', () => {
    document.getElementById('editNameForm').classList.add('hidden');
  });
  document.getElementById('editNameForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const newName = document.getElementById('editNameInput').value;
    const gradeLevel = document.getElementById('editGradeSelect')?.value || 'ม.6';
    const targetExam = document.getElementById('editTargetExamSelect')?.value || 'A-Level & TGAT/TPAT';

    const res = await PunPlookFirebase.updateUserDisplayName(newName);
    if (!res.ok) return showToast(res.error || 'บันทึกชื่อไม่สำเร็จ', 'info');

    await PunPlookFirebase.saveUserProfileMeta({ gradeLevel, targetExam });
    state.profileMeta = { gradeLevel, targetExam };
    renderProfileTargetBadge();

    document.getElementById('profileDisplayName').textContent = newName.trim();
    document.getElementById('editNameForm').classList.add('hidden');
    showToast('บันทึกข้อมูลโปรไฟล์เรียบร้อย', 'success');
    syncLeaderboardEntry(); // ชื่อบนกระดานอันดับอัปเดตตาม
  });

  document.getElementById('exportProfileDataBtn')?.addEventListener('click', async () => {
    const user = PunPlookFirebase.getCurrentUser();
    if (!user) return;
    const [history, bookmarks, mistakes, streak] = await Promise.all([
      PunPlookFirebase.fetchExamHistory(),
      PunPlookFirebase.fetchBookmarks(),
      PunPlookFirebase.fetchWrongQuestions(),
      PunPlookFirebase.fetchStreakData(),
    ]);
    const payload = {
      exportedAt: new Date().toISOString(),
      platform: 'PunPlookLoma (ปันปลูกโลมา)',
      student: { displayName: user.displayName, email: user.email, ...state.profileMeta },
      streak,
      bookmarks,
      wrongQuestions: mistakes,
      examHistory: history,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `punplookloma-backup-${getBangkokDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดไฟล์สำรองข้อมูลการเรียนเรียบร้อย', 'success');
  });

  // --- ความรัดกุมขณะสอบ: ป้องกันเผลอปิดแท็บ & แจ้งเตือนเมื่อสลับหน้าจอออกนอกห้องสอบ ---
  window.addEventListener('beforeunload', (e) => {
    if (state.currentView === 'exam' && !state.isSubmittingExam) {
      saveExamDraft();
      e.preventDefault();
      e.returnValue = '';
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (state.currentView !== 'exam' || state.isExamPaused || state.isSubmittingExam) return;
    if (document.hidden) {
      state.tabSwitchCount += 1;
      saveExamDraft();
    } else if (state.tabSwitchCount > 0) {
      showToast(
        `ตรวจพบการสลับหน้าจอออกจากห้องสอบ (ครั้งที่ ${state.tabSwitchCount}) — ฝึกทำรวดเดียวโดยไม่เปิดแท็บอื่นกันนะ`,
        'warn'
      );
    }
  });

  // --- Feature modules ---
  if (typeof initNotificationAndResilienceEvents === 'function') initNotificationAndResilienceEvents();
  initStreakEvents();
  initMistakeBankEvents();
  initLeaderboardEvents();
  if (typeof initChatEvents === 'function') initChatEvents();
  if (typeof initRealArchiveEvents === 'function') initRealArchiveEvents();
  if (typeof initFlashcardsEvents === 'function') initFlashcardsEvents();
  if (typeof initStudyToolkitEvents === 'function') initStudyToolkitEvents();

  // --- Auth subscription (ต้องอยู่ท้ายสุด) ---
  PunPlookFirebase.onAuthChange(handleAuthStateChange);
  PunPlookFirebase.init();
}

// ---------------------------------------------------------------------------
// 14. Bootstrap
// ---------------------------------------------------------------------------
initThemeController();
renderSubjectChips();
renderExamList();
renderResumeDraftBanner();
renderBookFilters();
renderBooksGrid();
renderStreakUI();
initEvents();
