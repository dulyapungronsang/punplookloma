/**
 * PunPlookLoma (ปันปลูกโลมา) — Smart Notification Center, Desktop Alerts & Resilience Monitor
 *
 * ดูแล:
 *  1. กระดิ่งศูนย์แจ้งเตือนในเว็บ (In-App Notification Bell & Actionable Feed)
 *  2. การแจ้งเตือนผ่านเบราว์เซอร์ (Web Notification API เมื่อผู้ใช้กดอนุญาต)
 *  3. การแจ้งเตือนเชิงรุก (Streak เสี่ยงหลุด, ข้อที่เคยทำผิดค้าง, วันสอบใกล้เข้ามา, เตือนเวลาในห้องสอบ)
 *  4. ตรวจจับสถานะอินเทอร์เน็ตหลุด/เชื่อมต่อใหม่ (Offline/Online Banner) และดักจับข้อผิดพลาดระดับ Global
 */

const NOTIF_STORAGE_PREFIX = 'punplookloma_notifs_';
const NOTIF_BROWSER_OPTIN_KEY = 'punplookloma_browser_notif_enabled';
const MAX_STORED_NOTIFS = 30;

const notifState = {
  items: [],
  isOpen: false,
  browserEnabled: false,
};

function getNotifStorageKey() {
  const uid = typeof PunPlookFirebase !== 'undefined' ? PunPlookFirebase.getCurrentUser()?.uid : null;
  return NOTIF_STORAGE_PREFIX + (uid || 'guest');
}

function loadNotifications() {
  notifState.items = safeStorageGet(localStorage, getNotifStorageKey(), []);
  if (!Array.isArray(notifState.items)) notifState.items = [];
  notifState.browserEnabled =
    Boolean(safeStorageGet(localStorage, NOTIF_BROWSER_OPTIN_KEY, false)) &&
    typeof Notification !== 'undefined' &&
    Notification.permission === 'granted';
  renderNotificationCenter();
}

function saveNotifications() {
  safeStorageSet(localStorage, getNotifStorageKey(), notifState.items.slice(0, MAX_STORED_NOTIFS));
}

/**
 * เพิ่มรายการแจ้งเตือนใหม่เข้าศูนย์แจ้งเตือน (ป้องกันการซ้ำในวันเดียวกันด้วย dedupeKey)
 * @param {{
 *   title: string,
 *   body: string,
 *   category?: 'streak'|'mistake'|'exam'|'countdown'|'chat'|'system',
 *   actionTarget?: string,
 *   actionLabel?: string,
 *   dedupeKey?: string,
 *   desktopAlso?: boolean
 * }} payload
 */
function pushAppNotification(payload) {
  if (!payload?.title) return;
  const today = getBangkokDateKey();
  const fullDedupe = payload.dedupeKey ? `${payload.dedupeKey}_${today}` : null;

  if (fullDedupe && notifState.items.some((n) => n.dedupeKey === fullDedupe)) {
    return;
  }

  const entry = {
    id: 'ntf_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
    title: sanitizePlainText(payload.title, 90),
    body: sanitizePlainText(payload.body || '', 200),
    category: payload.category || 'system',
    actionTarget: payload.actionTarget || '',
    actionLabel: payload.actionLabel || '',
    dedupeKey: fullDedupe,
    read: false,
    createdAtISO: new Date().toISOString(),
  };

  notifState.items.unshift(entry);
  notifState.items = notifState.items.slice(0, MAX_STORED_NOTIFS);
  saveNotifications();
  renderNotificationCenter();

  if (payload.desktopAlso) {
    sendDesktopNotification(entry.title, entry.body);
  }
}

function sendDesktopNotification(title, body) {
  if (!notifState.browserEnabled) return;
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  try {
    const n = new Notification(`PunPlookLoma • ${title}`, {
      body: body || '',
      tag: 'punplookloma-alert',
    });
    n.onclick = () => {
      window.focus();
      n.close();
    };
  } catch {
    // ignore unsupported environments
  }
}

async function toggleBrowserNotifications() {
  if (typeof Notification === 'undefined') {
    showToast('เบราว์เซอร์นี้ไม่รองรับการแจ้งเตือนระดับระบบปฏิบัติการ', 'warn');
    return;
  }

  if (Notification.permission === 'denied') {
    showToast('คุณปิดกั้นการแจ้งเตือนไว้ในตั้งค่าเบราว์เซอร์ สามารถกดรูปกุญแจบนแถบ URL เพื่อเปิดใหม่ได้นะ', 'warn');
    return;
  }

  if (notifState.browserEnabled) {
    notifState.browserEnabled = false;
    safeStorageSet(localStorage, NOTIF_BROWSER_OPTIN_KEY, false);
    renderNotificationCenter();
    showToast('ปิดการแจ้งเตือนผ่านเบราว์เซอร์แล้ว (ยังดูในกระดิ่งเว็บได้ตามปกติ)', 'info');
    return;
  }

  const perm = Notification.permission === 'granted' ? 'granted' : await Notification.requestPermission();
  if (perm === 'granted') {
    notifState.browserEnabled = true;
    safeStorageSet(localStorage, NOTIF_BROWSER_OPTIN_KEY, true);
    renderNotificationCenter();
    showToast('เปิดการแจ้งเตือนผ่านเบราว์เซอร์เรียบร้อย!', 'success');
    sendDesktopNotification('เปิดการแจ้งเตือนสำเร็จ', 'ระบบจะคอยเตือนเมื่อครบเวลาอ่านหนังสือหรือใกล้หมดเวลาสอบ');
  } else {
    showToast('ไม่ได้รับสิทธิ์แจ้งเตือนผ่านเบราว์เซอร์', 'info');
  }
}

function markAllNotificationsRead() {
  let changed = false;
  notifState.items.forEach((n) => {
    if (!n.read) {
      n.read = true;
      changed = true;
    }
  });
  if (changed) {
    saveNotifications();
    renderNotificationCenter();
  }
}

function clearAllNotifications() {
  notifState.items = [];
  saveNotifications();
  renderNotificationCenter();
  showToast('ล้างประวัติการแจ้งเตือนทั้งหมดแล้ว', 'info');
}

function handleNotificationAction(notifId) {
  const item = notifState.items.find((n) => n.id === notifId);
  if (!item) return;
  item.read = true;
  saveNotifications();
  renderNotificationCenter();
  closeNotificationDropdown();

  const target = item.actionTarget;
  if (target === 'mistakes') openProfileDashboard('mistakes');
  else if (target === 'bookmarks') openProfileDashboard('bookmarks');
  else if (target === 'goal' || target === 'streak') openProfileDashboard('goal');
  else if (target === 'stats') openProfileDashboard('stats');
  else if (target === 'toolkit') switchView('toolkit');
  else if (target === 'leaderboard') openLeaderboardView();
  else if (target === 'chat' && typeof toggleChatDrawer === 'function') toggleChatDrawer(true);
  else if (target === 'exams') goToExamCatalog(true);
}

/**
 * สร้างการแจ้งเตือนเชิงรุกอัจฉริยะหลังโหลดข้อมูลผู้ใช้ (เตือน Streak, ข้อที่เคยผิดค้าง, และวันสอบใกล้ถึง)
 */
function evaluateProactiveStudyNudges() {
  const user = typeof PunPlookFirebase !== 'undefined' ? PunPlookFirebase.getCurrentUser() : null;

  // 1. เช็กวันสอบเป้าหมายส่วนตัวที่ตั้งไว้ (แจ้งแม้ยังไม่ล็อกอิน)
  try {
    const customGoal = safeStorageGet(localStorage, 'punplookloma_custom_exam_countdown', null);
    if (customGoal?.title && customGoal?.dateISO) {
      const [cy, cm, cd] = customGoal.dateISO.split('-').map(Number);
      const now = new Date();
      const todayMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const diffDays = Math.ceil((new Date(cy, cm - 1, cd).getTime() - todayMs) / 86400000);
      if (diffDays >= 0 && diffDays <= 30) {
        pushAppNotification({
          title: diffDays === 0 ? `วันนี้ถึงวันสอบ "${customGoal.title}" แล้ว!` : `อีก ${diffDays} วันจะถึง "${customGoal.title}"`,
          body: 'แวะเช็กแผนคะแนนเป้าหมายหรือจับเวลาทบทวนสรุปสักรอบกัน',
          category: 'countdown',
          actionTarget: 'toolkit',
          actionLabel: 'เปิดแผนสอบ',
          dedupeKey: `countdown_${customGoal.dateISO}`,
        });
      }
    }
  } catch {
    // ignore
  }

  if (!user) return;

  // 2. เช็ก Streak เสี่ยงหลุด (มี Streak สะสมอยู่ แต่วันนี้ยังทำไม่ครบเป้า)
  if (typeof streakState !== 'undefined' && streakState.data) {
    const d = normalizeStreakData(streakState.data);
    const today = getBangkokDateKey();
    const met = Boolean(d.weeklyActivity?.[today]);
    const left = Math.max(0, d.dailyGoalQuestions - d.todayCompletedQuestions);
    if (!met && left > 0) {
      pushAppNotification({
        title: d.currentStreak > 0 ? `รักษา Streak ${d.currentStreak} วันของคุณไว้!` : 'มาเริ่มสะสม Streak วันแรกกัน',
        body: `วันนี้ทำอีกแค่ ${left} ข้อก็จะครบเป้าหมายรายวัน (${d.dailyGoalQuestions} ข้อ/วัน)`,
        category: 'streak',
        actionTarget: 'exams',
        actionLabel: 'ไปทำโจทย์',
        dedupeKey: 'streak_daily_nudge',
      });
    }
  }

  // 3. เช็กคลังข้อที่เคยทำผิดที่ยังรอแก้ตัว
  if (typeof getUnmasteredMistakeCount === 'function') {
    const unmastered = getUnmasteredMistakeCount();
    if (unmastered > 0) {
      pushAppNotification({
        title: `มีโจทย์รอแก้ตัวอยู่ ${unmastered} ข้อ`,
        body: 'การกลับไปซ้อมข้อที่เคยพลาดช่วยให้ไม่เสียคะแนนจุดเดิมซ้ำในห้องสอบจริง',
        category: 'mistake',
        actionTarget: 'mistakes',
        actionLabel: 'ซ้อมข้อที่เคยผิด',
        dedupeKey: `mistakes_pending_${unmastered}`,
      });
    }
  }
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
const NOTIF_CATEGORY_BADGES = {
  streak: { bg: 'bg-amber-50 text-amber-700', label: 'วินัยรายวัน' },
  mistake: { bg: 'bg-rose-50 text-rose-700', label: 'คลังข้อผิด' },
  exam: { bg: 'bg-[#E0F2FE] text-[#0284C7]', label: 'ผลการสอบ' },
  countdown: { bg: 'bg-violet-50 text-violet-700', label: 'วันสอบ' },
  chat: { bg: 'bg-emerald-50 text-emerald-700', label: 'ห้องแชท' },
  system: { bg: 'bg-slate-100 text-slate-600', label: 'ระบบ' },
};

function renderNotificationCenter() {
  const badge = document.getElementById('navNotifBadge');
  const listEl = document.getElementById('notifListContainer');
  const optBtn = document.getElementById('toggleBrowserNotifBtn');

  const unread = notifState.items.filter((n) => !n.read).length;
  if (badge) {
    badge.textContent = unread > 9 ? '9+' : String(unread);
    badge.classList.toggle('hidden', unread === 0);
  }

  if (optBtn) {
    optBtn.textContent = notifState.browserEnabled ? 'แจ้งเตือนเบราว์เซอร์: เปิดอยู่ ✓' : 'เปิดแจ้งเตือนเบราว์เซอร์';
    optBtn.className = notifState.browserEnabled
      ? 'text-xs font-heading font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md cursor-pointer'
      : 'text-xs font-heading font-medium text-dolphin bg-[#E0F2FE]/70 hover:bg-[#E0F2FE] px-2.5 py-1 rounded-md cursor-pointer';
  }

  if (!listEl) return;

  if (!notifState.items.length) {
    listEl.innerHTML = `
      <div class="py-10 px-4 text-center space-y-1">
        <p class="font-heading text-sm font-medium text-ink">ยังไม่มีการแจ้งเตือนใหม่</p>
        <p class="text-xs text-slate-500">ระบบจะคอยแจ้งความคืบหน้า Streak วันสอบ และข้อที่ควรทบทวนให้ที่นี่</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = notifState.items
    .map((n) => {
      const cat = NOTIF_CATEGORY_BADGES[n.category] || NOTIF_CATEGORY_BADGES.system;
      const timeStr = formatThaiDate(n.createdAtISO, true);
      return `
        <div data-notif-id="${escapeHtml(n.id)}"
          class="px-4 py-3 border-b border-slate-100 last:border-b-0 ${
            n.read ? 'bg-white' : 'bg-[#E0F2FE]/35'
          } hover:bg-surface transition cursor-pointer">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="badge ${cat.bg}">${cat.label}</span>
            <span class="text-[11px] text-slate-400">${escapeHtml(timeStr)}</span>
          </div>
          <p class="font-heading text-xs sm:text-sm ${n.read ? 'font-medium text-slate-700' : 'font-semibold text-ink'} leading-snug">
            ${!n.read ? '<span class="inline-block w-1.5 h-1.5 rounded-full bg-[#0284C7] mr-1 align-middle"></span>' : ''}${escapeHtml(n.title)}
          </p>
          ${n.body ? `<p class="text-xs text-slate-500 mt-0.5 leading-relaxed">${escapeHtml(n.body)}</p>` : ''}
          ${n.actionLabel ? `<span class="inline-block mt-1.5 text-xs font-heading font-medium text-dolphin">${escapeHtml(n.actionLabel)} →</span>` : ''}
        </div>
      `;
    })
    .join('');
}

function toggleNotificationDropdown(force) {
  const dd = document.getElementById('notifDropdown');
  const btn = document.getElementById('navNotifBtn');
  if (!dd) return;
  const next = typeof force === 'boolean' ? force : dd.classList.contains('hidden');
  notifState.isOpen = next;
  dd.classList.toggle('hidden', !next);
  btn?.setAttribute('aria-expanded', String(next));
}

function closeNotificationDropdown() {
  toggleNotificationDropdown(false);
}

// ---------------------------------------------------------------------------
// Network Offline / Online & Global Error Resilience
// ---------------------------------------------------------------------------
function updateNetworkBanner() {
  const banner = document.getElementById('offlineStatusBanner');
  const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
  banner?.classList.toggle('hidden', !isOffline);
}

function initNotificationAndResilienceEvents() {
  loadNotifications();
  updateNetworkBanner();

  document.getElementById('navNotifBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeNavDropdown();
    toggleNotificationDropdown();
  });

  document.getElementById('markAllNotifsReadBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    markAllNotificationsRead();
  });

  document.getElementById('clearNotifsBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    clearAllNotifications();
  });

  document.getElementById('toggleBrowserNotifBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleBrowserNotifications();
  });

  document.getElementById('notifListContainer')?.addEventListener('click', (e) => {
    const row = e.target.closest('[data-notif-id]');
    if (row) handleNotificationAction(row.dataset.notifId);
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#navNotifWrap')) closeNotificationDropdown();
  });

  window.addEventListener('offline', () => {
    updateNetworkBanner();
    showToast('สัญญาณอินเทอร์เน็ตขาดหาย — ยังทำข้อสอบและเปิดอ่านไฟล์ในเครื่องได้ตามปกติ', 'warn');
  });

  window.addEventListener('online', () => {
    updateNetworkBanner();
    showToast('กลับมาออนไลน์แล้ว ระบบพร้อมซิงก์ข้อมูลตามปกติ', 'success');
  });

  // ดักจับข้อผิดพลาดระดับ Global ไม่ให้แอปค้างเงียบ ๆ
  window.addEventListener('unhandledrejection', (e) => {
    console.warn('Handled async rejection safely:', e.reason);
  });
}
