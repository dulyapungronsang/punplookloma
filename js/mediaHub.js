/* ============================================================================
 * mediaHub.js (Version 1.1 — Real Multi-User Live + Video Upload + Live Sync)
 * ระบบคลิปสั้นสอน (Shorts/Reels) และระบบ Live สดสอน
 * - Live สดสอนข้ามเครื่องจริงผ่าน Jitsi Meet (`meet.jit.si`) ไม่ต้องตั้งเซิร์ฟเวอร์เอง
 *   รองรับกล้อง, ไมค์, แชร์หน้าจอ, หลายคนเข้าเรียนพร้อมกันได้ทันที!
 * - คลิปสั้นสอน: รองรับทั้งวางลิงก์ (YouTube / Shorts / Vimeo / .mp4)
 *   และอัปโหลดไฟล์วิดีโอจริงจากเครื่อง (เก็บใน IndexedDB ไม่ติดลิมิต localStorage)
 * - ซิงก์ข้ามแท็บแบบเรียลไทม์ผ่าน BroadcastChannel
 * ============================================================================ */

(function () {
  const STORAGE_KEY = 'punplook_media_hub_v1';
  const IDB_NAME = 'punplook_video_clips_db';
  const IDB_STORE = 'videos';
  const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('punplook_media_v1') : null;

  const mediaState = {
    tab: 'clips', // 'clips' | 'live'
    subjectFilter: 'all',
    activeClipId: null,
    activeLiveId: null,
    activeBlobUrl: null,
  };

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
      if (parsed && Array.isArray(parsed.clips) && Array.isArray(parsed.lives)) {
        return parsed;
      }
    } catch { /* ignore */ }
    return { clips: [], lives: [] };
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      bc?.postMessage({ type: 'sync', ts: Date.now() });
    } catch { /* ignore */ }
  }

  let fsMediaSubscribed = false;
  let unsubLiveComments = null;
  let activeCommentRoomId = null;

  function stopLiveCommentsSub() {
    if (typeof unsubLiveComments === 'function') {
      try { unsubLiveComments(); } catch { /* ignore */ }
    }
    unsubLiveComments = null;
    activeCommentRoomId = null;
  }

  function ensureFirestoreMediaSync() {
    if (fsMediaSubscribed) return;
    if (!window.FirebaseService?.isFirestoreReady || !window.FirebaseService.isFirestoreReady()) return;
    fsMediaSubscribed = true;

    window.FirebaseService.subscribeMediaClips((remoteClips) => {
      const s = loadStore();
      const localOnly = s.clips.filter((c) => c.isLocalFile);
      const mapped = (Array.isArray(remoteClips) ? remoteClips : []).map((c) => ({
        id: c.id,
        ownerUid: c.ownerUid || '',
        title: c.title || 'คลิปสั้นสอน',
        url: c.url || c.videoUrl || '',
        isLocalFile: false,
        author: c.authorName || 'ผู้สอน',
        subject: c.subject || 'ทั่วไป',
        difficulty: 'ปานกลาง',
        grade: 'ม.4–ม.6',
        views: 0,
        likes: 0,
        createdAt: c.createdAt?.toMillis ? c.createdAt.toMillis() : Date.now(),
        isRemote: true,
      }));
      s.clips = [...localOnly, ...mapped];
      saveStore(s);
      const modal = document.getElementById('mediaHubModal');
      if (modal && !modal.classList.contains('hidden') && mediaState.tab === 'clips' && !mediaState.activeClipId) {
        renderMediaHub();
      }
    });

    window.FirebaseService.subscribeLiveRooms((remoteLives) => {
      const s = loadStore();
      const existingById = new Map(s.lives.map((l) => [l.id, l]));
      const mapped = (Array.isArray(remoteLives) ? remoteLives : []).map((l) => {
        const prev = existingById.get(l.id);
        return {
          id: l.id,
          ownerUid: l.ownerUid || '',
          roomCode: l.roomCode || l.id.slice(0, 6).toUpperCase(),
          title: l.title || 'Live สดสอน',
          mode: l.url && !l.url.includes('meet.jit.si') ? 'link' : 'jitsi',
          url: l.url || '',
          subject: l.subject || 'ทั่วไป',
          difficulty: 'ปานกลาง',
          grade: 'ม.4–ม.6',
          host: l.hostName || 'ผู้สอน',
          isLive: l.isLive !== false,
          comments: prev?.comments || [],
          createdAt: l.createdAt?.toMillis ? l.createdAt.toMillis() : Date.now(),
          isRemote: true,
        };
      });
      s.lives = mapped;
      saveStore(s);
      const modal = document.getElementById('mediaHubModal');
      if (modal && !modal.classList.contains('hidden') && mediaState.tab === 'live' && !mediaState.activeLiveId) {
        renderMediaHub();
      }
    });
  }

  function startLiveCommentsSub(liveId, container) {
    if (!window.FirebaseService?.isFirestoreReady || !window.FirebaseService.isFirestoreReady()) return;
    if (activeCommentRoomId === liveId && unsubLiveComments) return;
    stopLiveCommentsSub();
    activeCommentRoomId = liveId;
    unsubLiveComments = window.FirebaseService.subscribeLiveComments(liveId, (remoteComments) => {
      if (activeCommentRoomId !== liveId) return;
      const s = loadStore();
      const hit = s.lives.find((l) => l.id === liveId);
      if (hit) {
        hit.comments = (Array.isArray(remoteComments) ? remoteComments : []).map((c) => ({
          author: c.senderName || c.displayName || 'นักเรียน',
          text: c.text || '',
          ts: c.createdAt?.toMillis ? c.createdAt.toMillis() : Date.now(),
        }));
        saveStore(s);
        const modal = document.getElementById('mediaHubModal');
        if (modal && !modal.classList.contains('hidden') && mediaState.tab === 'live' && mediaState.activeLiveId === liveId) {
          const chatInputFocused = document.activeElement?.id === 'mhLiveChatInput';
          const draft = chatInputFocused ? document.activeElement.value : '';
          renderLiveTab(container);
          if (chatInputFocused) {
            const inp = document.getElementById('mhLiveChatInput');
            if (inp) { inp.value = draft; inp.focus(); }
          }
        }
      }
    });
  }

  setTimeout(ensureFirestoreMediaSync, 1600);
  document.addEventListener('punplook:authchange', () => { ensureFirestoreMediaSync(); });

  // IndexedDB helpers for real uploaded video files
  function openVideoDb() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('No IndexedDB'));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveVideoBlob(id, file) {
    const db = await openVideoDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(file, id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function loadVideoBlob(id) {
    const db = await openVideoDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  }

  async function deleteVideoBlob(id) {
    try {
      const db = await openVideoDb();
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(id);
    } catch { /* ignore */ }
  }

  function revokeActiveBlob() {
    if (mediaState.activeBlobUrl) {
      try { URL.revokeObjectURL(mediaState.activeBlobUrl); } catch { /* ignore */ }
      mediaState.activeBlobUrl = null;
    }
  }

  function getCurrentUserLabel() {
    const u = typeof state !== 'undefined' && state.currentUser ? state.currentUser : null;
    if (u) return u.displayName || u.name || (u.email ? u.email.split('@')[0] : 'ผู้สอน');
    return 'ผู้สอน';
  }

  function parseVideoEmbed(rawUrl) {
    const url = String(rawUrl || '').trim();
    if (!url) return null;
    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
      return { kind: 'iframe', embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`, externalUrl: url };
    }
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return { kind: 'iframe', embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`, externalUrl: url };
    }
    if (/\.(mp4|webm|ogg)(\?|#|$)/i.test(url)) {
      return { kind: 'video', embedUrl: url, externalUrl: url };
    }
    return { kind: 'link', embedUrl: '', externalUrl: url };
  }

  function makeJitsiRoomUrl(roomCode) {
    const clean = String(roomCode || '').replace(/[^a-zA-Z0-9_-]/g, '');
    return `https://meet.jit.si/PunPlookLoma_${clean}`;
  }

  function openMediaHubModal(tab = 'clips') {
    const modal = document.getElementById('mediaHubModal');
    if (!modal) return;
    mediaState.tab = tab === 'live' ? 'live' : 'clips';
    mediaState.activeClipId = null;
    mediaState.activeLiveId = null;
    stopLiveCommentsSub();
    revokeActiveBlob();
    ensureFirestoreMediaSync();
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    renderMediaHub();
  }

  function closeMediaHubModal() {
    stopLiveCommentsSub();
    revokeActiveBlob();
    const modal = document.getElementById('mediaHubModal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  function renderMediaHub() {
    document.querySelectorAll('.js-mh-tab').forEach((btn) => {
      const active = btn.dataset.mhTab === mediaState.tab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const body = document.getElementById('mediaHubBody');
    if (!body) return;
    if (mediaState.tab === 'live') renderLiveTab(body);
    else renderClipsTab(body);
  }

  // --------------------------------------------------------------------------
  // TAB 1: SHORT TEACHING CLIPS (URL + Real File Upload via IndexedDB)
  // --------------------------------------------------------------------------
  async function renderClipsTab(container) {
    revokeActiveBlob();
    const store = loadStore();

    if (mediaState.activeClipId) {
      const clip = store.clips.find((c) => c.id === mediaState.activeClipId);
      if (!clip) {
        mediaState.activeClipId = null;
        renderClipsTab(container);
        return;
      }

      let playerHtml = '';
      if (clip.isLocalFile) {
        try {
          const blob = await loadVideoBlob(clip.id);
          if (blob) {
            mediaState.activeBlobUrl = URL.createObjectURL(blob);
            playerHtml = `<video src="${mediaState.activeBlobUrl}" controls autoplay playsinline class="w-full max-h-[60vh] rounded-xl bg-black"></video>`;
          } else {
            playerHtml = `<div class="rounded-xl bg-slate-900 text-white p-8 text-center text-sm">ไม่พบไฟล์วิดีโอนี้ในเบราว์เซอร์เครื่องนี้</div>`;
          }
        } catch {
          playerHtml = `<div class="rounded-xl bg-slate-900 text-white p-8 text-center text-sm">ไม่สามารถเปิดไฟล์วิดีโอได้</div>`;
        }
      } else {
        const parsed = parseVideoEmbed(clip.url);
        if (parsed?.kind === 'iframe') {
          playerHtml = `<iframe src="${esc(parsed.embedUrl)}" class="w-full h-[60vh] rounded-xl bg-black border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        } else if (parsed?.kind === 'video') {
          playerHtml = `<video src="${esc(parsed.embedUrl)}" controls autoplay class="w-full max-h-[60vh] rounded-xl bg-black"></video>`;
        } else {
          playerHtml = `<div class="rounded-xl bg-slate-900 text-white p-8 text-center space-y-3"><p class="text-sm">เปิดดูคลิปจากลิงก์ต้นฉบับด้านล่าง</p><a href="${esc(clip.url)}" target="_blank" rel="noopener" class="btn btn-primary">เปิดคลิปในแท็บใหม่ ↗</a></div>`;
        }
      }

      container.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button type="button" id="mhClipBackBtn" class="btn btn-ghost !min-h-[38px] text-xs">← กลับหน้ารวมคลิป</button>
            <div class="flex items-center gap-2">
              <button type="button" id="mhClipLikeBtn" class="btn btn-ghost !min-h-[38px] text-xs">❤️ ถูกใจ (${clip.likes || 0})</button>
              <button type="button" id="mhClipDeleteBtn" class="btn btn-ghost !min-h-[38px] text-xs text-rose-600">🗑 ลบคลิป</button>
            </div>
          </div>
          ${playerHtml}
          <div class="space-y-1.5">
            <h4 class="font-heading text-base font-semibold text-ink">${esc(clip.title)}</h4>
            <div class="flex flex-wrap items-center gap-1.5">
              ${window.ItemTags ? window.ItemTags.renderHtml({ title: clip.title, subject: clip.subject, difficulty: clip.difficulty, grade: clip.grade }, false) : ''}
              <span class="text-xs text-slate-500">👁 ดู ${clip.views || 0} ครั้ง • โดย ${esc(clip.author)}${clip.isLocalFile ? ' • ไฟล์อัปโหลด' : ''}</span>
            </div>
          </div>
        </div>
      `;

      document.getElementById('mhClipBackBtn')?.addEventListener('click', () => {
        mediaState.activeClipId = null;
        renderClipsTab(container);
      });
      document.getElementById('mhClipLikeBtn')?.addEventListener('click', () => {
        const s = loadStore();
        const hit = s.clips.find((c) => c.id === clip.id);
        if (hit) {
          hit.likes = (Number(hit.likes) || 0) + 1;
          saveStore(s);
          renderClipsTab(container);
        }
      });
      document.getElementById('mhClipDeleteBtn')?.addEventListener('click', () => {
        const s = loadStore();
        s.clips = s.clips.filter((c) => c.id !== clip.id);
        saveStore(s);
        if (clip.isLocalFile) deleteVideoBlob(clip.id);
        mediaState.activeClipId = null;
        renderClipsTab(container);
        if (typeof showToast === 'function') showToast('ลบคลิปแล้ว', 'info');
      });
      return;
    }

    const filtered = store.clips.filter((c) => mediaState.subjectFilter === 'all' || c.subject === mediaState.subjectFilter);

    container.innerHTML = `
      <div class="space-y-5">
        <form id="mhAddClipForm" class="card p-4 bg-surface space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-heading text-sm font-semibold text-ink">+ เพิ่มคลิปสั้นสอน (ลิงก์ YouTube / Shorts หรืออัปโหลดไฟล์วิดีโอ)</h4>
            <span class="text-[11px] text-emerald-700 font-medium">รองรับไฟล์ .mp4 / .webm</span>
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <input type="text" id="mhClipTitle" required maxlength="100" placeholder="หัวข้อคลิป เช่น เทคนิคแก้อสมการใน 60 วิ" class="input !min-h-[38px] text-xs" />
            <input type="url" id="mhClipUrl" placeholder="วางลิงก์ YouTube / Shorts / Vimeo / .mp4" class="input !min-h-[38px] text-xs" />
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <label class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-dashed border-[#681F7A]/40 bg-[#F3ECFA]/50 text-[#681F7A] cursor-pointer hover:bg-[#F3ECFA] transition">
              <span>📁 หรือเลือกไฟล์วิดีโอจากเครื่อง</span>
              <input type="file" id="mhClipFileInput" accept="video/mp4,video/webm,video/ogg,video/*" class="hidden" />
            </label>
            <span id="mhClipFileName" class="text-[11px] text-slate-500"></span>
          </div>
          <div class="grid grid-cols-3 sm:grid-cols-4 gap-2">
            <select id="mhClipSubject" class="input !min-h-[36px] text-xs">
              <option value="ฟิสิกส์">ฟิสิกส์</option>
              <option value="ชีววิทยา">ชีววิทยา</option>
              <option value="เคมี">เคมี</option>
              <option value="คณิตศาสตร์">คณิตศาสตร์</option>
              <option value="ภาษาอังกฤษ">ภาษาอังกฤษ</option>
              <option value="ภาษาไทย">ภาษาไทย</option>
              <option value="สังคมศึกษา">สังคมศึกษา</option>
              <option value="TGAT/TPAT">TGAT/TPAT</option>
              <option value="คอมฯ/ดารา">คอมฯ/ดารา</option>
            </select>
            <select id="mhClipDifficulty" class="input !min-h-[36px] text-xs">
              <option value="พื้นฐาน">พื้นฐาน</option>
              <option value="ปานกลาง" selected>ปานกลาง</option>
              <option value="ยาก">ยาก</option>
              <option value="โอลิมปิก">โอลิมปิก</option>
            </select>
            <select id="mhClipGrade" class="input !min-h-[36px] text-xs">
              <option value="ม.4">ม.4</option>
              <option value="ม.5">ม.5</option>
              <option value="ม.6">ม.6</option>
              <option value="ม.4–ม.6" selected>ม.4–ม.6</option>
              <option value="ม.1–ม.3">ม.1–ม.3</option>
            </select>
            <button type="submit" id="mhClipSubmitBtn" class="btn btn-primary !min-h-[36px] text-xs col-span-3 sm:col-span-1">โพสต์คลิป</button>
          </div>
          <div id="mhUploadProgressWrap" class="hidden space-y-1">
            <div class="flex items-center justify-between text-[11px] text-slate-600">
              <span id="mhUploadProgressLabel">กำลังอัปโหลดวิดีโอขึ้นคลาวด์...</span>
              <span id="mhUploadProgressPct">0%</span>
            </div>
            <div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div id="mhUploadProgressBar" class="h-full bg-[#681F7A] transition-all duration-150" style="width:0%"></div>
            </div>
          </div>
          <details class="text-[11px] text-slate-500 pt-1">
            <summary class="cursor-pointer hover:text-ink font-medium select-none">
              ☁️ สถานะอัปโหลดไฟล์วิดีโอข้ามเครื่อง:
              <span class="${(window.FirebaseService?.getCloudinaryUnsignedConfig?.() || window.FirebaseService?.isStorageReady?.()) ? 'text-emerald-700' : 'text-amber-700'}">
                ${window.FirebaseService?.getCloudinaryUnsignedConfig?.() ? 'พร้อมใช้ (Cloudinary)' : (window.FirebaseService?.isStorageReady?.() ? 'พร้อมใช้ (Firebase Storage)' : 'ใช้ลิงก์ข้ามเครื่องได้เลย / ตั้งค่า Cloudinary ฟรีได้')}
              </span>
            </summary>
            <div class="mt-2 p-2.5 rounded-lg bg-white border border-slate-200 space-y-2">
              <p class="leading-relaxed">ไม่ต้องผูกบัตรเครดิต: สมัครฟรีที่ Cloudinary → สร้าง <strong>Unsigned Upload Preset</strong> (ไม่ต้องใช้ API Secret) แล้วกรอก 2 ช่องนี้เพื่อให้ไฟล์วิดีโอจากเครื่องออนไลน์ข้ามเครื่องได้ 100%</p>
              <div class="grid sm:grid-cols-3 gap-2">
                <input type="text" id="mhCldCloudName" value="${esc(window.FirebaseService?.getCloudinaryUnsignedConfig?.()?.cloudName || '')}" placeholder="Cloud Name" class="input !min-h-[32px] text-[11px]" />
                <input type="text" id="mhCldPreset" value="${esc(window.FirebaseService?.getCloudinaryUnsignedConfig?.()?.uploadPreset || '')}" placeholder="Unsigned Preset Name" class="input !min-h-[32px] text-[11px]" />
                <button type="button" id="mhCldSaveBtn" class="btn btn-ghost !min-h-[32px] text-[11px]">บันทึกการตั้งค่า</button>
              </div>
            </div>
          </details>
        </form>

        <div class="flex items-center justify-between gap-2 flex-wrap">
          <p class="font-heading text-xs font-semibold text-slate-600">คลังคลิปสั้นสอน (${filtered.length} คลิป)</p>
          <select id="mhClipFilterSubj" class="input !min-h-[32px] !py-0 !px-2 w-auto text-xs">
            <option value="all" ${mediaState.subjectFilter === 'all' ? 'selected' : ''}>ทุกวิชา</option>
            ${['ฟิสิกส์','ชีววิทยา','เคมี','คณิตศาสตร์','ภาษาอังกฤษ','ภาษาไทย','สังคมศึกษา','TGAT/TPAT','คอมฯ/ดารา'].map((s) => `<option value="${s}" ${mediaState.subjectFilter === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </div>

        ${filtered.length === 0
          ? `<div class="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
               <p class="text-3xl">🎬</p>
               <p class="font-heading text-sm font-semibold text-ink">ยังไม่มีคลิปสั้นสอน</p>
               <p class="text-xs text-slate-500">วางลิงก์ YouTube Shorts หรือเลือกไฟล์วิดีโอจากเครื่องด้านบนเพื่อสร้างคลิปแรก</p>
             </div>`
          : `<div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
               ${filtered.map((c) => `
                 <article class="card overflow-hidden flex flex-col">
                   <button type="button" data-mh-open-clip="${esc(c.id)}" class="aspect-[9/10] bg-gradient-to-br from-[#681F7A] to-[#14276D] text-white p-4 flex flex-col items-center justify-center text-center gap-2 cursor-pointer hover:opacity-95 transition">
                     <span class="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">▶</span>
                     <span class="font-heading text-sm font-semibold line-clamp-2">${esc(c.title)}</span>
                   </button>
                   <div class="p-3 space-y-2 flex-1 flex flex-col justify-between">
                     <div class="flex flex-wrap gap-1">
                       ${window.ItemTags ? window.ItemTags.renderHtml({ title: c.title, subject: c.subject, difficulty: c.difficulty, grade: c.grade }, true) : ''}
                     </div>
                     <div class="flex items-center justify-between text-[11px] text-slate-500">
                       <span>👁 ${c.views || 0} • ❤️ ${c.likes || 0}</span>
                       <span class="truncate max-w-[120px]">${esc(c.author)}</span>
                     </div>
                   </div>
                 </article>
               `).join('')}
             </div>`
        }
      </div>
    `;

    const fileInput = document.getElementById('mhClipFileInput');
    const fileLabel = document.getElementById('mhClipFileName');
    fileInput?.addEventListener('change', () => {
      const f = fileInput.files?.[0];
      if (fileLabel) fileLabel.textContent = f ? `เลือกแล้ว: ${f.name} (${(f.size / 1048576).toFixed(1)} MB)` : '';
    });

    document.getElementById('mhCldSaveBtn')?.addEventListener('click', () => {
      const cn = String(document.getElementById('mhCldCloudName')?.value || '').trim();
      const up = String(document.getElementById('mhCldPreset')?.value || '').trim();
      window.FirebaseService?.saveCloudinaryUnsignedConfig?.(cn, up);
      if (typeof showToast === 'function') {
        showToast(cn && up ? 'บันทึกการตั้งค่า Cloudinary แล้ว พร้อมอัปโหลดวิดีโอข้ามเครื่อง!' : 'ล้างการตั้งค่า Cloudinary แล้ว', 'success');
      }
      renderClipsTab(container);
    });

    document.getElementById('mhClipFilterSubj')?.addEventListener('change', (e) => {
      mediaState.subjectFilter = e.target.value;
      renderClipsTab(container);
    });

    document.getElementById('mhAddClipForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = String(document.getElementById('mhClipTitle')?.value || '').trim();
      let url = String(document.getElementById('mhClipUrl')?.value || '').trim();
      const file = fileInput?.files?.[0] || null;
      if (!title || (!url && !file)) {
        if (typeof showToast === 'function') showToast('กรุณากรอกหัวข้อและวางลิงก์หรือเลือกไฟล์วิดีโอ', 'warn');
        return;
      }

      const subjectVal = document.getElementById('mhClipSubject')?.value || 'ฟิสิกส์';
      const id = `clip_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
      let uploadedToCloud = false;

      if (file) {
        const submitBtn = document.getElementById('mhClipSubmitBtn');
        const progWrap = document.getElementById('mhUploadProgressWrap');
        const progBar = document.getElementById('mhUploadProgressBar');
        const progPct = document.getElementById('mhUploadProgressPct');
        const progLabel = document.getElementById('mhUploadProgressLabel');
        if (submitBtn) submitBtn.disabled = true;
        progWrap?.classList.remove('hidden');

        const upRes = await (window.FirebaseService?.uploadMediaVideoFile
          ? window.FirebaseService.uploadMediaVideoFile(file, (pct) => {
              if (progBar) progBar.style.width = `${pct}%`;
              if (progPct) progPct.textContent = `${pct}%`;
            })
          : Promise.resolve({ ok: false, reason: 'storage_unavailable' }));

        if (upRes?.ok && upRes.url) {
          url = upRes.url;
          uploadedToCloud = true;
          if (progLabel) progLabel.textContent = 'อัปโหลดขึ้นคลาวด์สำเร็จ!';
        } else {
          progWrap?.classList.add('hidden');
          if (submitBtn) submitBtn.disabled = false;
          if (upRes?.reason === 'too_large' || upRes?.reason === 'invalid_type') {
            if (typeof showToast === 'function') showToast(upRes.error || 'ไฟล์ไม่รองรับ', 'warn');
            return;
          }
          try {
            await saveVideoBlob(id, file);
          } catch {
            if (typeof showToast === 'function') showToast('บันทึกไฟล์วิดีโอไม่สำเร็จ (พื้นที่เบราว์เซอร์ไม่พอ)', 'warn');
            return;
          }
        }
      }

      if ((uploadedToCloud || !file) && window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
        const res = await window.FirebaseService.createMediaClip({
          title,
          url,
          videoUrl: url,
          subject: subjectVal,
          authorName: getCurrentUserLabel(),
        });
        if (res?.ok) {
          if (typeof showToast === 'function') showToast('โพสต์คลิปสั้นสอนขึ้นคลาวด์แล้ว! ทุกคนเห็นพร้อมกันข้ามเครื่อง', 'success');
          renderClipsTab(container);
          return;
        }
      }

      const s = loadStore();
      s.clips.unshift({
        id,
        title,
        url: file && !uploadedToCloud ? '' : url,
        isLocalFile: Boolean(file && !uploadedToCloud),
        author: getCurrentUserLabel(),
        subject: subjectVal,
        difficulty: document.getElementById('mhClipDifficulty')?.value || 'ปานกลาง',
        grade: document.getElementById('mhClipGrade')?.value || 'ม.4–ม.6',
        views: 0,
        likes: 0,
        createdAt: Date.now(),
      });
      saveStore(s);
      renderClipsTab(container);
      if (typeof showToast === 'function') {
        showToast(
          file && !uploadedToCloud
            ? 'บันทึกไฟล์วิดีโอไว้ในเครื่องนี้แล้ว (ตั้งค่า Cloudinary ฟรี หรือเปิด Firebase Storage เพื่อให้คนอื่นดูข้ามเครื่องได้)'
            : 'โพสต์คลิปสั้นสอนเรียบร้อยแล้ว!',
          file && !uploadedToCloud ? 'info' : 'success'
        );
      }
    });

    document.querySelectorAll('[data-mh-open-clip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mhOpenClip;
        const s = loadStore();
        const hit = s.clips.find((c) => c.id === id);
        if (hit) {
          hit.views = (Number(hit.views) || 0) + 1;
          saveStore(s);
        }
        mediaState.activeClipId = id;
        renderClipsTab(container);
      });
    });
  }

  // --------------------------------------------------------------------------
  // TAB 2: LIVE TEACHING STREAMS (Real Multi-User via Jitsi Meet + Links)
  // --------------------------------------------------------------------------
  function renderLiveTab(container) {
    const store = loadStore();

    if (mediaState.activeLiveId) {
      const live = store.lives.find((l) => l.id === mediaState.activeLiveId);
      if (!live) {
        mediaState.activeLiveId = null;
        renderLiveTab(container);
        return;
      }
      const comments = Array.isArray(live.comments) ? live.comments : [];
      const parsed = live.mode === 'link' ? parseVideoEmbed(live.url) : null;
      const roomUrl = live.mode === 'jitsi' ? makeJitsiRoomUrl(live.roomCode || live.id) : live.url;

      let stageHtml = '';
      if (live.mode === 'jitsi') {
        stageHtml = `
          <div class="space-y-2">
            <iframe
              src="${esc(roomUrl)}#config.prejoinPageEnabled=false&userInfo.displayName=${encodeURIComponent(getCurrentUserLabel())}"
              class="w-full h-[55vh] min-h-[380px] rounded-xl bg-slate-900 border border-slate-200"
              allow="camera; microphone; fullscreen; display-capture; autoplay"
              allowfullscreen>
            </iframe>
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span class="text-emerald-700 font-medium">🟢 ถ่ายทอดสดข้ามเครื่องจริง (กล้อง • ไมค์ • แชร์จอ • ส่งลิงก์ให้เพื่อนเข้าได้ทันที)</span>
              <div class="flex items-center gap-1.5">
                <button type="button" id="mhCopyLiveLinkBtn" class="btn btn-ghost !min-h-[32px] !px-2.5 text-[11px]">📋 คัดลอกลิงก์ห้อง</button>
                <a href="${esc(roomUrl)}" target="_blank" rel="noopener" class="btn btn-primary !min-h-[32px] !px-2.5 text-[11px]">เปิดเต็มจอ ↗</a>
              </div>
            </div>
          </div>`;
      } else if (parsed?.kind === 'iframe') {
        stageHtml = `<iframe src="${esc(parsed.embedUrl)}" class="w-full aspect-video rounded-xl bg-black border-0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        stageHtml = `
          <div class="rounded-xl bg-slate-900 text-white aspect-video p-6 flex flex-col items-center justify-center text-center gap-3">
            <span class="badge bg-rose-600 text-white">🔴 ห้อง Live สด</span>
            <p class="font-heading text-base font-semibold">${esc(live.title)}</p>
            <a href="${esc(roomUrl)}" target="_blank" rel="noopener" class="btn btn-primary">เข้าร่วมห้อง Live ↗</a>
          </div>`;
      }

      container.innerHTML = `
        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <button type="button" id="mhLiveBackBtn" class="btn btn-ghost !min-h-[38px] text-xs">← กลับหน้ารวม Live</button>
            <div class="flex items-center gap-2">
              <button type="button" id="mhToggleLiveStatusBtn" class="btn btn-ghost !min-h-[38px] text-xs">${live.isLive ? '⏹ จบ Live' : '🔴 เปิด Live อีกครั้ง'}</button>
              <button type="button" id="mhDeleteLiveBtn" class="btn btn-ghost !min-h-[38px] text-xs text-rose-600">🗑 ลบห้อง</button>
            </div>
          </div>
          <div class="grid lg:grid-cols-12 gap-4">
            <div class="lg:col-span-8 space-y-2.5">
              ${stageHtml}
              <h4 class="font-heading text-base font-semibold text-ink">${esc(live.title)}</h4>
              <div class="flex flex-wrap items-center gap-1.5">
                ${window.ItemTags ? window.ItemTags.renderHtml({ title: live.title, subject: live.subject, difficulty: live.difficulty, grade: live.grade }, false) : ''}
                <span class="text-xs text-slate-500">ผู้สอน: ${esc(live.host)}</span>
              </div>
            </div>
            <div class="lg:col-span-4 card flex flex-col h-[340px] lg:h-auto overflow-hidden">
              <div class="px-3 py-2 border-b border-slate-200 font-heading text-xs font-semibold text-ink">💬 แชทถาม-ตอบสด (${comments.length})</div>
              <div id="mhLiveChatList" class="flex-1 overflow-y-auto p-3 space-y-2 bg-[#F8FAFC] text-xs">
                ${comments.length === 0
                  ? '<p class="text-slate-400 text-center py-6">ยังไม่มีคำถามใน Live นี้</p>'
                  : comments.map((cm) => `<div class="bg-white border border-slate-200 rounded-lg px-2.5 py-1.5"><span class="font-heading font-semibold text-sky-700">${esc(cm.author)}:</span> <span>${esc(cm.text)}</span></div>`).join('')
                }
              </div>
              <form id="mhLiveChatForm" class="p-2 border-t border-slate-200 bg-white flex gap-1.5">
                <input type="text" id="mhLiveChatInput" required maxlength="250" placeholder="พิมพ์คำถาม..." class="input !min-h-[34px] text-xs flex-1" />
                <button type="submit" class="btn btn-primary !min-h-[34px] !px-3 text-xs">ส่ง</button>
              </form>
            </div>
          </div>
        </div>
      `;

      if (live.isRemote) startLiveCommentsSub(live.id, container);

      document.getElementById('mhLiveBackBtn')?.addEventListener('click', () => {
        stopLiveCommentsSub();
        mediaState.activeLiveId = null;
        renderLiveTab(container);
      });
      document.getElementById('mhCopyLiveLinkBtn')?.addEventListener('click', () => {
        navigator.clipboard?.writeText(roomUrl).catch(() => {});
        if (typeof showToast === 'function') showToast('คัดลอกลิงก์ห้อง Live แล้ว! ส่งให้เพื่อนเข้าเรียนได้เลย', 'success');
      });
      document.getElementById('mhToggleLiveStatusBtn')?.addEventListener('click', async () => {
        const s = loadStore();
        const hit = s.lives.find((l) => l.id === live.id);
        if (hit) {
          const nextState = !hit.isLive;
          hit.isLive = nextState;
          saveStore(s);
          if (hit.isRemote && window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
            await window.FirebaseService.updateLiveRoom(hit.id, { isLive: nextState });
          }
          renderLiveTab(container);
        }
      });
      document.getElementById('mhDeleteLiveBtn')?.addEventListener('click', async () => {
        stopLiveCommentsSub();
        if (live.isRemote && window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
          await window.FirebaseService.deleteLiveRoom(live.id);
        }
        const s = loadStore();
        s.lives = s.lives.filter((l) => l.id !== live.id);
        saveStore(s);
        mediaState.activeLiveId = null;
        renderLiveTab(container);
      });
      document.getElementById('mhLiveChatForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const inp = document.getElementById('mhLiveChatInput');
        const text = String(inp?.value || '').trim();
        if (!text) return;
        if (live.isRemote && window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
          if (inp) inp.value = '';
          const res = await window.FirebaseService.addLiveComment(live.id, text);
          if (!res?.ok && typeof showToast === 'function') {
            showToast(res?.error || 'ส่งคอมเมนต์ไม่สำเร็จ', 'warn');
          }
          return;
        }
        const s = loadStore();
        const hit = s.lives.find((l) => l.id === live.id);
        if (!hit) return;
        hit.comments = Array.isArray(hit.comments) ? hit.comments : [];
        hit.comments.push({ author: getCurrentUserLabel(), text, ts: Date.now() });
        saveStore(s);
        renderLiveTab(container);
      });
      return;
    }

    container.innerHTML = `
      <div class="space-y-5">
        <form id="mhAddLiveForm" class="card p-4 bg-surface space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h4 class="font-heading text-sm font-semibold text-ink">🔴 สร้างห้อง Live สดสอน (ถ่ายทอดสดได้จริงทันที)</h4>
            <span class="text-[11px] text-emerald-700 font-medium">รองรับ Jitsi Meet ฟรี ไม่ต้องตั้งเซิร์ฟเวอร์</span>
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <input type="text" id="mhLiveTitle" required maxlength="100" placeholder="ชื่อไลฟ์ เช่น ติวโค้งสุดท้ายฟิสิกส์ A-Level" class="input !min-h-[38px] text-xs" />
            <select id="mhLiveMode" class="input !min-h-[38px] text-xs">
              <option value="jitsi">ห้อง Live สดข้ามเครื่อง (Jitsi — กล้อง/ไมค์/แชร์จอ/ส่งลิงก์ได้จริง)</option>
              <option value="link">วางลิงก์ YouTube Live / Google Meet / Zoom</option>
            </select>
          </div>
          <input type="url" id="mhLiveUrl" placeholder="ลิงก์ห้อง Live (ใช้เมื่อเลือกโหมดวางลิงก์)" class="hidden input !min-h-[36px] text-xs" />
          <div class="grid grid-cols-3 sm:grid-cols-4 gap-2">
            <select id="mhLiveSubject" class="input !min-h-[36px] text-xs">
              <option value="ฟิสิกส์">ฟิสิกส์</option>
              <option value="ชีววิทยา">ชีววิทยา</option>
              <option value="เคมี">เคมี</option>
              <option value="คณิตศาสตร์">คณิตศาสตร์</option>
              <option value="ภาษาอังกฤษ">ภาษาอังกฤษ</option>
              <option value="ภาษาไทย">ภาษาไทย</option>
              <option value="สังคมศึกษา">สังคมศึกษา</option>
              <option value="TGAT/TPAT">TGAT/TPAT</option>
              <option value="คอมฯ/ดารา">คอมฯ/ดารา</option>
            </select>
            <select id="mhLiveDifficulty" class="input !min-h-[36px] text-xs">
              <option value="พื้นฐาน">พื้นฐาน</option>
              <option value="ปานกลาง" selected>ปานกลาง</option>
              <option value="ยาก">ยาก</option>
              <option value="โอลิมปิก">โอลิมปิก</option>
            </select>
            <select id="mhLiveGrade" class="input !min-h-[36px] text-xs">
              <option value="ม.4">ม.4</option>
              <option value="ม.5">ม.5</option>
              <option value="ม.6">ม.6</option>
              <option value="ม.4–ม.6" selected>ม.4–ม.6</option>
              <option value="ม.1–ม.3">ม.1–ม.3</option>
            </select>
            <button type="submit" class="btn !min-h-[36px] bg-rose-600 hover:bg-rose-700 text-white text-xs col-span-3 sm:col-span-1">เปิด Live</button>
          </div>
        </form>

        ${store.lives.length === 0
          ? `<div class="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
               <p class="text-3xl">📡</p>
               <p class="font-heading text-sm font-semibold text-ink">ยังไม่มีห้อง Live สดในขณะนี้</p>
               <p class="text-xs text-slate-500">กด "เปิด Live" ด้านบนเพื่อสร้างห้องสอนสดข้ามเครื่องผ่าน Jitsi Meet หรือวางลิงก์ Meet/Zoom/YouTube Live</p>
             </div>`
          : `<div class="grid sm:grid-cols-2 gap-3.5">
               ${store.lives.map((l) => `
                 <article class="card p-4 space-y-2.5 flex flex-col justify-between">
                   <div class="space-y-1.5">
                     <div class="flex items-center justify-between gap-2">
                       <span class="badge ${l.isLive ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700'}">${l.isLive ? '🔴 LIVE' : 'จบการสอนแล้ว'}</span>
                       <span class="text-[11px] text-slate-500">${l.mode === 'jitsi' ? 'Jitsi Live จริง' : 'ลิงก์ภายนอก'} • 💬 ${(l.comments || []).length}</span>
                     </div>
                     <h5 class="font-heading text-sm font-semibold text-ink">${esc(l.title)}</h5>
                     <div class="flex flex-wrap gap-1">
                       ${window.ItemTags ? window.ItemTags.renderHtml({ title: l.title, subject: l.subject, difficulty: l.difficulty, grade: l.grade }, true) : ''}
                     </div>
                     <p class="text-[11px] text-slate-500">ผู้สอน: ${esc(l.host)}</p>
                   </div>
                   <button type="button" data-mh-open-live="${esc(l.id)}" class="btn btn-primary !min-h-[38px] text-xs w-full">เข้าห้อง Live</button>
                 </article>
               `).join('')}
             </div>`
        }
      </div>
    `;

    const modeSel = document.getElementById('mhLiveMode');
    const urlInp = document.getElementById('mhLiveUrl');
    modeSel?.addEventListener('change', () => {
      const isLink = modeSel.value === 'link';
      urlInp?.classList.toggle('hidden', !isLink);
      if (urlInp) urlInp.required = isLink;
    });

    document.getElementById('mhAddLiveForm')?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = String(document.getElementById('mhLiveTitle')?.value || '').trim();
      const mode = modeSel?.value || 'jitsi';
      const url = String(urlInp?.value || '').trim();
      if (!title || (mode === 'link' && !url)) return;
      const roomCode = Math.random().toString(36).slice(2, 8).toUpperCase();
      const subjectVal = document.getElementById('mhLiveSubject')?.value || 'ฟิสิกส์';
      const liveUrl = mode === 'link' ? url : makeJitsiRoomUrl(roomCode);
      const item = {
        id: `live_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        roomCode,
        title,
        mode,
        url: liveUrl,
        subject: subjectVal,
        difficulty: document.getElementById('mhLiveDifficulty')?.value || 'ปานกลาง',
        grade: document.getElementById('mhLiveGrade')?.value || 'ม.4–ม.6',
        host: getCurrentUserLabel(),
        isLive: true,
        comments: [],
        createdAt: Date.now(),
      };

      if (window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
        const res = await window.FirebaseService.createLiveRoom({
          title,
          url: liveUrl,
          subject: subjectVal,
          roomCode,
          hostName: getCurrentUserLabel(),
          isLive: true,
        });
        if (res?.ok && res.id) {
          item.id = res.id;
          item.isRemote = true;
        }
      }

      const s = loadStore();
      s.lives.unshift(item);
      saveStore(s);
      mediaState.activeLiveId = item.id;
      renderLiveTab(container);
      if (typeof showToast === 'function') showToast('เปิดห้อง Live สดเรียบร้อยแล้ว! ส่งลิงก์ให้เพื่อนเข้าเรียนได้เลย', 'success');
    });

    document.querySelectorAll('[data-mh-open-live]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mediaState.activeLiveId = btn.dataset.mhOpenLive;
        renderLiveTab(container);
      });
    });
  }

  function initMediaHub() {
    document.getElementById('navMediaHubBtn')?.addEventListener('click', () => openMediaHubModal('clips'));
    document.getElementById('mobileMediaHubBtn')?.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.add('hidden');
      openMediaHubModal('clips');
    });
    document.getElementById('closeMediaHubBtn')?.addEventListener('click', closeMediaHubModal);
    document.getElementById('mediaHubModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'mediaHubModal') closeMediaHubModal();
    });
    document.querySelectorAll('.js-mh-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        mediaState.tab = btn.dataset.mhTab;
        mediaState.activeClipId = null;
        mediaState.activeLiveId = null;
        renderMediaHub();
      });
    });

    // Live cross-tab sync
    bc?.addEventListener('message', () => {
      const modal = document.getElementById('mediaHubModal');
      if (modal && !modal.classList.contains('hidden')) renderMediaHub();
    });
  }

  window.openMediaHubModal = openMediaHubModal;
  window.closeMediaHubModal = closeMediaHubModal;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMediaHub);
  } else {
    initMediaHub();
  }
})();
