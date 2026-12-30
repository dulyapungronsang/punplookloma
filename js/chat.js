/**
 * PunPlookLoma (ปันปลูกโลมา) — Real-Time Community Chat Controller
 * (แชทพูดคุย & ถาม-ตอบโจทย์: ห้องรวมทั้งประเทศ + ห้องประจำจังหวัดจาก IP Geolocation)
 */

const CHAT_PROVINCE_OVERRIDE_KEY = 'punplookloma_chat_province_override';
const CHAT_IP_CACHE_KEY = 'punplookloma_chat_ip_province';
const CHAT_COOLDOWN_MS = 2000;
const CHAT_MAX_LENGTH = 300;

const chatState = {
  isOpen: false,
  activeTab: 'national', // 'national' | 'province'
  detectedProvinceCode: 'bangkok',
  ipLookupDone: false,
  ipWasDetected: false,
  activeProvinceCode: 'bangkok',
  isManualOverride: false,
  unsubscribe: null,
  messages: [],
  initialLoadForRoom: true,
  lastKnownMessageId: null,
  unreadCount: 0,
  lastSentAt: 0,
  cooldownTimer: null,
};

function updateChatUnreadBadges() {
  const fabBadge = document.getElementById('chatUnreadBadge');
  const navDot = document.getElementById('navChatUnreadBadge');
  const n = chatState.unreadCount;
  if (fabBadge) {
    fabBadge.textContent = n > 9 ? '9+' : String(n);
    fabBadge.classList.toggle('hidden', n <= 0);
  }
  if (navDot) {
    navDot.textContent = n > 9 ? '9+' : String(n);
    navDot.classList.toggle('hidden', n <= 0);
  }
}

// ---------------------------------------------------------------------------
// 1. IP Geolocation & 77-Province Selector
// ---------------------------------------------------------------------------
async function fetchJsonWithTimeout(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

async function detectUserProvinceViaIP() {
  if (chatState.ipLookupDone) return;

  // เช็กว่าผู้ใช้เคยเลือกจังหวัดเองไว้หรือไม่
  try {
    const savedOverride = localStorage.getItem(CHAT_PROVINCE_OVERRIDE_KEY);
    if (savedOverride && THAI_PROVINCES.some((p) => p.code === savedOverride)) {
      chatState.activeProvinceCode = savedOverride;
      chatState.isManualOverride = true;
    }
  } catch {
    // ignore storage errors
  }

  // เช็ก cache ของ session นี้ก่อนเพื่อไม่ยิง API ซ้ำเกินจำเป็น
  try {
    const cachedIpCode = sessionStorage.getItem(CHAT_IP_CACHE_KEY);
    if (cachedIpCode && THAI_PROVINCES.some((p) => p.code === cachedIpCode)) {
      chatState.detectedProvinceCode = cachedIpCode;
      chatState.ipWasDetected = true;
      chatState.ipLookupDone = true;
      if (!chatState.isManualOverride) chatState.activeProvinceCode = cachedIpCode;
      updateChatProvinceUI();
      return;
    }
  } catch {
    // ignore storage errors
  }

  let matched = null;
  try {
    const data = await fetchJsonWithTimeout('https://ipwho.is/');
    if (data && data.success !== false) {
      matched = resolveThaiProvinceFromGeo(data);
    }
  } catch {
    // ลอง fallback ไปยัง ipapi.co
  }

  if (!matched) {
    try {
      const data2 = await fetchJsonWithTimeout('https://ipapi.co/json/');
      if (data2 && !data2.error) {
        matched = resolveThaiProvinceFromGeo(data2);
      }
    } catch {
      // หากออฟไลน์หรือถูกบล็อก ใช้กรุงเทพมหานครเป็นค่าเริ่มต้น
    }
  }

  chatState.ipLookupDone = true;
  if (matched) {
    chatState.detectedProvinceCode = matched.code;
    chatState.ipWasDetected = true;
    try {
      sessionStorage.setItem(CHAT_IP_CACHE_KEY, matched.code);
    } catch {
      // ignore
    }
  } else {
    chatState.detectedProvinceCode = DEFAULT_PROVINCE.code;
    chatState.ipWasDetected = false;
  }

  if (!chatState.isManualOverride) {
    chatState.activeProvinceCode = chatState.detectedProvinceCode;
    if (chatState.isOpen && chatState.activeTab === 'province') {
      subscribeActiveChatRoom();
    }
  }

  updateChatProvinceUI();
}

function populateProvinceDropdown() {
  const select = document.getElementById('chatProvinceSelect');
  if (!select) return;
  select.innerHTML = THAI_PROVINCES.map(
    (p) => `<option value="${escapeHtml(p.code)}">${escapeHtml(p.name)}</option>`
  ).join('');
  select.value = chatState.activeProvinceCode;
}

function updateChatProvinceUI() {
  const activeProv = getProvinceByCode(chatState.activeProvinceCode);
  const detectedProv = getProvinceByCode(chatState.detectedProvinceCode);

  const select = document.getElementById('chatProvinceSelect');
  if (select && select.value !== activeProv.code) {
    select.value = activeProv.code;
  }

  const tabLabel = document.getElementById('chatProvinceTabLabel');
  if (tabLabel) {
    tabLabel.textContent = `แชทจังหวัด${activeProv.name}`;
  }

  const fabSub = document.getElementById('chatFabProvinceHint');
  if (fabSub) {
    fabSub.textContent = activeProv.name;
  }

  const geoBadge = document.getElementById('chatGeoStatusText');
  if (geoBadge) {
    if (!chatState.ipLookupDone) {
      geoBadge.textContent = 'กำลังตรวจหาพื้นที่จาก IP…';
    } else if (chatState.isManualOverride && activeProv.code !== detectedProv.code) {
      geoBadge.textContent = `เลือกพื้นที่: ${activeProv.name} (ตรวจพบจาก IP: ${detectedProv.name})`;
    } else if (chatState.ipWasDetected) {
      geoBadge.textContent = `ตรวจพบพื้นที่จาก IP: ${detectedProv.name}`;
    } else {
      geoBadge.textContent = `ตรวจพบพื้นที่จาก IP: ${DEFAULT_PROVINCE.name}`;
    }
  }

  const descEl = document.getElementById('chatRoomDescription');
  if (descEl) {
    descEl.textContent =
      chatState.activeTab === 'national'
        ? 'พูดคุย แลกเปลี่ยนแนวข้อสอบ และหาเพื่อนอ่านหนังสือจากทั่วประเทศ'
        : `พูดคุย ถาม-ตอบโจทย์ และหาเพื่อนติวในจังหวัด${activeProv.name}`;
  }
}

function handleManualProvinceChange(newCode) {
  const prov = getProvinceByCode(newCode);
  chatState.activeProvinceCode = prov.code;
  chatState.isManualOverride = true;
  try {
    localStorage.setItem(CHAT_PROVINCE_OVERRIDE_KEY, prov.code);
  } catch {
    // ignore
  }
  updateChatProvinceUI();

  // สลับไปยังแท็บแชทจังหวัดที่เพิ่งเลือกทันที
  if (chatState.activeTab !== 'province') {
    setChatRoomTab('province');
  } else {
    subscribeActiveChatRoom();
  }
}

// ---------------------------------------------------------------------------
// 2. Room Subscription & Message Rendering
// ---------------------------------------------------------------------------
function getActiveRoomId() {
  return chatState.activeTab === 'province'
    ? `province_${chatState.activeProvinceCode}`
    : 'thailand';
}

function unsubscribeChatRoom() {
  if (typeof chatState.unsubscribe === 'function') {
    chatState.unsubscribe();
    chatState.unsubscribe = null;
  }
}

function subscribeActiveChatRoom() {
  unsubscribeChatRoom();
  chatState.initialLoadForRoom = true;

  const listEl = document.getElementById('chatMessagesList');
  if (listEl) {
    listEl.innerHTML = '<p class="py-10 text-center text-xs text-slate-400">กำลังเชื่อมต่อห้องแชท…</p>';
  }

  const roomId = getActiveRoomId();
  chatState.unsubscribe = PunPlookFirebase.subscribeChatRoom(roomId, (messages) => {
    const newest = messages[messages.length - 1];
    const myUid = PunPlookFirebase.getCurrentUser()?.uid;
    if (
      !chatState.initialLoadForRoom &&
      !chatState.isOpen &&
      newest &&
      newest.id !== chatState.lastKnownMessageId &&
      newest.uid !== myUid
    ) {
      chatState.unreadCount += 1;
      updateChatUnreadBadges();
    }
    if (newest) chatState.lastKnownMessageId = newest.id;
    chatState.messages = messages;
    if (chatState.isOpen) {
      renderChatMessages(chatState.initialLoadForRoom);
    }
    chatState.initialLoadForRoom = false;
  });
}

function formatChatTimestamp(iso) {
  if (!iso) return '';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '';

  const timeStr = dt.toLocaleTimeString('th-TH', {
    timeZone: APP_TIMEZONE,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const msgDay = getBangkokDateKey(dt);
  const today = getBangkokDateKey();
  if (msgDay === today) return timeStr;

  const dateStr = dt.toLocaleDateString('th-TH', {
    timeZone: APP_TIMEZONE,
    day: 'numeric',
    month: 'short',
  });
  return `${dateStr} ${timeStr}`;
}

function renderChatMessages(instantScroll = false) {
  const listEl = document.getElementById('chatMessagesList');
  if (!listEl) return;

  const myUid = PunPlookFirebase.getCurrentUser()?.uid || null;
  const msgs = chatState.messages;

  if (!msgs.length) {
    listEl.innerHTML = `
      <div class="py-12 px-4 text-center space-y-1.5">
        <p class="font-heading text-sm font-medium text-ink">ยังไม่มีข้อความในห้องนี้</p>
        <p class="text-xs text-slate-500">ทักทายเพื่อน ๆ หรือโยนโจทย์ที่สงสัยมาคุยกันเป็นคนแรกได้เลย</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = msgs
    .map((m) => {
      const isMine = Boolean(myUid && m.uid === myUid);
      const timeLabel = formatChatTimestamp(m.createdAtISO);
      const streak = Number(m.senderStreak || 0);

      if (isMine) {
        return `
          <div class="flex flex-col items-end gap-1">
            <div class="max-w-[82%] px-3.5 py-2.5 bg-[#5b21b6] text-white rounded-2xl rounded-br-sm text-sm leading-relaxed break-words whitespace-pre-wrap shadow-sm">${escapeHtml(m.text)}</div>
            <span class="text-[11px] text-slate-400 pr-1">${escapeHtml(timeLabel)}</span>
          </div>
        `;
      }

      const streakBadge =
        streak > 0
          ? `<span class="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full bg-[#E0F2FE] text-[#0284C7] font-heading text-[11px] font-semibold" title="ฝึกต่อเนื่อง ${streak} วัน">🔥 ${formatNumber(streak)}</span>`
          : '';

      return `
        <div class="group flex flex-col items-start gap-1">
          <div class="flex items-center gap-1.5 pl-1">
            <span class="font-heading text-xs font-medium text-slate-700 truncate max-w-[170px]">${escapeHtml(m.senderName)}</span>
            ${streakBadge}
            <span class="text-[11px] text-slate-400">${escapeHtml(timeLabel)}</span>
            <button type="button" data-chat-reply="${escapeHtml(m.senderName)}" class="opacity-0 group-hover:opacity-100 focus:opacity-100 text-[11px] text-dolphin hover:underline transition cursor-pointer">ตอบกลับ</button>
          </div>
          <div class="max-w-[82%] px-3.5 py-2.5 bg-[#FFFFFF] border border-slate-200 text-ink rounded-2xl rounded-bl-sm text-sm leading-relaxed break-words whitespace-pre-wrap">${escapeHtml(m.text)}</div>
        </div>
      `;
    })
    .join('');

  requestAnimationFrame(() => {
    listEl.scrollTo({
      top: listEl.scrollHeight,
      behavior: instantScroll ? 'auto' : 'smooth',
    });
  });
}

// ---------------------------------------------------------------------------
// 3. Drawer Open/Close, Room Tabs & Auth Sync
// ---------------------------------------------------------------------------
function setChatRoomTab(tab) {
  chatState.activeTab = tab === 'province' ? 'province' : 'national';
  document.querySelectorAll('.js-chat-room-tab').forEach((btn) => {
    const active = btn.dataset.chatTab === chatState.activeTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  updateChatProvinceUI();
  if (chatState.isOpen) {
    subscribeActiveChatRoom();
  }
}

function toggleChatDrawer(forceOpen) {
  const next = typeof forceOpen === 'boolean' ? forceOpen : !chatState.isOpen;
  chatState.isOpen = next;

  const drawer = document.getElementById('chatDrawer');
  const backdrop = document.getElementById('chatBackdrop');
  const fab = document.getElementById('chatFabBtn');

  drawer?.classList.toggle('hidden', !next);
  backdrop?.classList.toggle('hidden', !next);
  fab?.setAttribute('aria-expanded', String(next));

  if (next) {
    chatState.unreadCount = 0;
    updateChatUnreadBadges();
    document.getElementById('mobileMenu')?.classList.add('hidden');
    updateChatProvinceUI();
    detectUserProvinceViaIP();
    // syncChatAuthUI จะเรียก subscribeActiveChatRoom() ให้อัตโนมัติ (ไม่สมัครซ้ำ 2 รอบ)
    syncChatAuthUI();
    setTimeout(() => document.getElementById('chatMessageInput')?.focus(), 80);
  }
  // คง listener เบา ๆ ไว้เพื่อคอยนับข้อความใหม่บนปุ่มห้องแชทขณะพับเก็บ
}

/** ซ่อนปุ่มและปิดแชทอัตโนมัติระหว่างอยู่ในห้องสอบ (Zen Exam Mode) */
function setChatZenHidden(isZen) {
  if (isZen && chatState.isOpen) {
    toggleChatDrawer(false);
  }
  document.getElementById('chatFabBtn')?.classList.toggle('hidden', isZen);
}

function syncChatAuthUI() {
  const user = PunPlookFirebase.getCurrentUser();
  document.getElementById('chatGuestPrompt')?.classList.toggle('hidden', Boolean(user));
  document.getElementById('chatComposerForm')?.classList.toggle('hidden', !user);

  if (chatState.isOpen) {
    // Re-subscribe เผื่อสลับโหมด user / demo และจัดตำแหน่งฟองข้อความของตัวเองใหม่
    subscribeActiveChatRoom();
  }
}

// ---------------------------------------------------------------------------
// 4. Sending Messages (Auth Guard + 2s Cooldown + Profanity Filter)
// ---------------------------------------------------------------------------
function showChatInlineHint(msg, isError = false) {
  const el = document.getElementById('chatStatusHint');
  if (!el) return;
  el.textContent = msg;
  el.className = isError ? 'text-xs text-rose-600' : 'text-xs text-slate-400';
}

function updateCharCounter() {
  const input = document.getElementById('chatMessageInput');
  const counter = document.getElementById('chatCharCounter');
  if (!input || !counter) return;
  const len = input.value.length;
  counter.textContent = `${len}/${CHAT_MAX_LENGTH}`;
  counter.classList.toggle('text-rose-600', len >= CHAT_MAX_LENGTH);
}

async function handleChatSubmit(e) {
  e.preventDefault();

  const user = PunPlookFirebase.getCurrentUser();
  if (!user) {
    openAuthModal('login', 'เข้าสู่ระบบเพื่อร่วมพูดคุยกับเพื่อนๆ');
    return;
  }

  const input = document.getElementById('chatMessageInput');
  const sendBtn = document.getElementById('chatSendBtn');
  if (!input || !sendBtn) return;

  const text = typeof sanitizePlainText === 'function' ? sanitizePlainText(input.value, CHAT_MAX_LENGTH + 5) : input.value.trim();
  if (!text) return;

  if (text.length > CHAT_MAX_LENGTH) {
    showChatInlineHint(`ข้อความต้องไม่เกิน ${CHAT_MAX_LENGTH} ตัวอักษร`, true);
    return;
  }

  // Cooldown 2 วินาทีป้องกันสแปม
  const elapsed = Date.now() - chatState.lastSentAt;
  if (elapsed < CHAT_COOLDOWN_MS) {
    const waitSec = Math.ceil((CHAT_COOLDOWN_MS - elapsed) / 1000);
    showChatInlineHint(`รออีก ${waitSec} วินาทีค่อยส่งข้อความถัดไปนะ`, true);
    return;
  }

  // ตัวกรองคำไม่สุภาพ (ไทย / อังกฤษ)
  if (containsProfanity(text)) {
    showChatInlineHint('ใช้ถ้อยคำสุภาพในการพูดคุยกับเพื่อน ๆ นะ', true);
    showToast('กรุณาใช้ถ้อยคำสุภาพในการพูดคุยกับเพื่อน ๆ', 'info');
    return;
  }

  sendBtn.disabled = true;
  const streak = typeof getCurrentStreakValue === 'function' ? getCurrentStreakValue() : 0;
  const res = await PunPlookFirebase.sendChatMessage(getActiveRoomId(), {
    text,
    senderStreak: streak,
  });

  if (!res.ok) {
    sendBtn.disabled = false;
    showChatInlineHint(res.error || 'ส่งข้อความไม่สำเร็จ ลองใหม่อีกครั้ง', true);
    return;
  }

  chatState.lastSentAt = Date.now();
  input.value = '';
  updateCharCounter();
  showChatInlineHint('กด Enter เพื่อส่งข้อความ');

  // ปลดล็อกปุ่มส่งหลังครบ Cooldown 2 วินาที
  clearTimeout(chatState.cooldownTimer);
  chatState.cooldownTimer = setTimeout(() => {
    sendBtn.disabled = false;
  }, CHAT_COOLDOWN_MS);
}

// ---------------------------------------------------------------------------
// 5. Event Initialization
// ---------------------------------------------------------------------------
function initChatEvents() {
  populateProvinceDropdown();
  updateChatProvinceUI();

  // ตรวจจับจังหวัดจาก IP และเริ่มติดตามข้อความใหม่เบื้องหลัง
  detectUserProvinceViaIP();
  subscribeActiveChatRoom();

  ['navChatBtn', 'mobileChatBtn', 'chatFabBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => toggleChatDrawer());
  });

  document.getElementById('closeChatDrawerBtn')?.addEventListener('click', () => toggleChatDrawer(false));
  document.getElementById('chatBackdrop')?.addEventListener('click', () => toggleChatDrawer(false));

  document.querySelectorAll('.js-chat-room-tab').forEach((btn) => {
    btn.addEventListener('click', () => setChatRoomTab(btn.dataset.chatTab));
  });

  document.getElementById('chatProvinceSelect')?.addEventListener('change', (e) => {
    handleManualProvinceChange(e.target.value);
  });

  document.getElementById('chatGuestLoginBtn')?.addEventListener('click', () => {
    openAuthModal('login', 'เข้าสู่ระบบเพื่อร่วมพูดคุยกับเพื่อนๆ');
  });

  document.getElementById('chatMessageInput')?.addEventListener('input', () => {
    updateCharCounter();
    showChatInlineHint('กด Enter เพื่อส่งข้อความ');
  });

  document.getElementById('chatComposerForm')?.addEventListener('submit', handleChatSubmit);

  // คลิก "ตอบกลับ" เพื่ออ้างอิง @ชื่อเพื่อน หรือคลิกปุ่มแท็กวิชาด่วน
  document.getElementById('chatMessagesList')?.addEventListener('click', (e) => {
    const replyBtn = e.target.closest('[data-chat-reply]');
    if (!replyBtn) return;
    if (!PunPlookFirebase.getCurrentUser()) {
      openAuthModal('login', 'เข้าสู่ระบบเพื่อร่วมพูดคุยกับเพื่อนๆ');
      return;
    }
    const input = document.getElementById('chatMessageInput');
    if (!input) return;
    const prefix = `@${replyBtn.dataset.chatReply} `;
    if (!input.value.startsWith(prefix)) {
      input.value = (prefix + input.value).slice(0, CHAT_MAX_LENGTH);
    }
    updateCharCounter();
    input.focus();
  });

  document.getElementById('chatQuickTags')?.addEventListener('click', (e) => {
    const tagBtn = e.target.closest('[data-chat-tag]');
    if (!tagBtn) return;
    const input = document.getElementById('chatMessageInput');
    if (!input) return;
    const tag = tagBtn.dataset.chatTag;
    if (!input.value.includes(tag.trim())) {
      input.value = (tag + input.value).slice(0, CHAT_MAX_LENGTH);
      updateCharCounter();
    }
    input.focus();
  });
}
