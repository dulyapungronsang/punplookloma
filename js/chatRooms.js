/* ============================================================================
 * chatRooms.js
 * ระบบแชทส่วนตัว (DM 1-on-1) และแชทกลุ่มติว (Study Groups)
 * - Version 1.0: เริ่มต้นสะอาด 100% ข้อมูลจริงจากผู้ใช้งาน
 * - บันทึกใน localStorage (`punplook_chat_rooms_v1`) พร้อมรหัสเชิญเข้าร่วมกลุ่ม
 * - ซิงก์สลับแท็บกับ #chatDrawer เดิมได้อย่างแนบเนียน (ทั้งประเทศ | จังหวัด | ส่วนตัว | กลุ่ม)
 * ============================================================================ */

(function () {
  const STORAGE_KEY = 'punplook_chat_rooms_v1';
  const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('punplook_chat_rooms_v1') : null;

  const uiState = {
    mode: 'public', // 'public' | 'dm' | 'group'
    activeRoomId: null,
    activeFsRoomId: null,
    remoteMessages: [],
    unsubRoom: null,
  };

  function getFsRoomId(room) {
    const code = String(room?.inviteCode || room?.id || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return `room_${code}`.slice(0, 60);
  }

  function stopRoomSubscription() {
    if (typeof uiState.unsubRoom === 'function') {
      try { uiState.unsubRoom(); } catch { /* ignore */ }
    }
    uiState.unsubRoom = null;
    uiState.activeFsRoomId = null;
    uiState.remoteMessages = [];
  }

  function startRoomSubscription(room) {
    const fsId = getFsRoomId(room);
    if (uiState.activeFsRoomId === fsId && uiState.unsubRoom) return;
    stopRoomSubscription();
    if (!window.FirebaseService?.isFirestoreReady || !window.FirebaseService.isFirestoreReady()) return;
    uiState.activeFsRoomId = fsId;
    uiState.unsubRoom = window.FirebaseService.subscribeChatRoom(fsId, (msgs) => {
      if (uiState.activeFsRoomId !== fsId) return;
      uiState.remoteMessages = (Array.isArray(msgs) ? msgs : []).map((m) => ({
        id: m.id,
        senderId: m.uid || '',
        senderName: m.senderName || 'เพื่อนร่วมห้อง',
        text: m.text || '',
        ts: m.createdAtISO ? Date.parse(m.createdAtISO) : (m.ts || Date.now()),
      }));
      // Re-render only the messages scroll area to preserve composer focus
      const scrollEl = document.getElementById('erMessagesScroll');
      if (scrollEl && uiState.activeRoomId === room.id) {
        const me = getCurrentSender();
        scrollEl.innerHTML = uiState.remoteMessages.length === 0
          ? `<div class="h-full flex flex-col items-center justify-center text-center py-10 text-slate-400 space-y-1">
               <p class="text-2xl">${uiState.mode === 'dm' ? '💬' : '📚'}</p>
               <p class="font-heading text-xs font-medium text-slate-600">ยังไม่มีข้อความในห้องนี้</p>
               <p class="text-[11px]">เริ่มทักทายหรือส่งโจทย์มาคุยกันได้เลยครับ (ซิงก์เรียลไทม์)</p>
             </div>`
          : uiState.remoteMessages.map((m) => {
              const mine = m.senderId === me.id;
              return `
                <div class="flex flex-col ${mine ? 'items-end' : 'items-start'}">
                  <div class="max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-sm ${
                    mine ? 'bg-[#681F7A] text-white rounded-br-sm' : 'bg-white border border-slate-200 text-ink rounded-bl-sm'
                  }">
                    ${!mine ? `<p class="text-[10px] font-heading font-semibold text-sky-700 mb-0.5">${esc(m.senderName)}</p>` : ''}
                    <p class="break-words whitespace-pre-wrap">${esc(m.text)}</p>
                  </div>
                  <span class="text-[10px] text-slate-400 mt-0.5 px-1">${formatTime(m.ts)}</span>
                </div>`;
            }).join('');
        scrollEl.scrollTop = scrollEl.scrollHeight;
      }
    });
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && Array.isArray(parsed.dmRooms) && Array.isArray(parsed.groupRooms)) {
        return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return { dmRooms: [], groupRooms: [] };
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      bc?.postMessage({ type: 'sync', ts: Date.now() });
    } catch {
      // ignore quota errors
    }
  }

  function getCurrentSender() {
    const u = typeof state !== 'undefined' && state.currentUser ? state.currentUser : null;
    if (u) {
      return {
        id: u.uid || u.id || u.email || 'me',
        name: u.displayName || u.name || (u.email ? u.email.split('@')[0] : 'ฉัน'),
        email: u.email || '',
      };
    }
    return { id: 'guest_local', name: 'ฉัน (ผู้เยี่ยมชม)', email: '' };
  }

  function genInviteCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let out = 'PL-';
    for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)];
    return out;
  }

  function formatTime(ts) {
    try {
      return new Date(ts).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  }

  function getActiveCollection(store) {
    return uiState.mode === 'dm' ? store.dmRooms : store.groupRooms;
  }

  function setDrawerMode(mode) {
    uiState.mode = mode; // 'public' | 'dm' | 'group'
    uiState.activeRoomId = null;
    stopRoomSubscription();

    const isExtra = mode === 'dm' || mode === 'group';
    const msgList = document.getElementById('chatMessagesList');
    const guestPrompt = document.getElementById('chatGuestPrompt');
    const composer = document.getElementById('chatComposerForm');
    const extraWrap = document.getElementById('chatExtraRoomsPanel');
    const geoRow = document.getElementById('chatProvinceSelect')?.closest('.flex');

    document.querySelectorAll('.js-extra-chat-tab').forEach((btn) => {
      const active = btn.dataset.extraChatTab === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (isExtra) {
      document.querySelectorAll('.js-chat-room-tab').forEach((btn) => {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });
      msgList?.classList.add('hidden');
      guestPrompt?.classList.add('hidden');
      composer?.classList.add('hidden');
      if (geoRow) geoRow.classList.add('hidden');
      extraWrap?.classList.remove('hidden');

      const desc = document.getElementById('chatRoomDescription');
      if (desc) {
        desc.textContent = mode === 'dm'
          ? 'แชทส่วนตัวแบบ 1 ต่อ 1 — สร้างห้องคุยกับเพื่อนหรือส่งรหัสเชิญได้ทันที (v1.0)'
          : 'แชทกลุ่มติวหนังสือ — สร้างกลุ่มแยกวิชา เชิญเพื่อนด้วยรหัสกลุ่ม (v1.0)';
      }
      renderExtraPanel();
    } else {
      extraWrap?.classList.add('hidden');
      msgList?.classList.remove('hidden');
      if (geoRow) geoRow.classList.remove('hidden');
      if (typeof syncChatAuthState === 'function') syncChatAuthState();
      else {
        const loggedIn = typeof state !== 'undefined' && Boolean(state.currentUser);
        guestPrompt?.classList.toggle('hidden', loggedIn);
        composer?.classList.toggle('hidden', !loggedIn);
      }
    }
  }

  function renderExtraPanel() {
    const panel = document.getElementById('chatExtraRoomsPanel');
    if (!panel) return;
    const store = loadStore();
    const rooms = getActiveCollection(store);
    const isDm = uiState.mode === 'dm';

    // View B: Active room conversation thread
    if (uiState.activeRoomId) {
      const room = rooms.find((r) => r.id === uiState.activeRoomId);
      if (!room) {
        uiState.activeRoomId = null;
        renderExtraPanel();
        return;
      }

      const useRemote = Boolean(window.FirebaseService?.isFirestoreReady && window.FirebaseService.isFirestoreReady());
      if (useRemote) startRoomSubscription(room);
      const msgs = useRemote && uiState.remoteMessages.length > 0
        ? uiState.remoteMessages
        : (Array.isArray(room.messages) ? room.messages : []);
      const me = getCurrentSender();

      panel.innerHTML = `
        <div class="flex flex-col h-full">
          <div class="px-3 py-2.5 bg-white border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
            <div class="flex items-center gap-2 min-w-0">
              <button type="button" id="erBackBtn" class="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 shrink-0 cursor-pointer" title="ย้อนกลับ">←</button>
              <div class="min-w-0">
                <p class="font-heading text-sm font-semibold text-ink truncate">${isDm ? '🔒' : '👥'} ${esc(room.name)}</p>
                <p class="text-[11px] text-slate-500 truncate">${isDm ? `แชทส่วนตัว${room.peer ? ` • ${esc(room.peer)}` : ''}` : `${esc(room.subject || 'กลุ่มติวทั่วไป')} • สมาชิก ${(room.members || []).length} คน`}</p>
              </div>
            </div>
            <div class="flex items-center gap-1 shrink-0">
              <button type="button" data-er-copy-code="${esc(room.inviteCode)}" class="px-2 py-1 rounded bg-[#F3ECFA] text-[#681F7A] text-[10px] font-heading font-semibold cursor-pointer" title="คัดลอกรหัสเชิญ">${esc(room.inviteCode)}</button>
              <button type="button" data-er-delete-room="${esc(room.id)}" class="w-7 h-7 rounded hover:bg-rose-50 text-slate-400 hover:text-rose-600 text-xs cursor-pointer" title="ลบห้องนี้">🗑</button>
            </div>
          </div>

          <div id="erMessagesScroll" class="flex-1 overflow-y-auto px-3.5 py-3 space-y-2.5 bg-[#F8FAFC]">
            ${msgs.length === 0
              ? `<div class="h-full flex flex-col items-center justify-center text-center py-10 text-slate-400 space-y-1">
                   <p class="text-2xl">${isDm ? '💬' : '📚'}</p>
                   <p class="font-heading text-xs font-medium text-slate-600">ยังไม่มีข้อความในห้องนี้</p>
                   <p class="text-[11px]">เริ่มทักทายหรือส่งโจทย์มาคุยกันได้เลยครับ</p>
                 </div>`
              : msgs.map((m) => {
                  const mine = m.senderId === me.id;
                  return `
                    <div class="flex flex-col ${mine ? 'items-end' : 'items-start'}">
                      <div class="max-w-[85%] rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-sm ${
                        mine ? 'bg-[#681F7A] text-white rounded-br-sm' : 'bg-white border border-slate-200 text-ink rounded-bl-sm'
                      }">
                        ${!mine ? `<p class="text-[10px] font-heading font-semibold text-sky-700 mb-0.5">${esc(m.senderName)}</p>` : ''}
                        <p class="break-words whitespace-pre-wrap">${esc(m.text)}</p>
                      </div>
                      <span class="text-[10px] text-slate-400 mt-0.5 px-1">${formatTime(m.ts)}</span>
                    </div>
                  `;
                }).join('')
            }
          </div>

          <form id="erSendMsgForm" class="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
            <input type="text" id="erMsgInput" maxlength="500" autocomplete="off" placeholder="${isDm ? 'พิมพ์ข้อความส่วนตัว...' : 'พิมพ์ข้อความในกลุ่ม...'}" class="input !min-h-[40px] text-xs flex-1" />
            <button type="submit" class="btn btn-primary !min-h-[40px] !px-3.5 text-xs shrink-0">ส่ง</button>
          </form>
        </div>
      `;

      const scroller = document.getElementById('erMessagesScroll');
      if (scroller) scroller.scrollTop = scroller.scrollHeight;
      bindRoomConversationEvents(room.id);
      return;
    }

    // View A: Rooms list + Create / Join controls
    panel.innerHTML = `
      <div class="flex flex-col h-full bg-[#F8FAFC]">
        <div class="p-3 bg-white border-b border-slate-200 space-y-2 shrink-0">
          <form id="erCreateForm" class="space-y-1.5">
            <div class="flex items-center gap-1.5">
              <input type="text" id="erNewNameInput" required maxlength="60" placeholder="${isDm ? 'ชื่อเพื่อน หรืออีเมล (เริ่มแชทส่วนตัว)' : 'ตั้งชื่อกลุ่มติวใหม่...'}" class="input !min-h-[36px] text-xs flex-1" />
              <button type="submit" class="btn btn-primary !min-h-[36px] !px-3 text-xs shrink-0">${isDm ? '+ แชทใหม่' : '+ สร้างกลุ่ม'}</button>
            </div>
            ${!isDm ? `
              <input type="text" id="erNewSubjectInput" maxlength="40" placeholder="หมวดวิชา (เช่น ฟิสิกส์, TGAT, สอวน.) — ไม่บังคับ" class="input !min-h-[32px] text-[11px]" />
            ` : ''}
          </form>
          <form id="erJoinCodeForm" class="flex items-center gap-1.5 pt-1 border-t border-slate-100">
            <input type="text" id="erJoinCodeInput" maxlength="10" placeholder="เข้าร่วมด้วยรหัส (เช่น PL-8A2F)" class="input !min-h-[34px] text-xs uppercase flex-1" />
            <button type="submit" class="btn btn-ghost !min-h-[34px] !px-3 text-xs shrink-0">เข้าร่วม</button>
          </form>
        </div>

        <div class="flex-1 overflow-y-auto p-3 space-y-2">
          ${rooms.length === 0
            ? `<div class="rounded-xl border border-dashed border-slate-300 bg-white/70 p-6 text-center space-y-1.5">
                 <p class="text-2xl">${isDm ? '🔒' : '👥'}</p>
                 <p class="font-heading text-sm font-semibold text-ink">${isDm ? 'ยังไม่มีแชทส่วนตัว' : 'ยังไม่มีกลุ่มติว'}</p>
                 <p class="text-xs text-slate-500">${isDm ? 'กรอกชื่อหรืออีเมลเพื่อนด้านบนเพื่อเริ่มคุยแบบ 1 ต่อ 1' : 'สร้างกลุ่มติวใหม่แล้วแชร์รหัสกลุ่มให้เพื่อนเข้าร่วมได้เลย'}</p>
               </div>`
            : rooms.map((r) => {
                const last = Array.isArray(r.messages) && r.messages.length ? r.messages[r.messages.length - 1] : null;
                return `
                  <button type="button" data-er-open-room="${esc(r.id)}" class="w-full text-left p-3 rounded-xl bg-white border border-slate-200 hover:border-[#681F7A] transition cursor-pointer flex items-start justify-between gap-2">
                    <div class="min-w-0 flex-1">
                      <p class="font-heading text-xs sm:text-sm font-semibold text-ink truncate">${isDm ? '🔒' : '👥'} ${esc(r.name)}</p>
                      <p class="text-[11px] text-slate-500 truncate mt-0.5">${last ? esc(last.text) : (isDm ? 'ยังไม่มีข้อความ' : `${esc(r.subject || 'กลุ่มติว')} • สมาชิก ${(r.members || []).length} คน`)}</p>
                    </div>
                    <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-heading shrink-0">${esc(r.inviteCode)}</span>
                  </button>
                `;
              }).join('')
          }
        </div>
      </div>
    `;

    bindRoomListEvents();
  }

  function bindRoomListEvents() {
    document.getElementById('erCreateForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameEl = document.getElementById('erNewNameInput');
      const name = String(nameEl?.value || '').trim();
      if (!name) return;
      const subj = String(document.getElementById('erNewSubjectInput')?.value || '').trim();
      const store = loadStore();
      const me = getCurrentSender();
      const isDm = uiState.mode === 'dm';
      const room = {
        id: `${isDm ? 'dm' : 'grp'}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        name,
        peer: isDm ? name : '',
        subject: isDm ? '' : (subj || 'กลุ่มติวทั่วไป'),
        inviteCode: genInviteCode(),
        members: isDm ? [me.name, name] : [me.name],
        createdAt: Date.now(),
        messages: [],
      };
      getActiveCollection(store).unshift(room);
      saveStore(store);
      uiState.activeRoomId = room.id;
      renderExtraPanel();
      if (typeof showToast === 'function') {
        showToast(`${isDm ? 'สร้างแชทส่วนตัว' : 'สร้างกลุ่มติว'} "${name}" แล้ว (รหัส: ${room.inviteCode})`, 'success');
      }
    });

    document.getElementById('erJoinCodeForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = String(document.getElementById('erJoinCodeInput')?.value || '').trim().toUpperCase();
      if (!code) return;
      const store = loadStore();
      let hit = [...store.dmRooms, ...store.groupRooms].find((r) => String(r.inviteCode).toUpperCase() === code);
      if (!hit) {
        if (window.FirebaseService?.isFirestoreReady && window.FirebaseService.isFirestoreReady()) {
          const isDm = uiState.mode === 'dm';
          hit = {
            id: `${isDm ? 'dm' : 'grp'}_join_${code.replace(/[^A-Z0-9-]/g, '')}`,
            name: `${isDm ? 'ห้องแชท' : 'กลุ่มติว'} (${code})`,
            peer: isDm ? 'เพื่อน' : '',
            subject: isDm ? '' : 'กลุ่มติวร่วมกัน',
            inviteCode: code,
            members: [getCurrentSender().name],
            createdAt: Date.now(),
            messages: [],
          };
          getActiveCollection(store).unshift(hit);
          saveStore(store);
          if (typeof showToast === 'function') showToast(`เชื่อมต่อห้อง ${code} แบบเรียลไทม์แล้ว`, 'success');
        } else {
          if (typeof showToast === 'function') showToast(`ไม่พบห้องรหัส ${code} ในเครื่องนี้`, 'warn');
          return;
        }
      }
      uiState.mode = hit.id.startsWith('dm_') ? 'dm' : 'group';
      uiState.activeRoomId = hit.id;
      renderExtraPanel();
    });

    document.querySelectorAll('[data-er-open-room]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.activeRoomId = btn.dataset.erOpenRoom;
        renderExtraPanel();
      });
    });
  }

  function bindRoomConversationEvents(roomId) {
    document.getElementById('erBackBtn')?.addEventListener('click', () => {
      stopRoomSubscription();
      uiState.activeRoomId = null;
      renderExtraPanel();
    });

    document.querySelector('[data-er-copy-code]')?.addEventListener('click', (e) => {
      const code = e.currentTarget.dataset.erCopyCode;
      navigator.clipboard?.writeText(code).catch(() => {});
      if (typeof showToast === 'function') showToast(`คัดลอกรหัสห้อง ${code} แล้ว`, 'success');
    });

    document.querySelector('[data-er-delete-room]')?.addEventListener('click', () => {
      stopRoomSubscription();
      const store = loadStore();
      const colKey = uiState.mode === 'dm' ? 'dmRooms' : 'groupRooms';
      store[colKey] = store[colKey].filter((r) => r.id !== roomId);
      saveStore(store);
      uiState.activeRoomId = null;
      renderExtraPanel();
      if (typeof showToast === 'function') showToast('ลบห้องแชทแล้ว', 'info');
    });

    document.getElementById('erSendMsgForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = document.getElementById('erMsgInput');
      const text = String(input?.value || '').trim();
      if (!text) return;
      const store = loadStore();
      const room = getActiveCollection(store).find((r) => r.id === roomId);
      if (!room) return;
      if (input) input.value = '';

      if (window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
        const res = await window.FirebaseService.sendChatMessage(getFsRoomId(room), text);
        if (!res?.ok) {
          if (typeof showToast === 'function') showToast(res?.error || 'ส่งข้อความไม่สำเร็จ กรุณาลองใหม่', 'warn');
        }
        document.getElementById('erMsgInput')?.focus();
        return;
      }

      const me = getCurrentSender();
      room.messages = Array.isArray(room.messages) ? room.messages : [];
      room.messages.push({
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        senderId: me.id,
        senderName: me.name,
        text,
        ts: Date.now(),
      });
      saveStore(store);
      renderExtraPanel();
      document.getElementById('erMsgInput')?.focus();
    });
  }

  function initChatRooms() {
    document.querySelectorAll('.js-extra-chat-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        setDrawerMode(btn.dataset.extraChatTab);
      });
    });

    // When clicking back to existing national/province tabs, restore public mode
    document.querySelectorAll('.js-chat-room-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        setDrawerMode('public');
      });
    });

    // Live cross-tab sync
    bc?.addEventListener('message', () => {
      if (uiState.mode === 'dm' || uiState.mode === 'group') {
        renderExtraPanel();
      }
    });
  }

  window.ChatRooms = {
    setMode: setDrawerMode,
    render: renderExtraPanel,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatRooms);
  } else {
    initChatRooms();
  }
})();
