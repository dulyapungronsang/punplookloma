/* ============================================================================
 * mediaHub.js
 * ระบบคลิปสั้นสอน (Shorts/Reels) และระบบ Live สดสอน (Camera/Screen/Link)
 * - Version 1.0: เริ่มต้นสะอาด 100% ข้อมูลจริงจากผู้ใช้งาน
 * - บันทึกจริงใน localStorage (`punplook_media_hub_v1`) พร้อมเตรียมเชื่อมต่อ Firestore/WebRTC ใน V1
 * - แสดง Tag มาตรฐาน 3 อย่าง (ความยาก • วิชา • ระดับชั้น) ผ่าน ItemTags
 * ============================================================================ */

(function () {
  const STORAGE_KEY = 'punplook_media_hub_v1';

  const mediaState = {
    tab: 'clips', // 'clips' | 'live'
    subjectFilter: 'all',
    activeClipId: null,
    activeLiveId: null,
    activeStream: null,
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
    } catch {
      // ignore
    }
    return { clips: [], lives: [] };
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // ignore
    }
  }

  function getCurrentUserLabel() {
    const u = typeof state !== 'undefined' && state.currentUser ? state.currentUser : null;
    if (u) return u.displayName || u.name || (u.email ? u.email.split('@')[0] : 'ผู้สอน');
    return 'ผู้สอน (เครื่องนี้)';
  }

  function parseVideoEmbed(rawUrl) {
    const url = String(rawUrl || '').trim();
    if (!url) return null;
    // YouTube / Shorts / Live
    const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
      return {
        kind: 'iframe',
        embedUrl: `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`,
        externalUrl: url,
      };
    }
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return {
        kind: 'iframe',
        embedUrl: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
        externalUrl: url,
      };
    }
    // Direct video file
    if (/\.(mp4|webm|ogg)(\?|#|$)/i.test(url)) {
      return { kind: 'video', embedUrl: url, externalUrl: url };
    }
    // External room link (Google Meet / Zoom / Jitsi / etc.)
    return { kind: 'link', embedUrl: '', externalUrl: url };
  }

  function stopLocalStream() {
    if (mediaState.activeStream) {
      try {
        mediaState.activeStream.getTracks().forEach((t) => t.stop());
      } catch {
        // ignore
      }
      mediaState.activeStream = null;
    }
    const vid = document.getElementById('mhLocalLiveVideo');
    if (vid) vid.srcObject = null;
  }

  function openMediaHubModal(tab = 'clips') {
    const modal = document.getElementById('mediaHubModal');
    if (!modal) return;
    mediaState.tab = tab === 'live' ? 'live' : 'clips';
    mediaState.activeClipId = null;
    mediaState.activeLiveId = null;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    renderMediaHub();
  }

  function closeMediaHubModal() {
    stopLocalStream();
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
  // TAB 1: SHORT TEACHING CLIPS (Shorts / Reels)
  // --------------------------------------------------------------------------
  function renderClipsTab(container) {
    stopLocalStream();
    const store = loadStore();

    // Active clip viewer
    if (mediaState.activeClipId) {
      const clip = store.clips.find((c) => c.id === mediaState.activeClipId);
      if (!clip) {
        mediaState.activeClipId = null;
        renderClipsTab(container);
        return;
      }
      const parsed = parseVideoEmbed(clip.url);
      let playerHtml = '';
      if (parsed?.kind === 'iframe') {
        playerHtml = `<iframe src="${esc(parsed.embedUrl)}" class="w-full h-[60vh] rounded-xl bg-black border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else if (parsed?.kind === 'video') {
        playerHtml = `<video src="${esc(parsed.embedUrl)}" controls autoplay class="w-full max-h-[60vh] rounded-xl bg-black"></video>`;
      } else {
        playerHtml = `<div class="rounded-xl bg-slate-900 text-white p-8 text-center space-y-3"><p class="text-sm">เปิดดูคลิปจากลิงก์ต้นฉบับด้านล่าง</p><a href="${esc(clip.url)}" target="_blank" rel="noopener" class="btn btn-primary">เปิดคลิปในแท็บใหม่ ↗</a></div>`;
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
              <span class="text-xs text-slate-500">👁 ดู ${clip.views || 0} ครั้ง • โดย ${esc(clip.author)}</span>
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
          <div class="flex items-center justify-between gap-2">
            <h4 class="font-heading text-sm font-semibold text-ink">+ เพิ่มคลิปสั้นสอน (YouTube / Shorts / MP4)</h4>
            <span class="text-[11px] text-slate-500">Version 1.0</span>
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <input type="text" id="mhClipTitle" required maxlength="100" placeholder="หัวข้อคลิป เช่น เทคนิคแก้อสมการใน 60 วิ" class="input !min-h-[38px] text-xs" />
            <input type="url" id="mhClipUrl" required placeholder="วางลิงก์ YouTube / Shorts / Vimeo / .mp4" class="input !min-h-[38px] text-xs" />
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
            <button type="submit" class="btn btn-primary !min-h-[36px] text-xs col-span-3 sm:col-span-1">โพสต์คลิป</button>
          </div>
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
               <p class="text-xs text-slate-500">วางลิงก์ YouTube Shorts หรือไฟล์ .mp4 ด้านบนเพื่อสร้างคลิปแรก (ข้อมูลจริงจากผู้ใช้งาน)</p>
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

    document.getElementById('mhClipFilterSubj')?.addEventListener('change', (e) => {
      mediaState.subjectFilter = e.target.value;
      renderClipsTab(container);
    });

    document.getElementById('mhAddClipForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = String(document.getElementById('mhClipTitle')?.value || '').trim();
      const url = String(document.getElementById('mhClipUrl')?.value || '').trim();
      if (!title || !url) return;
      const s = loadStore();
      s.clips.unshift({
        id: `clip_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        title,
        url,
        subject: document.getElementById('mhClipSubject')?.value || 'ฟิสิกส์',
        difficulty: document.getElementById('mhClipDifficulty')?.value || 'ปานกลาง',
        grade: document.getElementById('mhClipGrade')?.value || 'ม.4–ม.6',
        author: getCurrentUserLabel(),
        views: 0,
        likes: 0,
        createdAt: Date.now(),
      });
      saveStore(s);
      renderClipsTab(container);
      if (typeof showToast === 'function') showToast('เพิ่มคลิปสั้นสอนแล้ว!', 'success');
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
  // TAB 2: LIVE TEACHING STREAMS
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
      const parsed = live.mode === 'link' ? parseVideoEmbed(live.url) : null;
      const comments = Array.isArray(live.comments) ? live.comments : [];

      let stageHtml = '';
      if (live.mode === 'camera') {
        stageHtml = `
          <div class="space-y-2">
            <div class="relative rounded-xl overflow-hidden bg-slate-900 aspect-video flex items-center justify-center">
              <video id="mhLocalLiveVideo" autoplay muted playsinline class="w-full h-full object-cover"></video>
              <span class="absolute top-3 left-3 badge ${live.isLive ? 'bg-rose-600 text-white' : 'bg-slate-700 text-white'}">${live.isLive ? '🔴 LIVE' : 'สิ้นสุดแล้ว'}</span>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" id="mhStartCamBtn" class="btn btn-primary !min-h-[36px] text-xs">📷 เปิดกล้องสด</button>
              <button type="button" id="mhStartScreenBtn" class="btn btn-ghost !min-h-[36px] text-xs">🖥 แชร์หน้าจอ</button>
              <button type="button" id="mhStopStreamBtn" class="btn btn-ghost !min-h-[36px] text-xs text-rose-600">⏹ หยุดส่งภาพ</button>
            </div>
          </div>`;
      } else if (parsed?.kind === 'iframe') {
        stageHtml = `<iframe src="${esc(parsed.embedUrl)}" class="w-full aspect-video rounded-xl bg-black border-0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        stageHtml = `
          <div class="rounded-xl bg-slate-900 text-white aspect-video p-6 flex flex-col items-center justify-center text-center gap-3">
            <span class="badge bg-rose-600 text-white">🔴 ห้อง Live สด</span>
            <p class="font-heading text-base font-semibold">${esc(live.title)}</p>
            <a href="${esc(live.url)}" target="_blank" rel="noopener" class="btn btn-primary">เข้าร่วมห้อง Live ↗</a>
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

      document.getElementById('mhLiveBackBtn')?.addEventListener('click', () => {
        stopLocalStream();
        mediaState.activeLiveId = null;
        renderLiveTab(container);
      });
      document.getElementById('mhToggleLiveStatusBtn')?.addEventListener('click', () => {
        const s = loadStore();
        const hit = s.lives.find((l) => l.id === live.id);
        if (hit) { hit.isLive = !hit.isLive; saveStore(s); renderLiveTab(container); }
      });
      document.getElementById('mhDeleteLiveBtn')?.addEventListener('click', () => {
        stopLocalStream();
        const s = loadStore();
        s.lives = s.lives.filter((l) => l.id !== live.id);
        saveStore(s);
        mediaState.activeLiveId = null;
        renderLiveTab(container);
      });
      document.getElementById('mhStartCamBtn')?.addEventListener('click', async () => {
        try {
          stopLocalStream();
          const st = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
          mediaState.activeStream = st;
          const v = document.getElementById('mhLocalLiveVideo');
          if (v) v.srcObject = st;
        } catch {
          if (typeof showToast === 'function') showToast('ไม่สามารถเข้าถึงกล้อง/ไมค์ได้ กรุณาอนุญาตสิทธิ์ในเบราว์เซอร์', 'warn');
        }
      });
      document.getElementById('mhStartScreenBtn')?.addEventListener('click', async () => {
        try {
          stopLocalStream();
          const st = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
          mediaState.activeStream = st;
          const v = document.getElementById('mhLocalLiveVideo');
          if (v) v.srcObject = st;
        } catch {
          if (typeof showToast === 'function') showToast('ยกเลิกหรือเบราว์เซอร์ไม่รองรับการแชร์หน้าจอ', 'warn');
        }
      });
      document.getElementById('mhStopStreamBtn')?.addEventListener('click', () => {
        stopLocalStream();
        if (typeof showToast === 'function') showToast('หยุดส่งภาพแล้ว', 'info');
      });
      document.getElementById('mhLiveChatForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = String(document.getElementById('mhLiveChatInput')?.value || '').trim();
        if (!text) return;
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

    // List + Create Live form
    container.innerHTML = `
      <div class="space-y-5">
        <form id="mhAddLiveForm" class="card p-4 bg-surface space-y-3">
          <div class="flex items-center justify-between gap-2">
            <h4 class="font-heading text-sm font-semibold text-ink">🔴 สร้างห้อง Live สดสอน</h4>
            <span class="text-[11px] text-slate-500">เลือกเปิดกล้อง/แชร์จอ หรือวางลิงก์ YouTube Live / Meet / Zoom</span>
          </div>
          <div class="grid sm:grid-cols-2 gap-2.5">
            <input type="text" id="mhLiveTitle" required maxlength="100" placeholder="ชื่อไลฟ์ เช่น ติวโค้งสุดท้ายฟิสิกส์ A-Level" class="input !min-h-[38px] text-xs" />
            <select id="mhLiveMode" class="input !min-h-[38px] text-xs">
              <option value="camera">เปิดกล้อง / แชร์หน้าจอสดจากเบราว์เซอร์</option>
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
            <button type="submit" class="btn !min-h-[36px] bg-rose-600 hover:bg-rose-700 text-white text-xs col-span-3 sm:col-span-1">เริ่ม Live</button>
          </div>
        </form>

        ${store.lives.length === 0
          ? `<div class="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
               <p class="text-3xl">📡</p>
               <p class="font-heading text-sm font-semibold text-ink">ยังไม่มีห้อง Live สดในขณะนี้</p>
               <p class="text-xs text-slate-500">กด "เริ่ม Live" ด้านบนเพื่อเปิดห้องสอนสดของคุณได้ทันที (ข้อมูลจริงจากผู้ใช้งาน)</p>
             </div>`
          : `<div class="grid sm:grid-cols-2 gap-3.5">
               ${store.lives.map((l) => `
                 <article class="card p-4 space-y-2.5 flex flex-col justify-between">
                   <div class="space-y-1.5">
                     <div class="flex items-center justify-between gap-2">
                       <span class="badge ${l.isLive ? 'bg-rose-600 text-white' : 'bg-slate-200 text-slate-700'}">${l.isLive ? '🔴 LIVE' : 'จบการสอนแล้ว'}</span>
                       <span class="text-[11px] text-slate-500">💬 ${(l.comments || []).length}</span>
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

    document.getElementById('mhAddLiveForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = String(document.getElementById('mhLiveTitle')?.value || '').trim();
      const mode = modeSel?.value || 'camera';
      const url = String(urlInp?.value || '').trim();
      if (!title || (mode === 'link' && !url)) return;
      const s = loadStore();
      const item = {
        id: `live_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
        title,
        mode,
        url,
        subject: document.getElementById('mhLiveSubject')?.value || 'ฟิสิกส์',
        difficulty: document.getElementById('mhLiveDifficulty')?.value || 'ปานกลาง',
        grade: document.getElementById('mhLiveGrade')?.value || 'ม.4–ม.6',
        host: getCurrentUserLabel(),
        isLive: true,
        comments: [],
        createdAt: Date.now(),
      };
      s.lives.unshift(item);
      saveStore(s);
      mediaState.activeLiveId = item.id;
      renderLiveTab(container);
      if (typeof showToast === 'function') showToast('สร้างห้อง Live สดเรียบร้อยแล้ว!', 'success');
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
  }

  window.openMediaHubModal = openMediaHubModal;
  window.closeMediaHubModal = closeMediaHubModal;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMediaHub);
  } else {
    initMediaHub();
  }
})();
